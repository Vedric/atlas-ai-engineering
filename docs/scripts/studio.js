// The same public fixtures run in three different interpreters.
// None of the learner's source is evaluated by the page.
const Studio = (() => {
  const T = tr;
  const languages = { python: "Python", js: "JavaScript", sql: "SQL" };
  const title = T("Studio de code", "Coding studio");
  const fixtures = [
    [
      [1, "A", 200, 80, 40],
      [2, "B", 503, 810, 0],
      [3, "A", 200, 500, 60],
      [4, "A", 429, 160, 0],
      [5, "B", 200, 150, 22],
      [6, "A", 201, 760, 20],
    ],
    [],
    [
      [1, "B", 201, 550, 30],
      [2, "B", 201, 550, 30],
      [3, "A", 500, 901, 0],
      [4, "A", 499, 14, 0],
      [5, "B", 200, 499, 9],
      [6, "C", 599, 60, 0],
      [7, "A", 204, 15, 0],
    ],
  ];
  const names = ["id", "tenant", "status", "ms", "tokens"];
  const tasks = [
    {
      name: T("Compter les erreurs serveur", "Count server errors"),
      prompt: T(
        "Calcule le nombre de requêtes dont le statut HTTP est compris entre 500 et 599 inclus. Sur une entrée vide, renvoie 0.",
        "Count requests with HTTP status codes from 500 through 599 inclusive. Return 0 for an empty input.",
      ),
      hint: T(
        "Le code 429 indique une limitation de débit et reste dans la famille 4xx.",
        "Status 429 indicates rate limiting and belongs to the 4xx family.",
      ),
      why: T(
        "Chaque ligne correspond à une requête. COUNT(*) et les compteurs filtrés renvoient zéro en l’absence de correspondance.",
        "Each row represents one request. COUNT(*) and filtered counters return zero when no rows match.",
      ),
      python: "return sum(1 for r in rows if 500 <= r[2] <= 599)",
      js: "return rows.filter(r => r[2] >= 500 && r[2] <= 599).length;",
      sql: "SELECT COUNT(*) FROM events\nWHERE status BETWEEN 500 AND 599;",
      expected: ["1", "0", "2"],
    },
    {
      name: T("Facturer les tokens", "Count billable tokens"),
      prompt: T(
        "Pour cette offre fictive, seuls les tokens des réponses 2xx du tenant A sont facturés. Calcule leur somme. Renvoie 0 si aucune requête ne convient.",
        "Under this illustrative plan only tokens from tenant A’s 2xx responses are billable. Sum them. Return 0 when there are no qualifying requests.",
      ),
      hint: T(
        "Combine tenant et statut avant l’agrégation. En SQL, pense au cas NULL.",
        "Filter by tenant and status before aggregating. Account for NULL in SQL.",
      ),
      why: T(
        "SUM renvoie NULL sur une sélection vide en SQL. COALESCE le remplace par 0. En JavaScript, 0 initialise l’accumulateur même si le filtre ne garde rien.",
        "SQL SUM returns NULL on an empty selection. COALESCE maps it to 0. A starting value of 0 keeps JavaScript reduce valid on empty arrays.",
      ),
      python:
        "return sum(r[4] for r in rows\n           if r[1] == 'A' and 200 <= r[2] < 300)",
      js: "return rows.filter(r => r[1] === 'A' && r[2] >= 200 && r[2] < 300)\n  .reduce((n, r) => n + r[4], 0);",
      sql: "SELECT COALESCE(SUM(tokens), 0) FROM events\nWHERE tenant = 'A' AND status BETWEEN 200 AND 299;",
      expected: ["120", "0", "0"],
    },
    {
      name: T("Respecter le SLO", "Check an SLO"),
      prompt: T(
        "Compte les requêtes réussies en 500 ms maximum. Une réussite est ici une réponse HTTP de 200 à 299. Retourne un nombre, même sans trafic.",
        "Count successful requests taking at most 500 ms. Success here means HTTP 200 through 299. Return a number even with no traffic.",
      ),
      hint: T(
        "Une réponse en exactement 500 ms est conforme. Un refus rapide ne l’est pas.",
        "Exactly 500 ms qualifies. A fast rejection does not.",
      ),
      why: T(
        "Le numérateur exige les deux conditions à la fois. Pour en faire un SLI, il faudrait encore définir la population éligible et le cas sans trafic.",
        "The numerator requires both conditions. A full SLI also needs an eligible population and a policy for zero traffic.",
      ),
      python:
        "return sum(1 for r in rows\n           if 200 <= r[2] < 300 and r[3] <= 500)",
      js: "return rows.filter(r => r[2] >= 200 && r[2] < 300\n  && r[3] <= 500).length;",
      sql: "SELECT COUNT(*) FROM events\nWHERE status BETWEEN 200 AND 299 AND ms <= 500;",
      expected: ["3", "0", "2"],
    },
    {
      name: T("Trouver l’appel le plus lent", "Find the slowest call"),
      prompt: T(
        "Renvoie l’id de la réponse 2xx la plus lente. En cas d’égalité, choisis le plus petit id. Renvoie 0 si aucune réponse ne convient.",
        "Return the ID of the slowest 2xx response. Break ties with the smallest ID. Return 0 if no response qualifies.",
      ),
      hint: T(
        "Trie par durée décroissante puis par id croissant.",
        "Sort by descending duration, then ascending ID.",
      ),
      why: T(
        "Le second critère stabilise le résultat lorsque deux requêtes ont la même durée. Le choix de 0 suppose des identifiants strictement positifs.",
        "A second sort key makes ties deterministic. The sentinel 0 assumes strictly positive IDs.",
      ),
      python:
        "ok = [r for r in rows if 200 <= r[2] < 300]\nif not ok:\n    return 0\nok.sort(key=lambda r: (-r[3], r[0]))\nreturn ok[0][0]",
      js: "const ok = rows.filter(r => r[2] >= 200 && r[2] < 300);\nok.sort((a, b) => b[3] - a[3] || a[0] - b[0]);\nreturn ok[0]?.[0] ?? 0;",
      sql: "SELECT COALESCE((\n  SELECT id FROM events\n  WHERE status BETWEEN 200 AND 299\n  ORDER BY ms DESC, id ASC LIMIT 1\n), 0);",
      expected: ["6", "0", "1"],
    },
    {
      name: T("Limiter le coût par client", "Cap cost per customer"),
      prompt: T(
        "Additionne les tokens par tenant sur toutes les lignes. Cette offre accorde 50 tokens gratuits à chaque tenant. Renvoie le total des tokens en dépassement.",
        "Sum tokens per tenant across all rows. Each tenant gets 50 free tokens. Return the total number of tokens above those allowances.",
      ),
      hint: T(
        "Applique la franchise à chaque groupe avant d’additionner les dépassements.",
        "Apply the allowance within each group before adding overages.",
      ),
      why: T(
        "Avec 120 et 22 tokens, A dépasse de 70 et B de 0. Mutualiser les franchises masquerait une partie du dépassement de A.",
        "At 120 and 22 tokens, A exceeds the allowance by 70 and B by 0. Pooling free quotas would hide part of A’s overage.",
      ),
      python:
        "totals = {}\nfor r in rows:\n    k = r[1]\n    totals[k] = totals.get(k, 0) + r[4]\nreturn sum(max(0, n - 50) for n in totals.values())",
      js: "const totals = new Map();\nfor (const r of rows) {\n  totals.set(r[1], (totals.get(r[1]) ?? 0) + r[4]);\n}\nreturn [...totals.values()].reduce(\n  (s, n) => s + Math.max(0, n - 50), 0);",
      sql: "WITH usage AS (\n  SELECT tenant, SUM(tokens) AS n\n  FROM events GROUP BY tenant\n)\nSELECT COALESCE(SUM(MAX(0, n - 50)), 0) FROM usage;",
      expected: ["70", "0", "19"],
    },
    {
      name: T("Estimer le p90", "Estimate p90"),
      prompt: T(
        "Calcule le p90 des durées en millisecondes sur toutes les requêtes par la méthode du rang supérieur. Rang = plafond(0,90 × n), à partir de 1. Renvoie 0 sans trafic.",
        "Compute p90 latency in milliseconds across all requests using nearest rank. Start at 1 and round 0.90 × n up. Return 0 when there is no traffic.",
      ),
      hint: T(
        "Le rang et l’index du tableau diffèrent de 1. En SQL, ROW_NUMBER() donne directement le rang.",
        "Array indices start one below ranks. SQL ROW_NUMBER() provides a one-based rank.",
      ),
      why: T(
        "Pour ces petits lots, le p90 peut coïncider avec le maximum. Cette convention diffère des quantiles interpolés. Teste aussi un lot de dix lignes.",
        "With small samples the p90 can equal the maximum. This rule differs from interpolated quantiles. Also test a ten-row batch.",
      ),
      python:
        "if not rows:\n    return 0\nms = sorted(r[3] for r in rows)\nrank = (9 * len(ms) + 9) // 10\nreturn ms[rank - 1]",
      js: "if (!rows.length) return 0;\nconst ms = rows.map(r => r[3]).sort((a, b) => a - b);\nreturn ms[Math.ceil(0.9 * ms.length) - 1];",
      sql: "WITH ranked AS (\n  SELECT ms, ROW_NUMBER() OVER (ORDER BY ms) AS pos,\n         COUNT(*) OVER () AS n FROM events\n)\nSELECT COALESCE(MAX(ms), 0) FROM ranked\nWHERE pos = (9 * n + 9) / 10;",
      expected: ["810", "0", "901"],
    },
  ];
  // Exactly ten requests force a percentile below the maximum.
  fixtures.push(
    Array.from({ length: 10 }, (_, i) => [i + 1, "A", 200, (i + 1) * 100, 1]),
  );
  ["0", "10", "5", "10", "0", "900"].forEach((value, i) =>
    tasks[i].expected.push(value),
  );
  function program(lang, body) {
    if (lang === "sql") return body;
    const pad = lang === "js" ? "  " : "    ";
    return (
      (lang === "js" ? "function solve(rows) {\n" : "def solve(rows):\n") +
      body
        .split("\n")
        .map((line) => pad + line)
        .join("\n") +
      (lang === "js" ? "\n}" : "")
    );
  }
  function pack(lang, source, rows) {
    if (!rows) return source;
    if (lang === "sql") {
      const seed = rows.length
        ? "INSERT INTO events VALUES " +
          rows
            .map(
              (r) =>
                "(" +
                r
                  .map((x) => (typeof x === "string" ? "'" + x + "'" : x))
                  .join(",") +
                ")",
            )
            .join(",") +
          ";\n"
        : "";
      return (
        "CREATE TABLE events(id INTEGER,tenant TEXT,status INTEGER,ms INTEGER,tokens INTEGER);\n" +
        seed +
        source
      );
    }
    return (
      source +
      "\n" +
      (lang === "python"
        ? "print(solve(" + JSON.stringify(rows) + "))"
        : ";console.log(solve(" + JSON.stringify(rows) + "));")
    );
  }

  const drafts = new Map();
  const keys = Object.keys(languages).flatMap((k) =>
    tasks.map((_, i) => k + "-" + i),
  );
  function tokens(lang, source) {
    if (lang === "python") return pythonTokens(source);
    const re =
      lang === "js"
        ? /\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|\x60(?:\\.|[^\x60\\])*\x60?|[a-zA-Z_$][\w$]*|\d+(?:\.\d+)?|[-+*\/%<>=!&|?:~^]+/g
        : /--[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|'(?:''|[^'])*'?|"(?:""|[^"])*"?|[a-zA-Z_]\w*|\d+(?:\.\d+)?|[-+*\/%<>=!&|]+/g;
    const kw =
      lang === "js"
        ? /^(?:const|let|var|function|return|for|in|of|if|else|throw|try|catch|finally|class|new|typeof|instanceof|break|continue|switch|case|default|do|while|this|void|delete|yield|async|await)$/
        : /^(?:select|from|where|with|as|and|or|not|is|between|in|join|left|right|outer|inner|on|order|by|group|having|over|partition|asc|desc|distinct|union|all|create|table|insert|into|values|update|delete|limit|offset|case|when|then|else|end|integer|text|real)$/i;
    let html = "",
      pos = 0;
    for (const m of source.matchAll(re)) {
      html += e(source.slice(pos, m.index));
      const s = m[0];
      pos = m.index + s.length;
      const type =
        /^(?:\/\/|\/\*)/.test(s) || (lang === "sql" && s.startsWith("--"))
          ? "comment"
          : /^["'\x60]/.test(s)
            ? "string"
            : kw.test(s)
              ? "keyword"
              : /^(?:\d|true$|false$|null$)/i.test(s)
                ? "number"
                : /^\W/.test(s)
                  ? "operator"
                  : source[pos] === "("
                    ? "call"
                    : "";
      html += type ? `<span class="py-${type}">${e(s)}</span>` : e(s);
    }
    return html + e(source.slice(pos));
  }
  const tips = {
    python: T(
      "MicroPython, sans pip. Utilise print() pour afficher une valeur.",
      "MicroPython without pip. Use print() to display a value.",
    ),
    js: T(
      "QuickJS en mode synchrone. Utilise console.log(). Aucun accès au navigateur, à Node.js ou au réseau.",
      "Synchronous QuickJS. Use console.log(). No browser, Node.js or network access.",
    ),
    sql: T(
      "SQLite en mémoire. Chaque exécution repart de zéro. SELECT affiche les colonnes séparées par une barre verticale.",
      "In-memory SQLite. Each run starts fresh. SELECT displays columns separated by a vertical bar.",
    ),
  };
  const filename = (lang, key) =>
    "atlas_" + key + "." + (lang === "python" ? "py" : lang);
  function view(route) {
    // Only catalogued examples can seed an editor. Drafts are keyed separately.
    const lesson = Object.keys(Experiments).find(
      (k) => route === "python-" + k.replace("/", "-"),
    );
    const experiment = lesson && Experiments[lesson];
    const key =
      experiment || keys.includes(route) || Object.hasOwn(languages, route)
        ? route
        : "python";
    const [lang, index] = experiment ? ["python"] : key.split("-"),
      task = tasks[index],
      label = languages[lang];
    const starter = experiment
      ? experiment.code
      : task
        ? program(
            lang,
            lang === "sql"
              ? "SELECT\nFROM events;"
              : lang === "js"
                ? "return null;"
                : "pass",
          )
        : "";
    const solution = task ? program(lang, task[lang]) : "";
    const count = () =>
      state.puzzles.filter((k) => k.startsWith(lang + "-")).length;
    const destination = (k) =>
      experiment && k === "python"
        ? "#studio/" + key
        : "#studio/" + k + (task ? "-" + index : "");
    const launch = T("Exécuter", "Run"),
      verify = T("Tester", "Check"),
      free = T("Code libre", "Free editor");
    const datasets = [
      T("Exemple", "Example"),
      T("Entrée vide", "Empty input"),
      T("Cas limites", "Boundary cases"),
      T("Dix requêtes", "Ten requests"),
    ];
    const nav = () =>
      [free, ...tasks.map((t) => t.name)]
        .map((s, i) => {
          const k = lang + (i ? "-" + (i - 1) : "");
          return `<a href="#studio/${k}" ${k === key ? 'aria-current="page"' : ""}><small>${state.puzzles.includes(k) ? I("check", 16) : i ? "0" + i : I("code", 16)}</small>${s}</a>`;
        })
        .join("");
    const table = (rows) =>
      `<div class="fixture" tabindex="0"><table><thead><tr>${names.map((n) => `<th>${n}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v) => `<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const example = {
      python: "print(sum([40, 60, 20]))",
      js: "console.log([40, 60, 20].reduce((a, b) => a + b, 0));",
      sql: "WITH usage(n) AS (VALUES (40), (60), (20))\nSELECT SUM(n) FROM usage;",
    }[lang];
    main.innerHTML = `<div class="pyLanding"><div class="over">Atlas · ${T("Programmation", "Programming")}</div><h1>${title}</h1>
 <p>${T("Écris librement ou résous un défi. Chaque langage garde son propre brouillon jusqu’au rechargement de la page.", "Write freely or solve a challenge. Each language keeps a separate draft until the page reloads.")}</p></div>
 <nav class="codeLanguages" aria-label="${T("Langage de programmation", "Programming language")}">${Object.entries(
   languages,
 )
   .map(
     ([k, name]) =>
       `<a href="${destination(k)}" ${lang === k ? 'aria-current="page"' : ""}>${name}</a>`,
   )
   .join("")}</nav>
 <div class="codeDesk">
 <aside class="panel"><div class="over">${T("Défis", "Challenges")} · ${label}</div><div class="codeScore"><progress max="${tasks.length}" value="${count()}" aria-label="${label}"></progress><b>${count()} / ${tasks.length}</b></div>
 <nav class="codeTasks">${nav()}</nav>
 <select aria-label="${T("Choisir un exercice", "Select exercise")}" id="codePick">${experiment ? `<option selected value="${key}">${T("Exemple du cours", "Lesson example")}</option>` : ""}${[free, ...tasks.map((t) => t.name)].map((s, i) => `<option value="${lang + (i ? "-" + (i - 1) : "")}" ${!experiment && i === (task ? +index + 1 : 0) ? "selected" : ""}>${i ? i + ". " : ""}${s}</option>`).join("")}</select>
 <a class="link gap" href="#python">${I("book", 16)} ${T("Exemples Python", "Python examples")}</a></aside>
 <article class="panel workshop codeEditor">
 ${experiment ? `<a class="link" href="#${lesson}">${I("back", 16)} ${T("Retour à la leçon", "Back to lesson")}</a>` : ""}
 <h2>${experiment ? e(Learn.title(Learn.keyOf(lesson))) : task ? task.name : free + " · " + label}</h2>
 ${
   task
     ? `<p>${task.prompt}</p>
 <p>${lang === "sql" ? T("Écris une requête qui renvoie un seul nombre. La table events est créée pour chaque test.", "Write a query returning one number. The events table is created for each test.") : T("Complète solve(rows) et renvoie un nombre. Chaque ligne est un tableau dans l’ordre indiqué. Le programme appelle ta fonction et affiche le résultat.", "Complete solve(rows) and return a number. Each row is an array in the order shown. The runner calls the function and prints its result.")}</p>
 <details class="pyHelp"><summary>${T("Données de test et résultats attendus", "Test data and expected results")}</summary><p>${T("Jeux fictifs. ms indique la durée en millisecondes et tokens le nombre de tokens produits.", "Synthetic data. ms is elapsed time in milliseconds and tokens counts generated tokens.")}</p>${fixtures.map((rows, i) => `<h3>${datasets[i]} · ${T("Attendu", "Expected")} ${task.expected[i]}</h3>${rows.length ? table(rows) : "∅"}`).join("")}</details>
 <p class="trackNote">${lang === "sql" ? "events" : "rows"} · ${names.join(" · ")}<br>${T("Exécuter utilise le premier jeu. Tester lance les quatre jeux.", "Run uses the first dataset. Check runs all four.")}</p>`
     : experiment
       ? `<div class="experimentSteps">${experimentSteps(experiment)}</div>`
       : `<p>${tips[lang]}</p><details class="pyHelp"><summary>${T("Voir un exemple", "See a sample")}</summary><pre class="solutionSrc">${tokens(lang, example)}</pre></details>`
 }
 <div class="ide"><div class="pyBar"><b>${I("code", 15)} ${filename(lang, key)}</b><button id="copyCode">${T("Copier", "Copy")}</button></div>
 <div class="pyScroll"><div class="pyLayer"><pre id="pyVisual" aria-hidden="true"><code id="pyTokens"></code></pre><textarea id="pyInput" aria-label="${T("Éditeur", "Editor")} ${label}" spellcheck="false" wrap="off" autocomplete="off" autocapitalize="off" autocorrect="off" maxlength="16384"></textarea></div></div>
 <div class="pyBar pyActions"><button id="runPy" aria-keyshortcuts="Control+Enter Meta+Enter">${launch}</button>${task ? `<button id="checkCode">${verify} · 4</button>` : ""}<button id="resetPy">${T("Réinitialiser", "Reset")}</button><button id="savePy">${T("Télécharger", "Download")}</button></div>
 <section id="consolePy" role="status" aria-atomic="true" hidden><b id="runState"></b><pre id="pyResult"></pre></section></div>
 ${
   task
     ? `<details class="pyHelp"><summary>${T("Un indice", "Hint")}</summary><p>${task.hint}</p></details>
 <details class="pyHelp solution"><summary>${T("Afficher la solution", "Show solution")}</summary><pre class="solutionSrc"><code>${tokens(lang, solution)}</code></pre><p>${task.why}</p><button class="link">${T("Copier la solution", "Copy solution")}</button></details>
 <p class="trackNote">${tips[lang]} ${T("Les tests comparent la sortie aux valeurs attendues. Réussir ces cas ne garantit pas une solution générale.", "Tests compare the output to expected values. Passing these cases does not establish general correctness.")}</p>`
     : ""
 }
 <p class="trackNote">${T("Ctrl ou ⌘ + Entrée pour lancer. Exécution locale, 3 secondes, entrée et sortie limitées à 16 Kio chacune, tests inclus. Évite les secrets. Télécharge ton fichier pour le conserver.", "Press Ctrl or ⌘ + Enter to run. Local execution, 3 seconds, 16 KiB each for input and output including test code. Avoid secrets. Download your file to keep it.")}</p>
 ${task ? `<a class="btn" href="#studio/${lang}${tasks[+index + 1] ? "-" + (+index + 1) : ""}">${tasks[+index + 1]?.name ?? free} ${I("arrow", 16)}</a>` : ""}
 </article></div>`;

    const editor = $("#pyInput"),
      output = $("#consolePy"),
      run = $("#runPy"),
      check = $("#checkCode"),
      reset = $("#resetPy");
    let worker, timer;
    const paint = () => {
      $("#pyTokens").innerHTML = tokens(lang, editor.value) + "\n";
      reset.disabled = editor.value === starter;
      if (editor.value === starter) drafts.delete(key);
      else drafts.set(key, editor.value);
      output.hidden = true;
    };
    editor.value = drafts.get(key) ?? starter;
    editor.oninput = paint;
    paint();
    $("#codePick").onchange = (ev) => go("studio/" + ev.target.value);
    reset.onclick = () => {
      if (
        !window.confirm(
          T(
            "Effacer tes modifications pour cet exercice ?",
            "Discard changes in this editor?",
          ),
        )
      )
        return;
      editor.value = starter;
      paint();
      editor.focus();
    };
    const copy = async (value) => {
      try {
        await navigator.clipboard.writeText(value);
        say(T("Code copié", "Code copied"));
      } catch {
        popup(
          T("Copie manuelle", "Copy manually"),
          `<textarea id="manualCopy" readonly aria-label="Code">${e(value)}</textarea>`,
        );
        $("#manualCopy").select();
      }
    };
    $("#copyCode").onclick = () => copy(editor.value);
    if (task) $(".solution button").onclick = () => copy(solution);
    $("#savePy").onclick = () => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(
        new Blob([editor.value], { type: "text/plain;charset=utf-8" }),
      );
      link.download = filename(lang, key);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 4000);
    };
    const show = (status, name, text = "") => {
      output.hidden = false;
      output.dataset.state = status;
      $("#runState").textContent = name;
      $("#pyResult").textContent = text;
      $("#pyResult").hidden = !text;
    };
    const stop = () => {
      clearTimeout(timer);
      worker?.terminate();
      worker = null;
      editor.readOnly = false;
      run.textContent = launch;
      run.classList.remove("running");
      if (check) check.disabled = false;
      reset.disabled = editor.value === starter;
    };
    stopPython = () => {
      stop();
      stopPython = () => {};
    };
    const messages = {
      unavailable: T(
        "Moteur indisponible. Recharge la page en ligne.",
        "Interpreter unavailable. Reload online.",
      ),
      limit: T(
        "Limite atteinte. Réduis la mémoire, la récursion ou la sortie.",
        "Resource limit. Reduce memory, recursion or output.",
      ),
      size: T(
        "Programme trop long, tests compris.",
        "Program too long, including test code.",
      ),
      timeout: T("Arrêt après 3 secondes.", "Stopped after 3 seconds."),
      error: T("Erreur d’exécution", "Execution error"),
    };
    const fail = (key) => {
      stop();
      show("error", messages[key] ?? messages.error);
    };
    function launchRun(test) {
      if (worker) {
        stop();
        show("error", T("Exécution interrompue.", "Run stopped."));
        return;
      }
      if (!editor.value.trim()) {
        editor.focus();
        show(
          "error",
          T("Écris ton code avant de lancer.", "Write some code first."),
        );
        return;
      }
      show("wait", T("Préparation du moteur…", "Preparing interpreter…"));
      try {
        worker = new Worker("./scripts/python-worker.js");
        const current = worker;
        worker.onerror = () => {
          if (current === worker) fail("unavailable");
        };
        worker.onmessage = ({ data }) => {
          if (current !== worker) return;
          if (data.status === "started") {
            clearTimeout(timer);
            timer = setTimeout(() => fail("timeout"), 3000);
            show("wait", T("Exécution locale…", "Running locally…"));
            return;
          }
          if (data.status !== "results") return fail(data.status);
          stop();
          if (!test) {
            const r = data.results[0];
            return show(
              r.status,
              r.status === "done"
                ? T("Exécution terminée", "Run complete")
                : messages[r.status],
              r.text ?? "",
            );
          }
          let passed = 0;
          const verdicts = data.results.map((r, j) => {
            const actual =
              r.status === "done"
                ? r.text.trim()
                : r.text || messages[r.status];
            const ok = r.status === "done" && actual === task.expected[j];
            if (ok) passed++;
            return (
              (ok ? "✓ " : "× ") +
              datasets[j] +
              "  ·  " +
              T("attendu ", "expected ") +
              task.expected[j] +
              "  ·  " +
              T("obtenu ", "got ") +
              (actual || "∅")
            );
          });
          const success = passed === fixtures.length;
          if (success && !state.puzzles.includes(key)) {
            state.puzzles.push(key);
            save();
            $(".codeTasks").innerHTML = nav();
            $(".codeScore progress").value = count();
            $(".codeScore b").textContent = count() + " / " + tasks.length;
          }
          show(
            success ? "done" : "error",
            passed +
              " / " +
              fixtures.length +
              " " +
              T("tests réussis", "tests passed"),
            verdicts.join("\n"),
          );
        };
        timer = setTimeout(() => fail("unavailable"), 15000);
        run.textContent = T("Arrêter", "Stop");
        run.classList.add("running");
        if (check) check.disabled = true;
        editor.readOnly = true;
        reset.disabled = true;
        const programs = (test ? fixtures : [task ? fixtures[0] : null]).map(
          (rows) => pack(lang, editor.value, rows),
        );
        worker.postMessage({ lang, programs });
      } catch {
        fail("unavailable");
      }
    }
    run.onclick = () => launchRun(false);
    if (task) check.onclick = () => launchRun(true);
    editor.onkeydown = (ev) => {
      if ((ev.metaKey || ev.ctrlKey) && ev.key === "Enter" && !ev.isComposing) {
        ev.preventDefault();
        launchRun(false);
      }
    };
    return (task?.name ?? title) + " · " + label;
  }
  const search = () =>
    Object.entries(languages).flatMap(([k, name]) => [
      [title + " · " + name, "Code", "studio/" + k, "SQL JavaScript Python"],
      ...tasks.map((v, i) => [v.name, name, "studio/" + k + "-" + i, v.prompt]),
    ]);
  return {
    title,
    view,
    search,
    keys,
    tasks,
    languages,
    fixtures,
    tokens,
    program,
    pack,
  };
})();
