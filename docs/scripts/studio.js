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
  // Mission fixtures are synthetic, deliberately small and independently testable.
  // IDs 0..5 remain stable. These missions append IDs 6..11 in all languages.
  tasks.push(
    {
      name: T("Retrieval : sélectionner la preuve autorisée", "Retrieval: select authorized evidence"),
      prompt: T("Un retriever renvoie des candidats annotés. Retourne l’id du meilleur candidat autorisé et actif, par score décroissant puis id croissant. Les flags valent 0 ou 1. S’il n’y a aucune preuve admissible, renvoie 0.", "A retriever returns annotated candidates. Return the ID of the highest-scoring authorized, active candidate, breaking ties by smallest ID. Flags are 0 or 1. Return 0 when no evidence is eligible."),
      columns: [["id","INTEGER"],["allowed","INTEGER"],["active","INTEGER"],["score","INTEGER"]],
      fixtures: [[[1,0,1,98],[2,1,0,99],[3,1,1,73],[4,1,1,61]],[],[[7,1,1,82],[5,1,1,82],[9,0,1,95]],[[1,0,1,100],[2,1,0,95]]],
      expected: ["3","0","5","0"],
      hint: T("Filtre le droit et la version avant de classer. Un score élevé ne vaut pas une autorisation.", "Filter access and version before ranking. A high score is not an access grant."),
      why: T("L’ensemble autorisé est classé, puis on prend son premier candidat. En production, applique les ACL au retrieval et contrôle la provenance avant la génération. Le score entier est ici fictif.", "Rank the eligible set, then take its first candidate. In production enforce ACLs at retrieval and verify provenance before generating. The integer score here is synthetic."),
      python: "ok = [r for r in rows if r[1] == 1 and r[2] == 1]\nreturn min(ok, key=lambda r: (-r[3], r[0]))[0] if ok else 0",
      js: "const ok = rows.filter(r => r[1] === 1 && r[2] === 1);\nok.sort((a,b) => b[3]-a[3] || a[0]-b[0]);\nreturn ok[0]?.[0] ?? 0;",
      sql: "SELECT COALESCE((SELECT id FROM events\nWHERE allowed = 1 AND active = 1\nORDER BY score DESC, id ASC LIMIT 1), 0);",
      lesson: "module/0",
    },
    {
      name: T("Evals : compter les affirmations non étayées", "Evals: count unsupported claims"),
      prompt: T("Chaque ligne contient un identifiant d’affirmation et le résultat binaire d’une annotation humaine. Compte les claim_id distincts dont supported vaut 0. Les répétitions d’un même claim_id portent la même annotation. Renvoie 0 si aucune.", "Each row contains a claim ID and a binary human annotation. Count distinct claim_id values with supported equal to 0. Repeated IDs carry the same annotation. Return 0 if none."),
      columns: [["claim_id","TEXT"],["supported","INTEGER"]],
      fixtures: [[["c1",1],["c2",0],["c2",0],["c3",0]],[],[["c1",1],["c1",1]], [["c1",0],["c2",0],["c3",0],["c3",0]]],
      expected: ["2","0","0","3"],
      hint: T("Après filtrage sur supported, utilise un ensemble, pas un compteur de lignes.", "After filtering on supported, use a set rather than a row counter."),
      why: T("Une affirmation répétée ne doit pas gonfler le décompte. Ces labels sont supposés fiables pour l’exercice. Une évaluation réelle doit préciser sa grille et mesurer l’accord des annotateurs.", "Repeated claims must not inflate the count. The exercise assumes reliable labels. A real evaluation needs an explicit rubric and measurement of annotator agreement."),
      python: "return len(set(r[0] for r in rows if r[1] == 0))",
      js: "return new Set(rows.filter(r => r[1] === 0).map(r => r[0])).size;",
      sql: "SELECT COUNT(DISTINCT claim_id) FROM events WHERE supported = 0;",
      lesson: "module/1",
    },
    {
      name: T("Agents : réconcilier des opérations idempotentes", "Agents: reconcile idempotent operations"),
      prompt: T("Calcule le montant total en centimes réellement validé, en comptant chaque operation_id une fois. Seules les lignes committed sont retenues. Pour une même opération, le montant validé est invariant. Le jeu est un journal fictif, jamais un ordre de paiement.", "Compute the total committed amount in cents, counting each operation_id once. Include only committed rows. For a given operation, committed amounts are invariant. This fixture is a synthetic ledger, never a payment instruction."),
      columns: [["operation_id","TEXT"],["status","TEXT"],["cents","INTEGER"]],
      fixtures: [[["r1","committed",4000],["r1","committed",4000],["r2","pending",2500],["r3","committed",1000]],[],[["r1","pending",500],["r1","committed",500],["r2","committed",0]], [["r1","timeout",100],["r2","pending",200]]],
      expected: ["5000","0","500","0"],
      hint: T("Conserve un montant par identifiant validé. Ne considère pas un timeout comme un échec garanti.", "Keep one amount per committed ID. Do not treat a timeout as a guaranteed failure."),
      why: T("La réconciliation ne crée aucun effet de bord. La déduplication de ce journal n’est pas un mécanisme de paiement : le système producteur doit lui aussi garantir l’idempotence et réconcilier les états ambigus.", "Reconciliation has no side effects. Deduplicating this ledger is not a payment mechanism: the producer must also enforce idempotency and reconcile ambiguous states."),
      python: "committed = {}\nfor operation, status, cents in rows:\n    if status == 'committed':\n        committed[operation] = cents\nreturn sum(committed.values())",
      js: "const committed = new Map();\nfor (const [id,status,cents] of rows) {\n  if (status === 'committed') committed.set(id,cents);\n}\nreturn [...committed.values()].reduce((sum,v)=>sum+v,0);",
      sql: "WITH committed AS (SELECT operation_id, MIN(cents) AS amount\nFROM events WHERE status = 'committed' GROUP BY operation_id)\nSELECT COALESCE(SUM(amount),0) FROM committed;",
      lesson: "module/2",
    },
    {
      name: T("GPU : calculer la mémoire brute du KV cache", "GPU: calculate raw KV cache memory"),
      prompt: T("Chaque ligne est une séquence sans partage de préfixe. Calcule le total brut du KV cache en KiB : 32 layers, 8 KV heads, head dimension 128, 2 octets par élément, clés et valeurs. Les positions sont déjà matérialisées. Aucun poids, padding ou overhead inclus.", "Each row is a sequence without prefix sharing. Calculate total raw KV cache in KiB: 32 layers, 8 KV heads, head dimension 128, 2 bytes per element, keys and values. Positions are already materialized. Exclude weights, padding and overhead."),
      columns: [["sequence_id","INTEGER"],["positions","INTEGER"]],
      fixtures: [[[1,4096],[2,2048]],[],[[1,1],[2,0]],[[1,4096],[2,4096],[3,4096]]],
      expected: ["786432","0","128","1572864"],
      hint: T("Octets par position = 2 × 32 × 8 × 128 × 2. Divise par 1 024 pour obtenir les KiB.", "Bytes per position = 2 × 32 × 8 × 128 × 2. Divide by 1,024 to get KiB."),
      why: T("Ce modèle donne 128 KiB par token. Additionne les positions de toutes les séquences, puis multiplie. Un dimensionnement réel doit réserver de la VRAM pour le runtime et tenir compte de l’allocateur.", "This model yields 128 KiB per token. Sum positions across sequences, then multiply. Real sizing needs runtime VRAM and allocator considerations."),
      python: "return sum(r[1] for r in rows) * (2 * 32 * 8 * 128 * 2 // 1024)",
      js: "return rows.reduce((sum,r) => sum+r[1],0) * (2*32*8*128*2/1024);",
      sql: "SELECT COALESCE(SUM(positions),0) * (2*32*8*128*2/1024) FROM events;",
      lesson: "expert/1",
    },
    {
      name: T("LLM Gateway : filtrer les retries autorisés", "LLM Gateway: filter eligible retries"),
      prompt: T("Compte les appels que cette politique fictive permet de réessayer : statut 429 ou 503, opération déclarée idempotente, moins de 3 tentatives totales déjà effectuées et budget restant d’au moins 250 ms. On suppose que chaque ligne représente un appel distinct.", "Count calls that this illustrative policy allows retrying: status 429 or 503, declared idempotent operation, fewer than 3 total attempts already made, and at least 250 ms remaining. Each row represents a distinct call."),
      columns: [["id","INTEGER"],["status","INTEGER"],["idempotent","INTEGER"],["attempts","INTEGER"],["remaining_ms","INTEGER"]],
      fixtures: [[[1,429,1,1,500],[2,503,0,1,500],[3,503,1,3,500],[4,429,1,2,249],[5,503,1,2,250]],[],[[1,429,1,2,250],[2,400,1,1,999]],[[1,200,1,1,500],[2,429,0,2,999]]],
      expected: ["2","0","1","0"],
      hint: T("Toutes les conditions sont conjointes, mais les deux statuts sont alternatifs. Vérifie précisément les bornes.", "All conditions must hold, but the two status codes are alternatives. Check the boundaries carefully."),
      why: T("Un code retryable ne suffit pas. En production, gère les délais du fournisseur, Retry-After si disponible, jitter, budget global, résultats ambigus et circuit breaker. Ce filtre ne lance aucun retry.", "A retryable status alone is insufficient. In production handle provider delays, Retry-After when present, jitter, total budget, ambiguous outcomes and circuit breakers. This filter performs no retries."),
      python: "return sum(1 for r in rows if r[1] in (429,503) and r[2] == 1 and r[3] < 3 and r[4] >= 250)",
      js: "return rows.filter(r => [429,503].includes(r[1]) && r[2] === 1 && r[3] < 3 && r[4] >= 250).length;",
      sql: "SELECT COUNT(*) FROM events WHERE status IN (429,503)\nAND idempotent = 1 AND attempts < 3 AND remaining_ms >= 250;",
      lesson: "module/8",
    },
    {
      name: T("Release : appliquer un gate de canary", "Release: implement a canary gate"),
      prompt: T("Retourne 1 si le cohort canary contient au moins 5 observations et au plus 20 % de statuts 5xx, sinon 0. N’utilise pas les requêtes stable. Les seuils sont pédagogiques. Ce gate n’autorise pas réellement un déploiement.", "Return 1 if the canary cohort has at least 5 observations and at most 20% 5xx statuses, otherwise 0. Ignore stable requests. Thresholds are pedagogical. This gate does not actually authorize a deployment."),
      columns: [["id","INTEGER"],["cohort","TEXT"],["status","INTEGER"]],
      fixtures: [[[1,"canary",200],[2,"canary",200],[3,"canary",503],[4,"canary",200],[5,"canary",200],[6,"stable",503]],[],[[1,"canary",200],[2,"canary",200],[3,"canary",200],[4,"canary",200]],[[1,"canary",200],[2,"canary",503],[3,"canary",200],[4,"canary",500],[5,"canary",200]]],
      expected: ["1","0","0","0"],
      hint: T("Évite une division par zéro : après avoir filtré canary, vérifie n ≥ 5 et 5 × erreurs ≤ n.", "Avoid dividing by zero: after filtering canary, check n ≥ 5 and 5 × errors ≤ n."),
      why: T("Un seuil seul n’est pas une preuve de sûreté. Il faut notamment un volume représentatif, des SLI de qualité et de latence, une comparaison au stable et un rollback testé.", "A threshold alone does not establish safety. A representative sample, quality and latency SLIs, comparison with stable, and a tested rollback are also needed."),
      python: "canary = [r for r in rows if r[1] == 'canary']\nn = len(canary)\nerrors = sum(1 for r in canary if 500 <= r[2] <= 599)\nreturn int(n >= 5 and 5 * errors <= n)",
      js: "const canary = rows.filter(r => r[1] === 'canary');\nconst errors = canary.filter(r => r[2] >= 500 && r[2] <= 599).length;\nreturn Number(canary.length >= 5 && 5*errors <= canary.length);",
      sql: "SELECT CASE WHEN COUNT(*) >= 5 AND\n5 * COALESCE(SUM(CASE WHEN status BETWEEN 500 AND 599 THEN 1 ELSE 0 END), 0) <= COUNT(*)\nTHEN 1 ELSE 0 END FROM events WHERE cohort = 'canary';",
      lesson: "expert/6",
    },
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
  function pack(lang, source, rows, task) {
    if (!rows) return source;
    if (lang === "sql") {
      const seed = rows.length
        ? "INSERT INTO events VALUES " +
          rows
            .map(
              (r) =>
                "(" +
                r
                  .map((x) => (typeof x === "string" ? "'" + x.replaceAll("'", "''") + "'" : x))
                  .join(",") +
                ")",
            )
            .join(",") +
          ";\n"
        : "";
      return (
        "CREATE TABLE events(" + (task?.columns ?? [["id","INTEGER"],["tenant","TEXT"],["status","INTEGER"],["ms","INTEGER"],["tokens","INTEGER"]]).map(c=>c.join(" ")).join(",") + ");\n" +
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
    const applied = Object.keys(FieldworkCode).find(
      (k) => route === "python-atelier-" + k.replace("/", "-"),
    );
    const experiment = lesson ? Experiments[lesson] : applied ? {...FieldworkCode[applied], result: FieldworkCode[applied].changed} : null;
    const key =
      experiment || keys.includes(route) || Object.hasOwn(languages, route)
        ? route
        : "python";
    const [lang, index] = experiment ? ["python"] : key.split("-"),
      task = tasks[index],
      activeFixtures = task?.fixtures ?? fixtures,
      activeNames = task?.columns?.map(c=>c[0]) ?? names,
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
      task?.fixtures ? T("Cas supplémentaire", "Additional case") : T("Dix requêtes", "Ten requests"),
    ];
    const nav = () => {
      const item = (name,i) => {
        const k=lang+(i>=0?"-"+i:"");
        return `<a href="#studio/${k}" ${k===key?'aria-current="page"':""}><span class="studioNavIcon">${state.puzzles.includes(k)?I("check",16):I(i<0?"code":"circle",15)}</span><span>${name}</span></a>`;
      };
      return item(free,-1)+`<h3>${T("Fondamentaux","Fundamentals")}</h3>`+
        tasks.slice(0,6).map((t,i)=>item(t.name,i)).join("")+
        `<h3>${T("Missions AI Engineering","AI engineering missions")}</h3>`+
        tasks.slice(6).map((t,i)=>item(t.name,i+6)).join("");
    };
    const picker = () => {
      const option=(name,i)=>`<option value="${lang+(i>=0?"-"+i:"")}" ${!experiment&&i===(task?+index:-1)?"selected":""}>${e(name)}</option>`;
      return (experiment?`<option selected value="${key}">${T("Exemple du cours","Lesson example")}</option>`:"")+option(free,-1)+
        `<optgroup label="${T("Fondamentaux","Fundamentals")}">${tasks.slice(0,6).map((t,i)=>option(t.name,i)).join("")}</optgroup><optgroup label="${T("Missions AI Engineering","AI engineering missions")}">${tasks.slice(6).map((t,i)=>option(t.name,i+6)).join("")}</optgroup>`;
    };
    const table = (rows) =>
      `<div class="fixture" tabindex="0"><table><thead><tr>${activeNames.map((n) => `<th>${n}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v) => `<td>${e(String(v))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const example = {
      python: "print(sum([40, 60, 20]))",
      js: "console.log([40, 60, 20].reduce((a, b) => a + b, 0));",
      sql: "WITH usage(n) AS (VALUES (40), (60), (20))\nSELECT SUM(n) FROM usage;",
    }[lang];
    main.innerHTML = `<div class="pyLanding"><div class="over">Atlas · ${T("Programmation", "Programming")}</div><h1>${title}</h1>
 <p>${T("Écris librement ou résous une mission. Chaque langage garde son propre brouillon jusqu’au rechargement de la page.", "Write freely or solve a mission. Each language keeps a separate draft until the page reloads.")}</p><div class="studioFacts"><span>${I("check",15)} ${T("Interpréteurs locaux","Local interpreters")}</span><span>${I("lab",15)} 36 ${T("défis","challenges")}</span><span>${I("code",15)} ${T("Code libre","Free coding")}</span></div></div>
 <aside class="forgeTeaser"><span>${I("code",19)}</span><div><strong>${T("Prêt à réparer un vrai programme ?","Ready to repair a real program?")}</strong><p>${T("Projets Python complets et tests de non-régression.","Complete Python repair projects and regression tests.")}</p></div><a class="link" href="#forge">${T("La Forge","The Forge")}</a></aside>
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
 <select aria-label="${T("Choisir un exercice", "Select exercise")}" id="codePick">${picker()}</select>
 <a class="link gap" href="#python">${I("book", 16)} ${T("Exemples Python", "Python examples")}</a></aside>
 <article class="panel workshop codeEditor">
 ${experiment ? `<a class="link" href="${applied ? Fieldwork.href(applied) : "#" + lesson}">${I("back", 16)} ${applied ? T("Retour à l’atelier", "Back to workshop") : T("Retour à la leçon", "Back to lesson")}</a>` : ""}
 <h2>${applied ? e(FieldworkData.items[applied].title) : experiment ? e(Learn.title(Learn.keyOf(lesson))) : task ? task.name : free + " · " + label}</h2>
 ${
   task
     ? `<p>${task.prompt}</p>${task.lesson ? `<a class="link studioLesson" href="#${task.lesson}">${I("book",16)} ${T("Comprendre la notion avant de coder","Understand the concept before coding")}</a>` : ""}
 <p>${lang === "sql" ? T("Écris une requête qui renvoie un seul nombre. La table events est créée pour chaque test.", "Write a query returning one number. The events table is created for each test.") : T("Complète solve(rows) et renvoie un nombre. Chaque ligne est un tableau dans l’ordre indiqué. Le programme appelle ta fonction et affiche le résultat.", "Complete solve(rows) and return a number. Each row is an array in the order shown. The runner calls the function and prints its result.")}</p>
 <details class="pyHelp"><summary>${T("Données de test et résultats attendus", "Test data and expected results")}</summary><p>${task.columns ? T("Les données sont synthétiques ; les colonnes ont le sens défini dans la mission.", "Synthetic data; the fields follow the mission contract.") : T("Jeux fictifs. ms indique la durée en millisecondes et tokens le nombre de tokens produits.", "Synthetic data. ms is elapsed time in milliseconds and tokens counts generated tokens.")}</p>${activeFixtures.map((rows, i) => `<h3>${datasets[i]} · ${T("Attendu", "Expected")} ${task.expected[i]}</h3>${rows.length ? table(rows) : "∅"}`).join("")}</details>
 <p class="trackNote">${lang === "sql" ? "events" : "rows"} · ${activeNames.join(" · ")}<br>${T("Exécuter utilise le premier jeu. Tester lance les quatre jeux.", "Run uses the first dataset. Check runs all four.")}</p>`
     : experiment
       ? `<div class="experimentSteps">${experimentSteps(experiment)}</div>`
       : `<p>${tips[lang]}</p><details class="pyHelp"><summary>${T("Voir un exemple", "See a sample")}</summary><pre class="solutionSrc">${tokens(lang, example)}</pre></details>`
 }
 <div class="ide"><div class="pyBar"><b>${I("code", 15)} ${filename(lang, key)}</b><button id="indentCode" type="button" title="${T("Insérer une indentation","Insert indentation")}">${T("Indenter","Indent")}</button><button id="copyCode">${T("Copier", "Copy")}</button></div>
 <div class="pyScroll"><div class="pyLayer"><pre id="pyVisual" aria-hidden="true"><code id="pyTokens"></code></pre><textarea id="pyInput" aria-label="${T("Éditeur", "Editor")} ${label}" spellcheck="false" wrap="off" autocomplete="off" autocapitalize="off" autocorrect="off" maxlength="16384"></textarea></div></div>
 <div class="pyBar pyActions"><button id="runPy" aria-keyshortcuts="Control+Enter Meta+Enter">${launch}</button>${task ? `<button id="checkCode">${verify} · 4</button>` : ""}<button id="resetPy">${T("Réinitialiser", "Reset")}</button><button id="savePy">${T("Télécharger", "Download")}</button></div>
 <section id="consolePy" role="status" aria-atomic="true" hidden><b id="runState"></b><pre id="pyResult"></pre><p id="studioDiagnosis" hidden></p></section></div>
 ${
   task
     ? `<details class="pyHelp"><summary>${T("Indice 1 : comprendre le problème", "Hint 1: understand the problem")}</summary><p>${task.hint}</p></details>
 <details class="pyHelp"><summary>${T("Indice 2 : décomposer la solution", "Hint 2: break down the solution")}</summary><p>${task.why}</p></details>
 <details class="pyHelp solution"><summary>${T("Afficher la solution", "Show solution")}</summary><pre class="solutionSrc"><code>${tokens(lang, solution)}</code></pre><p>${task.why}</p><button class="link">${T("Copier la solution", "Copy solution")}</button></details>
 <details class="pyHelp studioCoach"><summary>${T("Continuer avec un assistant externe", "Continue with an external assistant")}</summary><p>${T("Copie une consigne de tutorat avec la mission, la structure des données et les tests publics. Ton code, ta progression et tes données personnelles ne sont pas inclus. Ouvre ensuite ton assistant préféré dans ton propre compte. Atlas ne se connecte à aucun modèle.", "Copy a tutoring prompt with the mission, data structure and public tests. Your code, progress and personal data are not included. Then open your preferred assistant with your own account. Atlas does not connect to a model.")}</p><button type="button" id="copyTutor" class="link">${I("copy",16)} ${T("Copier la consigne de tutorat","Copy tutoring prompt")}</button><div class="studioProviders"><a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT ${I("external",15)}</a><a href="https://chatgpt.com/codex" target="_blank" rel="noopener noreferrer">Codex ${I("external",15)}</a><a href="https://claude.ai/" target="_blank" rel="noopener noreferrer">Claude ${I("external",15)}</a><a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer">Gemini ${I("external",15)}</a></div></details>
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
    $("#indentCode").onclick = () => {
      if (editor.readOnly) return;
      const pad = lang === "python" ? "    " : "  ";
      if (editor.value.length + pad.length > editor.maxLength) return;
      editor.setRangeText(pad, editor.selectionStart, editor.selectionEnd, "end");
      paint(); editor.focus();
    };
    if (task) {
      $(".solution button").onclick = () => copy(solution);
      $("#copyTutor").onclick = () => copy(T(
        "Agis comme un mentor en AI Engineering. Donne d’abord un indice, puis demande ma tentative. Explique les erreurs et les cas limites sans inventer de résultat. Ne donne la solution complète que sur demande.",
        "Act as an AI engineering mentor. Give a hint first, then ask for my attempt. Explain errors and boundary cases without inventing results. Provide the full solution only on request."
      ) + "\n\n" + label + "\n" + task.name + "\n" + task.prompt + "\n" + activeNames.join(", ") + "\n" + JSON.stringify(activeFixtures.map((rows,i)=>({rows,expected:task.expected[i]})), null, 2));
    }
    $("#savePy").onclick = () => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(
        new Blob([editor.value], { type: "text/plain;charset=utf-8" }),
      );
      link.download = filename(lang, key);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 4000);
    };
    const show = (status, name, text = "", guidance = "") => {
      output.hidden = false;
      output.dataset.state = status;
      $("#runState").textContent = name;
      $("#pyResult").textContent = text;
      $("#pyResult").hidden = !text;
      const advice=$("#studioDiagnosis");
      advice.textContent=guidance;
      advice.hidden=!guidance;
    };
    const stop = () => {
      clearTimeout(timer);
      worker?.terminate();
      worker = null;
      editor.readOnly = false;
      $("#indentCode").disabled = false;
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
    function diagnose(status, text) {
      if(status==="done")return "";
      if(/SyntaxError|syntax error|IndentationError/i.test(text))return T("Contrôle la syntaxe, les parenthèses et l’indentation. Relis la ligne indiquée par le moteur.","Check syntax, parentheses and indentation. Review the line reported by the interpreter.");
      if(/NameError|ReferenceError|no such column|no such table/i.test(text))return T("Vérifie les noms et leur portée. Compare-les aux colonnes et à la signature de la mission.","Check identifiers and scope. Compare them with the column names and mission signature.");
      if(/ZeroDivisionError|division by zero|TypeError/i.test(text))return T("Vérifie les types et la gestion d’une entrée vide, puis isole le calcul avec un petit exemple.","Check types and empty-input handling, then isolate the calculation with a small example.");
      return T("Relis le message du moteur. Réduis le programme au plus petit exemple reproduisant le problème.","Read the interpreter message. Reduce the program to the smallest reproducible example.");
    }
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
              diagnose(r.status,r.text??""),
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
          const success = passed === activeFixtures.length;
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
              activeFixtures.length +
              " " +
              T("tests réussis", "tests passed"),
            verdicts.join("\n"),
            success ? T("Les quatre jeux publics passent. Essaie maintenant une autre entrée ou explique ton algorithme.","All four public fixtures pass. Now try another input or explain your algorithm.") : T("Repère le premier cas en échec. Pour le reproduire, inspecte son entrée dans les données de test, puis vérifie les bornes et le format de sortie. Les indices sont disponibles ci-dessous.","Find the first failing case. Inspect its input in the test data, then check boundary values and the output format. Hints are available below."),
          );
        };
        timer = setTimeout(() => fail("unavailable"), 15000);
        run.textContent = T("Arrêter", "Stop");
        run.classList.add("running");
        if (check) check.disabled = true;
        editor.readOnly = true;
        $("#indentCode").disabled = true;
        reset.disabled = true;
        const programs = (test ? activeFixtures : [task ? activeFixtures[0] : null]).map(
          (rows) => pack(lang, editor.value, rows, task),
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
