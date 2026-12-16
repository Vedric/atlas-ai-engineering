// The same Python sources run under CI and appear verbatim in the workshops.
const examples = [
  {
    title: ["Fusionner deux classements", "Fuse two rankings"],
    goal: [
      "Pourquoi A-17 dépasse-t-il le premier résultat lexical ? Chaque liste apporte une contribution au score RRF.",
      "Why does A-17 outrank the first lexical result? Each list contributes to its RRF score.",
    ],
    task: [
      "Supprime A-17 de la seconde liste et compare les scores. Comment traiter un doublon dans une même liste ?",
      "Remove A-17 from the second list and compare the scores. How would you handle a duplicate within one list?",
    ],
    out: "A-17 0.03252",
    code: 'rankings = [["A-09", "A-17"], ["A-17", "A-25"]]\nscores = {}\nfor ranking in rankings:\n    for rank, doc in enumerate(ranking, 1):\n        scores[doc] = scores.get(doc, 0) + 1 / (60 + rank)\ndoc = max(scores, key=scores.get)\nprint(doc, round(scores[doc], 5))',
  },
  {
    title: [
      "Séparer fidélité et couverture",
      "Separate faithfulness from coverage",
    ],
    goal: [
      "Les faits ont déjà été annotés par un humain. Le script calcule les deux ratios à partir des identifiants uniques.",
      "A reviewer has already labeled the facts. Use unique IDs to calculate both ratios.",
    ],
    task: [
      "Teste une réponse vide et une réponse qui invente une cause. Quels résultats doivent rester indéfinis ?",
      "Test an empty answer and one that invents a cause. Which results should be undefined?",
    ],
    out: "1.0 0.67",
    code: 'expected = {"sales", "growth", "margin"}\nclaims = {"sales", "growth"}\nsupported = claims & expected\nfaith = len(supported) / len(claims) if claims else None\ncoverage = len(supported) / len(expected)\nprint(faith, round(coverage, 2))',
  },
  {
    title: ["Décider après un timeout", "Decide what to do after a timeout"],
    goal: [
      "Cette fonction ne déclenche aucun paiement. Elle propose une prochaine étape selon la preuve disponible pour la même opération.",
      "No payment is issued. This function picks a next step based on the evidence available for the same operation.",
    ],
    task: [
      "Teste un reçu associé à un autre montant. Ajoute la vérification de la devise et du destinataire.",
      "Test a receipt with a different amount. Extend the checks to cover currency and recipient.",
    ],
    out: "reconcile",
    code: 'def decide(receipt, ref, cents):\n    if receipt is None:\n        return "reconcile"\n    if (receipt["ref"], receipt["cents"]) != (ref, cents):\n        return "manual_review"\n    return "return_receipt"\nprint(decide(None, "order-42", 15000))',
  },
  {
    title: [
      "Choisir un seuil sur validation",
      "Choose a threshold on validation data",
    ],
    goal: [
      "Six observations suffisent pour étudier le coût métier. Une fausse alerte coûte 4 € et un cas manqué coûte 15 €.",
      "Use six observations to investigate business cost. A false alert costs €4 and a missed case costs €15.",
    ],
    task: [
      "Fais varier le coût des faux négatifs, puis teste une égalité au seuil. Pourquoi faut-il un jeu de test séparé ?",
      "Vary the cost of a false negative and test a score exactly at the threshold. Why keep a separate test set?",
    ],
    out: "30 8",
    code: "data = [(90,1), (78,0), (65,1), (49,0), (30,1), (9,0)]\ndef cost(t):\n    fp = sum(s >= t and y == 0 for s, y in data)\n    fn = sum(s < t and y == 1 for s, y in data)\n    return 4 * fp + 15 * fn\nbest = min([30, 50, 70], key=cost)\nprint(best, cost(best))",
  },
  {
    title: ["Stabiliser le softmax", "Compute a stable softmax"],
    goal: [
      "Décale les trois logits par leur maximum avant de calculer les exponentielles. Les probabilités restent les mêmes en arithmétique exacte.",
      "Subtract the maximum from all three logits before exponentiation. In exact arithmetic this leaves the probabilities unchanged.",
    ],
    task: [
      "Compare avec [0, 2, 1]. Vérifie la somme avant arrondi et explique ce que l’arrondi change.",
      "Compare with [0, 2, 1]. Check the sum before rounding and explain the effect of rounding.",
    ],
    out: "[0.09, 0.665, 0.245]",
    code: "from math import exp, isclose\n\nscores = [1000, 1002, 1001]\npeak = max(scores)\nvalues = [exp(x - peak) for x in scores]\nweights = [v / sum(values) for v in values]\nassert isclose(sum(weights), 1.0)\nprint([round(w, 3) for w in weights])",
  },
  {
    title: ["Compter les poids de LoRA", "Count LoRA weights"],
    goal: [
      "Les deux matrices ajoutent r × entrée et sortie × r paramètres. La projection de base reste gelée.",
      "The two factors add rank × input and output × rank parameters. The base projection stays frozen.",
    ],
    task: [
      "Essaie une projection rectangulaire puis deux couches. Explique pourquoi le nombre de poids ne prédit pas la qualité.",
      "Try a rectangular projection and then two layers. Explain why the parameter count cannot predict quality.",
    ],
    out: "65536 131072",
    code: 'def count(d_in, d_out, rank):\n    if not 1 <= rank <= min(d_in, d_out):\n        raise ValueError("Check adapter rank")\n    return rank * (d_in + d_out)\nprint(count(4096, 4096, 8), count(4096, 4096, 16))',
  },
  {
    title: ["Estimer le cache KV", "Size the KV cache"],
    goal: [
      "Deux tenseurs, 32 couches, 8 têtes KV, 128 composantes et 2 octets par valeur. La réserve fixe de 3 Gio est une hypothèse.",
      "Two tensors, 32 layers, 8 KV heads, 128 components and two bytes per value. The fixed 3 GiB reserve is an assumption.",
    ],
    task: [
      "Passe à 8 192 tokens. Calcule le nombre maximal de séquences avant la limite et précise les coûts ignorés.",
      "Increase the context to 8,192 tokens. Find the maximum concurrency within budget and name the costs omitted here.",
    ],
    out: "23.90 GiB\n24.40 GiB",
    code: 'gib = 2 ** 30\nweights = 8_000_000_000 * 2\nkv_per_token = 2 * 32 * 8 * 128 * 2\nfor n in (12, 13):\n    kv = n * 4096 * kv_per_token\n    used = (weights + kv) / gib + 3\n    print(f"{used:.2f} GiB")',
  },
  {
    title: [
      "Décider d’un accès en lecture",
      "Decide whether to grant read access",
    ],
    goal: [
      "La règle attend des attributs vérifiés par un service de confiance. Elle refuse la lecture si une décision ou le périmètre manque.",
      "This rule expects attributes from a trusted service. It denies reads when a decision or scope is missing.",
    ],
    task: [
      "Ajoute des tests pour deux écoles différentes, deux périmètres absents et une révocation pendant la session.",
      "Add tests for two different schools, two missing scopes and access revoked mid-session.",
    ],
    out: "True False False",
    code: 'def allowed(school, record_school, permit):\n    return (isinstance(school, str) and bool(school.strip())\n            and school == record_school and permit is True)\nprint(allowed("A", "A", True),\n      allowed("A", "B", True),\n      allowed("A", "A", None))',
  },
  {
    title: ["Retrouver le chemin critique", "Find the critical path"],
    goal: [
      "Deux appels démarrent ensemble. La génération de 400 ms attend les deux réponses. Le temps écoulé et la somme des durées divergent.",
      "Two calls start together. Generation takes 400 ms and waits for both responses. Compare elapsed time with cumulative work.",
    ],
    task: [
      "Décale le début du catalogue de 80 ms. Quelle optimisation réduit encore le temps perçu ?",
      "Delay the start of the catalog call by 80 ms. Which optimization still reduces user-visible latency?",
    ],
    out: "700 900\n700 800\n900 1200",
    code: "def elapsed(search, catalog, generation):\n    return max(search, catalog) + generation\nfor search in (200, 100, 500):\n    wall = elapsed(search, 300, 400)\n    work = search + 300 + 400\n    print(wall, work)",
  },

  {
    title: ["Détecter une fuite entre clients", "Detect customer overlap"],
    goal: [
      "Chaque ligne contient un client et sa partition. Vérifie que le même client ne se retrouve pas des deux côtés.",
      "Each row holds a customer and a split. Check whether a customer appears on both sides.",
    ],
    task: [
      "Déplace B dans une seule partition. Quel contrôle ajouter pour éviter un test vide ?",
      "Keep B in just one split. What else should you check to avoid an empty test set?",
    ],
    out: "['B']",
    code: 'rows = [("A", "train"), ("B", "train"),\n        ("B", "test"), ("C", "test")]\ntrain = {x for x, part in rows if part == "train"}\ntest = {x for x, part in rows if part == "test"}\nassert train and test\nprint(sorted(train & test))',
    system: 0,
  },
  {
    title: ["Reconstruire un run", "Reconstruct a run"],
    goal: [
      "L’adapter est inchangé mais la baseline a bougé. Compare les révisions d’un manifeste simplifié.",
      "The adapter is identical but the baseline moved. Compare revisions in a simplified manifest.",
    ],
    task: [
      "Supprime le tokenizer du déploiement. Comment rejeter également un identifiant vide ?",
      "Drop the tokenizer from the deployment. How would you also reject an empty ID?",
    ],
    out: "mismatch base",
    code: 'expected = {"base": "b7", "adapter": "a2",\n            "tokenizer": "t1"}\ndeployed = dict(expected)\ndeployed["base"] = "b8"\nfor key in sorted(expected):\n    if deployed.get(key) != expected[key]:\n        print("mismatch", key)',
    system: 1,
  },
  {
    title: ["Filtrer avant de classer", "Filter before ranking"],
    goal: [
      "Reproduis sur quatre passages les contraintes de tenant et de version au moment de la recherche.",
      "Apply tenant and version constraints to four passages at retrieval time.",
    ],
    task: [
      "Retire la version active du client A. Vérifie que le résultat reste vide malgré le score de B.",
      "Remove tenant A’s current version. Confirm the result stays empty despite B’s high score.",
    ],
    out: "['A3', 'A2']",
    code: 'rows = [(99, "B", 3, "B1"), (95, "A", 2, "A1"),\n        (80, "A", 3, "A2"), (90, "A", 3, "A3")]\nscope = ("A", 3)\nhits = [(s, doc) for s, t, v, doc in rows\n        if (t, v) == scope]\nprint([doc for s, doc in sorted(hits, reverse=True)[:2]])',
    system: 2,
  },
  {
    title: ["Éviter une double écriture", "Avoid a duplicate write"],
    goal: [
      "Une opération revient trois fois. Compare la clé et le contenu avant de réutiliser le reçu.",
      "The same operation arrives three times. Compare both key and contents before reusing a receipt.",
    ],
    task: [
      "Change le tenant au deuxième appel. Pourquoi le reçu précédent ne doit-il pas être retourné ?",
      "Change the tenant on the second call. Why must the first receipt stay private?",
    ],
    out: "created\nreuse\nconflict",
    code: 'records = {}\ndef submit(tenant, key, amount):\n    ref = (tenant, key)\n    if ref in records:\n        if records[ref] != amount:\n            return "conflict"\n        return "reuse"\n    records[ref] = amount\n    return "created"\nfor amount in [15, 15, 16]:\n    print(submit("A", "order-4", amount))',
    system: 3,
  },
  {
    title: ["Mesurer le temps au premier token", "Measure time to first token"],
    goal: [
      "Les temps incluent l’attente dans la file. Calcule le p95 par rang supérieur sur vingt mesures en millisecondes.",
      "These measurements include queue time. Compute the nearest-rank p95 of twenty observations in milliseconds.",
    ],
    task: [
      "Ajoute une seconde requête à 900 ms. Compare le p95, le maximum et la fraction au-dessus de 500 ms.",
      "Add another 900 ms request. Compare p95, maximum and the fraction over 500 ms.",
    ],
    out: "360 900 1 20",
    code: "times = [120] * 18 + [360, 900]\nrank = (95 * len(times) + 99) // 100\np95 = sorted(times)[rank - 1]\nslow = sum(t > 500 for t in times)\nprint(p95, max(times), slow, len(times))",
    system: 4,
  },
  {
    title: ["Comparer deux releases", "Compare two releases"],
    goal: [
      "Des compteurs agrégés masquent un canary dégradé. Compare les taux d’erreur par release sur la même fenêtre.",
      "Aggregate counts hide a failing canary. Compare error rates by release over the same window.",
    ],
    task: [
      "Ajoute une version sans trafic. Distingue données absentes et taux nul.",
      "Add a release with no traffic. Distinguish missing data from zero errors.",
    ],
    out: "stable 1 %\ncanary 8 %",
    code: 'samples = [("stable", 9, 900), ("canary", 8, 100)]\nfor version, errors, requests in samples:\n    if requests:\n        print(version, 100 * errors // requests, "%")\n    else:\n        print(version, "no data")',
    system: 5,
  },
];
// Source never enters markup unescaped. Keep the editor a native textarea for
// IME, dictation, touch selection, undo, keyboard navigation and copy/paste.
function pythonTokens(source) {
  const pattern =
    /#[^\n]*|(?:[fFrRbB]{0,2})(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|[a-zA-Z_]\w*|\b(?:0x[\da-fA-F_]+|\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?\d+)?)|[-+*/%<>=!&|^~@]+/g;
  const keys =
    /^(?:and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)$/;
  let html = "",
    pos = 0;
  for (const match of source.matchAll(pattern)) {
    const [token] = match;
    html += e(source.slice(pos, match.index));
    pos = match.index + token.length;
    const type = token.startsWith("#")
      ? "comment"
      : /['"]/.test(token)
        ? "string"
        : keys.test(token)
          ? "keyword"
          : /^(?:[0-9]|True$|False$|None$)/.test(token)
            ? "number"
            : source[pos] === "(" && /^\w/.test(token)
              ? "call"
              : /^\W/.test(token)
                ? "operator"
                : "";
    html += type ? `<span class="py-${type}">${e(token)}</span>` : e(token);
  }
  return html + e(source.slice(pos));
}
const pythonDrafts = new Map();
let stopPython = () => {};
function practicePanel(i, standalone = false) {
  const ex = examples[i];
  return `<section class="panel workshop" tabindex="-1" id="workshop">
    <div class="over">${tr("Atelier Python", "Python lab")} · ${String(i + 1).padStart(2, "0")} / ${examples.length}</div>
    <h2>${tr(...ex.title)}</h2><p>${tr(...ex.goal)}</p>
    <div class="ide">
      <div class="pyBar"><b>${I("code", 18)} atlas_${i + 1}.py</b><button id="copyCode">${tr("Copier", "Copy")}</button><button id="editPy" aria-pressed="false">${tr("Modifier", "Edit")}</button></div>
      <div class="pyScroll" id="pyScroll" tabindex="0" role="region" aria-label="${tr("Code Python", "Python code")}"><div class="pyLayer"><pre id="pyVisual"><code id="pyTokens"></code></pre><textarea id="pyInput" aria-label="${tr("Éditeur Python", "Python editor")}" spellcheck="false" wrap="off" autocomplete="off" autocapitalize="off" autocorrect="off" maxlength="16384" hidden></textarea></div></div>
      <div class="pyBar pyActions"><button id="runPy" aria-keyshortcuts="Control+Enter Meta+Enter">${I("play", 15)}${tr("Exécuter", "Run")}</button><button id="resetPy">${tr("Rétablir", "Reset")}</button><button id="savePy">${tr("Télécharger", "Download")} .py</button></div>
      <section id="consolePy" role="status" aria-atomic="true" hidden><b id="runState"></b><pre id="pyResult"></pre></section>
    </div>
    <button class="link gap" id="showOut" aria-expanded="false" aria-controls="sampleOut">${I("result", 18)}${tr("Résultat de l’exemple", "Sample output")}</button>
    <pre id="sampleOut" hidden>${e(ex.out)}</pre>
    <h3 class="gap">${tr("À toi de jouer", "Your turn")}</h3>
    <p>${tr(...ex.task)}</p>
    <details class="pyHelp"><summary>${tr("Un indice et les limites de l’atelier", "Hint and lab limits")}</summary><p>${pythonHints[i]}</p>
    <p>${tr("Utilise Ctrl ou ⌘ + Entrée pour lancer le code. Les brouillons restent en mémoire jusqu’au rechargement. Télécharge ton fichier pour le garder.", "Press Ctrl or ⌘ + Enter to run. Drafts remain in memory until reload. Download your file to keep it.")}</p>
    <p>${tr("MicroPython 1.29.0 s’exécute ici sans accès aux fichiers ni au réseau. Il diffère de CPython, avec une bibliothèque réduite et sans pip. Limites par essai de 3 s, 4 Mio de tas et 16 Kio chacun pour le code et la sortie. Pour aller plus loin, utilise Python 3.10+ sur ta machine.", "MicroPython 1.29.0 runs here with no file or network access. It differs from CPython, with fewer libraries and no pip. Each run allows 3 s, a 4 MiB heap and 16 KiB each for source and output. For more, use Python 3.10+ on your machine.")}</p></details>
    <button class="btn soft gap" id="copyTask">${tr("Copier l’exercice pour Claude ou Codex", "Copy exercise for Claude or Codex")}</button>
    <p class="footnote"><em>* ${tr("Cette consigne contient l’exemple initial. Ton brouillon reste ici. Si tu colles la consigne dans un assistant, tu la partages avec son fournisseur. Vérifie le code proposé avant de l’exécuter.", "This prompt uses the original example. Your draft stays here. Pasting the prompt into an assistant shares it with the provider. Review any suggested code before running it.")}</em></p>
    <a class="link gap" href="#studio">${I("code", 15)} ${tr("Écrire ton propre code", "Write your own code")} · Python, JavaScript, SQL</a>
    ${standalone ? "" : `<a class="link gap" href="#python/${i}">${tr("Voir tous les ateliers Python", "Browse all Python labs")} ${I("arrow", 17)}</a>`}
  </section>`;
}
const pythonHints = [
  tr(
    "Ajoute un set des identifiants déjà vus pour chaque classement. Décide si le doublon occupe un rang.",
    "Use a fresh set of seen IDs per ranking. Decide whether a duplicate takes up a rank.",
  ),
  tr(
    "Commence par tester le dénominateur de chaque ratio. L’absence de claims et l’absence de faits attendus sont deux cas distincts.",
    "Check each denominator first. No claims and no expected facts are different cases.",
  ),
  tr(
    "Compare une paire (devise, destinataire) validée à celle du reçu avant de le retourner.",
    "Compare a verified (currency, recipient) pair against the receipt before returning it.",
  ),
  tr(
    "Ajoute un exemple dont le score vaut 50. Compare ensuite >= et > sans changer les autres paramètres.",
    "Add a score of 50. Compare >= with > while holding everything else constant.",
  ),
  tr(
    "Affiche sum(weights), puis la somme des valeurs arrondies. Essaie trois scores identiques.",
    "Print sum(weights), then sum the rounded values. Try three equal scores.",
  ),
  tr(
    "Additionne count(4096, 1024, 8) pour chaque projection concernée.",
    "Add count(4096, 1024, 8) for each affected projection.",
  ),
  tr(
    "Retire les poids et la réserve du budget. Divise le reste par la mémoire d’une séquence avant d’arrondir à l’entier inférieur.",
    "Subtract weights and headroom from the budget. Divide by the memory per sequence and round down.",
  ),
  tr(
    "Commence par assert not allowed(None, None, True). Vérifie aussi une chaîne vide.",
    "Start with assert not allowed(None, None, True). Also check an empty string.",
  ),
  tr(
    "Ajoute 80 à la fin de la branche catalogue dans max(). Cette attente ne représente pas nécessairement du travail CPU.",
    "Add 80 to the catalog finish time in max(). This delay need not represent CPU work.",
  ),
  tr(
    "Compare les ensembles d’identifiants. Cela ne détecte pas les features calculées avec le futur.",
    "Compare ID sets. This does not catch features computed with future information.",
  ),
  tr(
    "Un commit de modèle ne fixe pas le runtime. En production, vérifie aussi l’image, la configuration et les empreintes des fichiers.",
    "A model commit does not pin the runtime. In production, also check image, configuration and file hashes.",
  ),
  tr(
    "Ici, le tuple contient le score, le tenant, la version et l’identifiant. Le tenant fiable vient du serveur.",
    "Each tuple holds score, tenant, version and ID. A trusted server supplies tenant identity.",
  ),
  tr(
    "Le dictionnaire illustre une règle séquentielle. En production, impose une contrainte unique transactionnelle et traite les opérations en attente.",
    "This dictionary models a sequential rule. Use a transactional uniqueness constraint and handle pending operations in production.",
  ),
  tr(
    "Le rang commence à 1. Un percentile sur ce petit lot est instable. En production, précise aussi le traitement des timeouts.",
    "Ranks start at one. This small-sample percentile is unstable. In production, specify how timeouts count.",
  ),
  tr(
    "Ces comptes représentent des requêtes terminées. En production, aligne la population de requêtes et la fenêtre avant toute comparaison.",
    "These counts represent completed requests. Align request populations and windows before comparing in production.",
  ),
];

function pythonPage(i) {
  main.innerHTML = `<div class="pyLanding"><div class="over">Atlas · Python</div><h1>${tr("Le laboratoire Python", "Python lab")}</h1>
   <p>${tr("Lis le code, prédis sa sortie puis teste une variante sur ton appareil. Aucun compte requis.", "Read the code, predict its output, then test a variation on your device. No account needed.")}</p></div>
   <a class="btn gap" href="#studio">${I("code", 18)} ${tr("Code libre et défis corrigés", "Free coding and practice problems")} · Python, JavaScript, SQL</a><div class="pyLayout"><aside class="panel"><h3>${tr("Ateliers", "Exercises")}</h3><div class="pyList">${examples.map((x, j) => `<a href="#python/${j}" ${j === i ? 'aria-current="page"' : ""}><small>${String(j + 1).padStart(2, "0")}</small>${tr(...x.title)}</a>`).join("")}</div>
   <label class="picker">${tr("Exercice", "Exercise")} <select id="exercise">${examples.map((x, j) => `<option value="${j}" ${i === j ? "selected" : ""}>${j + 1}. ${tr(...x.title)}</option>`).join("")}</select></label>
   <a class="link gap" href="#${Number.isInteger(examples[i].system) ? "systems/" + examples[i].system : "module/" + i}">${I("book", 16)} ${tr("Lire le module", "Read the lesson")}</a></aside>${practicePanel(i, true)}</div>`;
  $("#exercise").onchange = (ev) => go("python/" + ev.target.value);
  setupPractice(i, true);
}

function exerciseText(i) {
  const ex = examples[i];
  return [
    tr(
      "Accompagne-moi en français dans cet exercice Python. Demande-moi de prédire le résultat avant de donner un indice. Attends ma réponse.",
      "Coach me through this Python exercise in English. Ask me to predict the output before giving a hint. Wait for my response.",
    ),
    tr(...ex.task),
    ex.code,
    tr(
      "Ensuite, propose deux tests avec unittest dont un cas limite. Utilise uniquement la bibliothèque standard. Ne lis aucun fichier, ne lance aucune commande et ne contacte aucun service.",
      "Then suggest two unittest cases, including an edge case. Use the standard library only. Do not read files, run commands or contact external services.",
    ),
  ].join("\n\n");
}
function setupPractice(i) {
  const copy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      say(tr("Copié dans le presse-papiers", "Copied to clipboard"));
    } catch {
      popup(
        tr("Copie manuelle", "Copy manually"),
        `<textarea id="manualCopy" readonly aria-label="${tr("Texte à copier", "Text to copy")}">${e(value)}</textarea>`,
      );
      $("#manualCopy").select();
    }
  };
  const source = $("#pyInput"),
    preview = $("#pyVisual"),
    scroll = $("#pyScroll");
  const button = $("#runPy"),
    initial = examples[i].code,
    result = $("#pyResult");
  const runText = button.innerHTML;
  let worker = null,
    timeout;
  function paint() {
    $("#pyTokens").innerHTML = pythonTokens(source.value) + "\n";
    $("#resetPy").disabled = source.value === initial;
    if (source.value === initial) pythonDrafts.delete(i);
    else pythonDrafts.set(i, source.value);
  }
  function toggle(editing) {
    source.hidden = !editing;
    preview.setAttribute("aria-hidden", String(editing));
    scroll.tabIndex = editing ? -1 : 0;
    $("#editPy").setAttribute("aria-pressed", String(editing));
    $("#editPy").textContent = editing
      ? tr("Lire", "Read")
      : tr("Modifier", "Edit");
    if (editing) source.focus({ preventScroll: true });
  }
  function write(status, title, value = "") {
    const box = $("#consolePy");
    box.hidden = false;
    box.dataset.state = status;
    $("#runState").textContent = title;
    result.textContent = value;
    result.hidden = !value;
    result.scrollTop = 0;
  }
  function stop() {
    clearTimeout(timeout);
    worker?.terminate();
    worker = null;
    button.innerHTML = runText;
    button.classList.remove("running");
    source.readOnly = false;
    $("#resetPy").disabled = source.value === initial;
  }
  stopPython = () => {
    stop();
    stopPython = () => {};
  };
  function finish(status, value) {
    stop();
    const messages = {
      unavailable: tr(
        "Moteur indisponible. Recharge la page en ligne ou télécharge le fichier pour Python 3.10+.",
        "Interpreter unavailable. Reload online or download the file for Python 3.10+.",
      ),
      size: tr("Le code dépasse 16 Kio.", "Source exceeds 16 KiB."),
      limit: tr(
        "Limite atteinte. Réduis la sortie, la récursion ou la mémoire utilisée.",
        "Runtime limit reached. Reduce output, recursion or memory use.",
      ),
      timeout: tr(
        "Arrêt après 3 secondes. Vérifie tes boucles.",
        "Stopped after 3 seconds. Check your loops.",
      ),
      stopped: tr("Exécution interrompue.", "Run stopped."),
      error: tr("Erreur Python", "Python error"),
      done: value
        ? value.trim() === examples[i].out
          ? tr("Sortie identique à l’exemple", "Output matches the sample")
          : tr("Sortie de ton programme", "Program output")
        : tr(
            "Terminé. Utilise print() pour afficher un résultat.",
            "Finished. Use print() to display a result.",
          ),
    };
    write(status, messages[status], value);
  }
  function run() {
    if (worker) {
      finish("stopped");
      return;
    }
    write("wait", tr("Chargement de MicroPython…", "Loading MicroPython…"));
    try {
      worker = new Worker("./scripts/python-worker.js");
      const current = worker;
      worker.onerror = () => {
        if (current === worker) finish("unavailable");
      };
      worker.onmessage = ({ data }) => {
        if (current !== worker) return;
        if (data.status === "started") {
          write("wait", tr("Exécution locale…", "Running locally…"));
          clearTimeout(timeout);
          timeout = setTimeout(() => finish("timeout"), 3000);
        } else finish(data.status, data.text);
      };
      timeout = setTimeout(() => finish("unavailable"), 15000);
      button.textContent = tr("Arrêter", "Stop");
      button.classList.add("running");
      source.readOnly = true;
      $("#resetPy").disabled = true;
      worker.postMessage(source.value);
    } catch {
      finish("unavailable");
    }
  }
  source.value = pythonDrafts.get(i) ?? initial;
  paint();
  source.oninput = () => {
    paint();
    $("#consolePy").hidden = true;
  };
  source.onkeydown = (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key === "Enter" && !ev.isComposing) {
      ev.preventDefault();
      if (!ev.repeat) run();
    }
  };
  $("#editPy").onclick = () => toggle(source.hidden);
  $("#resetPy").onclick = () => {
    if (
      !window.confirm(
        tr(
          "Remplacer ton brouillon par l’exemple initial ?",
          "Replace your draft with the original example?",
        ),
      )
    )
      return;
    source.value = initial;
    source.oninput();
    scroll.scrollLeft = scroll.scrollTop = 0;
  };
  $("#savePy").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([source.value], { type: "text/plain;charset=utf-8" }),
    );
    a.download = "atlas_" + (i + 1) + ".py";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  };
  button.onclick = run;
  if ($("#toCode"))
    $("#toCode").onclick = () => {
      $("#workshop").focus();
      $("#workshop").scrollIntoView({ block: "start" });
    };
  $("#copyCode").onclick = () => copy(source.value);

  $("#copyTask").onclick = () => copy(exerciseText(i));
  $("#showOut").onclick = () => {
    const output = $("#sampleOut");
    output.hidden = !output.hidden;
    $("#showOut").setAttribute("aria-expanded", String(!output.hidden));
  };
}

// A public, role-based starting point. No personal profile or employer details.
function careerGuide() {
  const rows = [
    [
      tr(
        "Une API rapide se trompe de contrat",
        "A fast API cites the wrong contract",
      ),
      tr(
        "Tu sais déjà isoler un index et tracer une requête. Vérifie ensuite si la clause signée entre dans le top k et si la réponse la cite sans changer le délai.",
        "If you can isolate an index and trace requests, take the next step. Check whether the signed clause makes the top k and whether the answer preserves the notice period.",
      ),
      0,
    ],
    [
      tr(
        "Le service tient son SLO, les clients rappellent",
        "The service meets its SLO, yet customers call back",
      ),
      tr(
        "Relie les traces à des résultats métier différés. Analyse un jeu annoté par version, distingue un oubli d’une invention et chiffre les erreurs critiques.",
        "Connect traces to delayed outcomes. Compare versions on labeled cases, separate omissions from fabrications and quantify critical errors.",
      ),
      1,
    ],
    [
      tr("Un retry risque de payer deux fois", "A retry could pay twice"),
      tr(
        "Étends tes réflexes de reprise et d’IAM au comportement de l’agent. Montre comment vérifier le reçu, suspendre une action ambiguë et demander une nouvelle validation.",
        "Apply recovery and IAM practices to agent behavior. Demonstrate receipt checks, pausing an uncertain operation and requesting renewed approval.",
      ),
      2,
    ],
  ];
  return `<details class="bridge"><summary>${tr("Du Cloud et du SRE à l’AI Engineering", "From cloud engineering and SRE to AI engineering")}${I("plus", 18)}</summary><div class="bridgeBody"><p>${tr("Un AI Platform Engineer fournit les capacités communes de déploiement, d’accès et de mesure. Un AI Engineer conçoit aussi le comportement du produit et démontre sa qualité sur des cas métier. Les responsabilités se recoupent selon les équipes. Voici trois preuves à construire pour un entretien.", "An AI platform engineer provides shared deployment, access and monitoring capabilities. An AI engineer also designs product behavior and demonstrates its quality on real tasks. Ownership varies by team. Build these three examples for your next interview.")}</p>${rows.map(([t, d, i]) => `<section><h3>${t}</h3><p>${d}</p><a class="link" href="#terrain/${i}">${tr("Traiter le cas", "Work through the case")}${I("chev", 16)}</a></section>`).join("")}</div></details>`;
}
const predictions = [
  [
    30,
    90,
    tr(
      "À 90°, que vaut la similarité cosinus ?",
      "At 90°, what is the cosine similarity?",
    ),
    ["1", "0", "−1"],
    1,
    tr(
      "Les vecteurs sont orthogonaux. La projection sur la requête est nulle.",
      "The vectors are orthogonal. The projection onto the query is zero.",
    ),
  ],
  [
    2,
    0,
    tr(
      "Tu gardes deux faits exacts sur trois, sans rien ajouter. Quelle est la fidélité ?",
      "Keep two correct facts out of three and add nothing. What is the faithfulness score?",
    ),
    ["0 %", "67 %", "100 %"],
    2,
    tr(
      "Deux affirmations sur deux sont justifiées. La couverture tombe à deux faits sur trois.",
      "Both claims are supported. Coverage drops to two facts out of three.",
    ),
  ],
  [
    0,
    1,
    tr(
      "Le reçu devient introuvable et le statut reste inconnu. Que faire ?",
      "The receipt disappears and the status is unknown. What next?",
    ),
    [
      tr("Suspendre", "Pause"),
      tr("Renvoyer", "Resubmit"),
      tr("Clôturer", "Close"),
    ],
    0,
    tr(
      "L’absence de reçu laisse deux issues possibles. Réconcilie le statut avec le prestataire avant toute écriture.",
      "A missing receipt leaves two possibilities. Reconcile with the provider before any further write.",
    ),
  ],
  [
    50,
    100,
    tr(
      "Combien coûtent les erreurs au seuil de 100 % ?",
      "What do errors cost at a threshold of 100%?",
    ),
    ["0 €", "20 €", "75 €"],
    2,
    tr(
      "Aucun score n’atteint le seuil. Cinq urgences manquées à 15 € coûtent 75 €.",
      "No score reaches the threshold. Five missed cases at €15 each cost €75.",
    ),
  ],
  [
    2,
    0,
    tr(
      "Si le score de « train » passe à zéro, quel poids reçoit-il ?",
      "If the score for “train” falls to zero, what weight does it receive?",
    ),
    ["0 %", "≈ 21 %", "≈ 33 %"],
    1,
    tr(
      "Les scores sont 0, 0 et 1. Le poids vaut exp(0) / (2 + exp(1)), soit environ 0,212.",
      "The scores are 0, 0 and 1. The weight is exp(0) / (2 + exp(1)), approximately 0.212.",
    ),
  ],
  [
    2,
    3,
    tr(
      "De r = 8 à r = 16, les poids ajoutés sont multipliés par combien ?",
      "From rank 8 to 16, by what factor does the number of added weights grow?",
    ),
    ["× 2", "× 4", "× 8"],
    0,
    tr(
      "Les deux facteurs sont linéaires en r. Le total passe de 65 536 à 131 072 paramètres.",
      "Both factors scale linearly with rank. The total rises from 65,536 to 131,072 parameters.",
    ),
  ],
  [
    12,
    13,
    tr(
      "La treizième séquence tient-elle dans les 24 Gio ?",
      "Does the thirteenth sequence fit in 24 GiB?",
    ),
    [tr("Oui", "Yes"), tr("Tout juste", "Exactly"), tr("Non", "No")],
    2,
    tr(
      "Chaque séquence ajoute 0,5 Gio. Le total passe de 23,90 à 24,40 Gio environ.",
      "Each sequence adds 0.5 GiB. Memory rises from about 23.90 to 24.40 GiB.",
    ),
  ],
  [
    0,
    2,
    tr(
      "Le droit de lecture est révoqué en cours de session. Quelle réponse ?",
      "Read access is revoked mid-session. What should the service do?",
    ),
    [
      tr("Servir le cache", "Serve cache"),
      tr("Refuser", "Deny"),
      tr("Lire un extrait", "Read a snippet"),
    ],
    1,
    tr(
      "La politique actuelle s’applique aussi au cache. Une session ouverte ne garantit aucun droit futur.",
      "The current policy also applies to the cache. An open session does not guarantee future access.",
    ),
  ],
  [
    200,
    100,
    tr(
      "La recherche passe de 200 à 100 ms. Quel est le nouveau temps total ?",
      "Retrieval drops from 200 to 100 ms. What is the new elapsed time?",
    ),
    ["700 ms", "600 ms", "800 ms"],
    0,
    tr(
      "Le catalogue prend toujours 300 ms. La génération ajoute 400 ms après la branche la plus lente.",
      "The catalog still takes 300 ms. Generation adds 400 ms after the slower branch finishes.",
    ),
  ],
];
function predictPanel(i) {
  const [, , prompt, choices] = predictions[i];
  return `<section class="panel predict"><div class="over">${tr("À toi de prédire", "Make a prediction")}</div><h2>${prompt}</h2><div class="act">${choices.map((choice, j) => `<button class="btn soft" data-prediction="${j}" aria-pressed="false">${choice}</button>`).join("")}</div><div role="status" id="predictionResult"></div></section>`;
}
