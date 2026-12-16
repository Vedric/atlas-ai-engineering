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
    code: 'from collections import Counter\n\nrankings = [["A-09", "A-17"], ["A-17", "A-25"]]\nscores = Counter()\nfor ranking in rankings:\n    for rank, doc in enumerate(ranking, start=1):\n        scores[doc] += 1 / (60 + rank)\ndoc, score = scores.most_common(1)[0]\nprint(doc, round(score, 5))',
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
];
function practicePanel(i) {
  const ex = examples[i];
  return `<section class="panel workshop" tabindex="-1" id="workshop">
    <div class="over">${tr("Atelier de code", "Coding workshop")} · Python 3.10+</div>
    <h2>${tr(...ex.title)}</h2><p>${tr(...ex.goal)}</p>
    <div class="codebox"><div><span>atlas_${i + 1}.py</span><button id="copyCode">${tr("Copier le code", "Copy code")}</button></div><pre tabindex="0"><code>${e(ex.code)}</code></pre></div>
    <p class="notice">${tr("Enregistre le code dans un fichier puis exécute", "Save the code to a file, then run")} <code>python3 atlas_${i + 1}.py</code></p>
    <button class="link gap" id="showOut" aria-expanded="false" aria-controls="sampleOut">${I("result", 18)}${tr("Résultat attendu", "Expected output")}</button>
    <pre id="sampleOut" hidden>${e(ex.out)}</pre>
    <h3 class="gap">${tr("À toi de modifier le code", "Your turn")}</h3>
    <p>${tr(...ex.task)}</p>
    <button class="btn soft gap" id="copyTask">${tr("Copier l’exercice pour Claude ou Codex", "Copy exercise for Claude or Codex")}</button>
    <p class="footnote"><em>* ${tr("Le bouton copie une consigne et cet exemple fictif. Colle-les dans ton outil si tu le souhaites. Atlas n’envoie rien au fournisseur. Vérifie le code proposé avant de l’exécuter.", "The button copies a prompt and this fictional example. Paste them into your chosen tool if you want to. Atlas sends no data to the provider. Review any suggested code before running it.")}</em></p>
  </section>`;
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
  $("#toCode").onclick = () => {
    $("#workshop").focus();
    $("#workshop").scrollIntoView({ block: "start" });
  };
  $("#copyCode").onclick = () => copy(examples[i].code);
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
