#!/bin/sh
# Optional refresh of the bundled interpreter. GNU tools, Python 3, make and Zig 0.14.1.
# Run with sh maintenance/build-python.sh. Review the digest and run npm test.
set -eu
export LC_ALL=C SOURCE_DATE_EPOCH=1780272000
[ "$(zig version)" = "0.14.1" ] || { echo "Use Zig 0.14.1"; exit 1; }
target="$(cd "$(dirname "$0")"/.. && pwd)/docs/assets/micropython.txt"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
fetch() {
  curl -fsSL "https://codeload.github.com/$1/tar.gz/refs/tags/$2" -o pkg.tgz
  echo "$3  pkg.tgz" | sha256sum -c -
  tar -xzf pkg.tgz
}
fetch micropython/micropython v1.29.0 8072f6ad42c0e3bbfca88ed09bf8f1106ce207a39129af920f70081b8f2fe286
fetch WebAssembly/wasi-libc wasi-sdk-25 42e6eb03fd097f8a0f76c0db3c6364b71c97bc11aedc3cd73266fad587a1ea11
mkdir engine
cd engine
cat >mpconfigport.h <<'CONFIG'
#include <port/mpconfigport_common.h>
#define MICROPY_CONFIG_ROM_LEVEL MICROPY_CONFIG_ROM_LEVEL_CORE_FEATURES
#define MICROPY_ENABLE_COMPILER (1)
#define MICROPY_ENABLE_GC (1)
#define MICROPY_ENABLE_EXTERNAL_IMPORT (0)
#define MICROPY_PY_GC (0)
#define MICROPY_PY_SYS (0)
#define MICROPY_PY_IO (0)
#define MICROPY_PY_MICROPYTHON (0)
#define MICROPY_NLR_SETJMP (1)
#define MICROPY_FLOAT_IMPL MICROPY_FLOAT_IMPL_DOUBLE
#define MICROPY_LONGINT_IMPL MICROPY_LONGINT_IMPL_MPZ
#define MICROPY_PY_MATH_ISCLOSE (1)
#define MICROPY_PY_BUILTINS_STR_UNICODE (1)
#define MICROPY_PY_BUILTINS_ENUMERATE_START (1)
#define MICROPY_PY_BUILTINS_ROUND_INT (1)
#define MICROPY_PY_FSTRINGS (1)
#define MICROPY_ENABLE_SOURCE_LINE (1)
#define MICROPY_ERROR_REPORTING MICROPY_ERROR_REPORTING_DETAILED
CONFIG
cat > main.c <<'ADAPTER'
#include <string.h>
#include "py/compile.h"
#include "py/gc.h"
#include "py/runtime.h"
#include "py/stackctrl.h"

static char src[16384], out[16384];
static uint8_t heap[4 * 1024 * 1024];
static size_t used;

char *input_ptr(void) { return src; }
char *output_ptr(void) { return out; }

// Each run gets a fresh instance. Never attempt to scan the Wasm stack.
void gc_collect(void) {}
void nlr_jump_fail(void *val) { __builtin_trap(); }
void mp_hal_stdout_tx_strn_cooked(const char *s, size_t n) {
    if (n > sizeof out - used) __builtin_trap();
    memcpy(out + used, s, n);
    used += n;
}
int run(size_t size) {
    if (size > sizeof src) __builtin_trap();
    mp_stack_ctrl_init();
    gc_init(heap, heap + sizeof heap);
    mp_init();
    nlr_buf_t nlr;
    if (nlr_push(&nlr) == 0) {
        mp_lexer_t *lex = mp_lexer_new_from_str_len(MP_QSTR__lt_stdin_gt_, src, size, 0);
        qstr name = lex->source_name;
        mp_parse_tree_t tree = mp_parse(lex, MP_PARSE_FILE_INPUT);
        mp_call_function_0(mp_compile(&tree, name, false));
        nlr_pop();
        return (int)used;
    }
    mp_obj_print_exception(&mp_plat_print, (mp_obj_t)nlr.ret_val);
    return -(int)used;
}
ADAPTER
top=../micropython-1.29.0
lib=../wasi-libc-wasi-sdk-25
make -j4 -f "$top"/ports/embed/embed.mk MICROPYTHON_TOP="$top"
zig cc -target wasm32-wasi -mexec-model=reactor -mllvm -wasm-enable-sjlj \
  -mexception-handling -Oz -g0 -fno-sanitize=all -DNDEBUG -I. \
  -Imicropython_embed -Imicropython_embed/port main.c micropython_embed/py/*.c \
  "$lib"/libc-top-half/musl/src/setjmp/wasm32/rt.c \
  -Wl,-z,stack-size=524288 -Wl,--max-memory=8388608 \
  -Wl,--export=run -Wl,--export=input_ptr -Wl,--export=output_ptr -o engine.wasm
{
  echo "MicroPython v1.29.0, Atlas embed port (see maintenance/build-python.sh)"
  head -21 "$top"/LICENSE
  grep -h 'Copyright (c)' "$top"/py/*.[ch] "$top"/ports/embed/port/*.h | sort -u
  echo
  echo "wasi-libc and musl"
  cat "$lib"/LICENSE-MIT "$lib"/libc-top-half/musl/COPYRIGHT
  echo
  echo "BEGIN ATLAS WASM GZIP"
  gzip -n9c engine.wasm | base64 -w 96
} >"$target"
sha256sum engine.wasm
