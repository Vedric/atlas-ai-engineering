#!/bin/sh
# Usage: sh maintenance/build-studio.sh. Requires Zig 0.14.1, GNU tools and Node.
set -eu
[ "$(zig version)" = "0.14.1" ] || exit 1
export LC_ALL=C SOURCE_DATE_EPOCH=1780272000
target="$(cd "$(dirname "$0")"/.. && pwd)/docs/assets"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
fetch(){
 curl -fsSL "$1" -o "$2"
 echo "$3  $2" | sha256sum -c -
}
fetch https://bellard.org/quickjs/quickjs-2026-06-04.tar.xz js.tar.xz b376e839b322978313d929fd20663b11ba58b75df5a46c126dd19ea2fa70ad2a
fetch https://www.sqlite.org/2026/sqlite-amalgamation-3550000.zip sql.zip c3408626159420e3096ff78825648787eb92e3e1250ecbae1ea096cfeb1fd782
fetch https://codeload.github.com/WebAssembly/wasi-libc/tar.gz/refs/tags/wasi-sdk-25 wasi.tgz 42e6eb03fd097f8a0f76c0db3c6364b71c97bc11aedc3cd73266fad587a1ea11
tar xf js.tar.xz
tar xf wasi.tgz
unzip -q sql.zip
cat >engine.c <<'ADAPTER'
#include <string.h>
#include <stdint.h>
static char src[16385], out[16384];
static size_t used;
char *input_ptr(void){return src;}
char *output_ptr(void){return out;}
static void emit(const char *text, size_t n) {
    if(n>sizeof(out)-used)__builtin_trap();
    memcpy(out+used,text,n);
    used+=n;
}
static void put(const char *s){emit(s,strlen(s));}
#ifdef SQL
#include "sqlite3.h"
// Only :memory: is opened. No VFS entry point touches a host object.
static int random_bytes(sqlite3_vfs *v,int n,char *p){memset(p,0x12,n);return n;}
static int now(sqlite3_vfs *v,double *r){*r=2440587.5;return SQLITE_OK;}
static sqlite3_vfs vfs={.iVersion=1,.szOsFile=sizeof(sqlite3_file),.mxPathname=128,.zName="memory",.xRandomness=random_bytes,.xCurrentTime=now};
int sqlite3_os_init(void){return sqlite3_vfs_register(&vfs,1);}
int sqlite3_os_end(void){return SQLITE_OK;}
static int authorize(void *a,int op,const char *b,const char *c,const char *d,const char *e){
    return op==SQLITE_PRAGMA||op==SQLITE_ATTACH||op==SQLITE_DETACH ? SQLITE_DENY : SQLITE_OK;
}
static int collect(void *ctx,int n,char **values,char **cols){
    for(int i=0;i<n;i++){if(i)put(" | ");put(values[i]?values[i]:"NULL");}
    put("\n");
    return 0;
}
static int execute(void) {
    sqlite3 *db=NULL;
    char *message=NULL;
    if(sqlite3_open_v2(":memory:",&db,SQLITE_OPEN_READWRITE|SQLITE_OPEN_CREATE|SQLITE_OPEN_MEMORY,NULL))__builtin_trap();
    sqlite3_db_config(db,SQLITE_DBCONFIG_DEFENSIVE,1,NULL);
    sqlite3_set_authorizer(db,authorize,NULL);
    sqlite3_limit(db,SQLITE_LIMIT_LENGTH,262144);
    sqlite3_limit(db,SQLITE_LIMIT_COLUMN,128);
    sqlite3_limit(db,SQLITE_LIMIT_EXPR_DEPTH,80);
    int rc=sqlite3_exec(db,src,collect,NULL,&message);
    if(rc){used=0;put(message?message:"SQL error");return -(int)used;}
    return (int)used;
}
#else
#include "quickjs.h"
#include <sys/time.h>
int gettimeofday(struct timeval *tv,void *zone){tv->tv_sec=tv->tv_usec=0;return 0;}
static JSValue logline(JSContext *ctx,JSValueConst th,int n,JSValueConst *args){
    for(int i=0;i<n;i++){
        size_t length;
        const char *s=JS_ToCStringLen(ctx,&length,args[i]);
        if(!s)return JS_EXCEPTION;
        if(i)put(" ");
        emit(s,length);
        JS_FreeCString(ctx,s);
    }
    put("\n");
    return JS_UNDEFINED;
}
static int execute(void) {
    JSRuntime *rt=JS_NewRuntime();
    if(!rt)__builtin_trap();
    JS_SetMaxStackSize(rt,393216);
    JSContext *ctx=JS_NewContext(rt);
    if(!ctx)__builtin_trap();
    JSValue global=JS_GetGlobalObject(ctx),console=JS_NewObject(ctx);
    JS_SetPropertyStr(ctx,console,"log",JS_NewCFunction(ctx,logline,"log",1));
    JS_SetPropertyStr(ctx,global,"console",console);
    JSValue answer=JS_Eval(ctx,src,strlen(src),"atelier.js",JS_EVAL_TYPE_GLOBAL);
    if(JS_IsException(answer)){
        JSValue exc=JS_GetException(ctx);
        const char *s=JS_ToCString(ctx,exc);
        used=0;put(s&&*s?s:"JavaScript error");return -(int)used;
    }
    return (int)used;
}
#endif
// Single use. The worker discards the entire linear memory after each call.
int run(size_t size){
    if(size>16384 || memchr(src,0,size))__builtin_trap();
    src[size]=0;return execute();
}
ADAPTER
set -eu
js=quickjs-2026-06-04
sql=sqlite-amalgamation-3550000
build(){
 zig cc -target wasm32-wasi -mexec-model=reactor -Oz -g0 -fno-sanitize=all -DNDEBUG -ffunction-sections -fdata-sections \
 -Wl,-z,stack-size=524288 -Wl,--max-memory=16777216 \
 -Wl,--export=run -Wl,--export=input_ptr -Wl,--export=output_ptr engine.c "$@"
}
 build -I"$sql" -DSQL -DSQLITE_OS_OTHER=1 -DSQLITE_THREADSAFE=0 -DSQLITE_TEMP_STORE=3 -DSQLITE_OMIT_LOAD_EXTENSION -DSQLITE_DQS=0 -DSQLITE_DEFAULT_MEMSTATUS=0 "$sql/sqlite3.c" -o sql.wasm
 sed -i '/^#define CONFIG_ATOMICS$/d;s/^#define DIRECT_DISPATCH  1/#define DIRECT_DISPATCH  0/;s/return malloc_usable_size((void \*)ptr);/return 0;/' "$js/quickjs.c"
 build -mllvm -wasm-enable-sjlj -mexception-handling wasi-libc-wasi-sdk-25/libc-top-half/musl/src/setjmp/wasm32/rt.c -I"$js" -D_GNU_SOURCE -DCONFIG_VERSION='"2026-06-04"' "$js"/quickjs.c "$js"/libregexp.c "$js"/libunicode.c "$js"/cutils.c "$js"/dtoa.c -o js.wasm
for lang in js sql;do
 node -e 'if(WebAssembly.Module.imports(new WebAssembly.Module(require("fs").readFileSync(process.argv[1]))).length)throw Error("unexpected host imports")' "$lang.wasm"
 {
  if [ "$lang" = js ];then
   echo "QuickJS 2026-06-04 · https://bellard.org/quickjs/"
   cat quickjs-2026-06-04/LICENSE
  else
   echo "SQLite 3.55.0 · https://sqlite.org/copyright.html"
  fi
  echo "wasi-libc and musl"
  cat wasi-libc-wasi-sdk-25/LICENSE-MIT wasi-libc-wasi-sdk-25/libc-top-half/musl/COPYRIGHT
  echo
  echo "BEGIN ATLAS WASM GZIP"
  gzip -n9c "$lang.wasm" | base64 -w 96
 } > "$target/engine-$lang.txt"
 sha256sum "$lang.wasm"
done
