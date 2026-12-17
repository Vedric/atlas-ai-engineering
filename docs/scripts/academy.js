// Bilingual field lessons. Routes are permanent credit keys, independent of the selected path.
const Academy = (() => {
  const T = tr,
    M = AtlasMetrics;
  const fmt = (n, d = 2) =>
    n.toLocaleString(EN ? "en-US" : "fr-FR", { maximumFractionDigits: d });
  const percent = (x, n) => (100 * x) / n;
  const sources = [
    "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml",
    "https://developers.google.com/machine-learning/intro-to-ml/supervised",
    "https://scikit-learn.org/stable/common_pitfalls.html",
    "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
    "https://developers.google.com/machine-learning/crash-course/llm/transformers",
    "https://json-schema.org/understanding-json-schema/reference/object",
    "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview",
    "https://docs.python.org/3/tutorial/controlflow.html",
    "https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/",
    "https://huggingface.co/learn/audio-course/en/chapter5/evaluation",
    "https://huggingface.co/docs/transformers/en/kv_cache",
    "https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/programming-model.html",
    "https://sre.google/workbook/canarying-releases/",
    "https://sre.google/workbook/implementing-slos/",
    "https://opentelemetry.io/docs/concepts/signals/traces/",
    "https://docs.nvidia.com/deeplearning/performance/dl-performance-gpu-background/index.html",
    "https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/batcher.html",
    "https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/",
    "https://www.rfc-editor.org/rfc/rfc9110.html#name-server-error-5xx",
  ];
  const b = T("Débutant", "Beginner"),
    x = T("Expert", "Expert");
  const stages = [
    [
      T("Observer", "Observe"),
      T("Expérimenter", "Experiment"),
      T("Construire", "Build"),
    ],
    [
      T("Capacité", "Capacity"),
      T("Diagnostic", "Diagnosis"),
      T("Déploiement", "Rollout"),
    ],
  ];
  // A control gives the range, increment and initial value. Each bar shares a unit within its chart.
  const beginner = [
    {
      art: 3,
      ref: 0,
      to: "module/3",
      title: T("Règle ou modèle ?", "Rule or model?"),
      brief: T(
        "Trier les messages d’une boutique sans écrire de code.",
        "Sort a shop’s inbox without writing code.",
      ),
      concept: T(
        "Une règle applique une condition écrite par quelqu’un. Un modèle appris utilise des relations trouvées dans des exemples. Classer, c’est choisir une catégorie, ici « à traiter vite » ou « normal ».",
        "A rule applies a condition someone wrote. A trained model uses patterns found in examples. Classification means choosing a category, here “urgent” or “normal”.",
      ),
      story: T(
        "Une boutique donne la priorité aux messages contenant « urgent ». Sur dix messages, trois clients sont vraiment bloqués. Essaie de retrouver les trois sans remplir la file de fausses alertes.",
        "A shop prioritizes messages containing “urgent”. Three of ten customers really are stuck. Try to catch all three without filling the queue with false alarms.",
      ),
      inputs: [
        [
          T("Urgences avec ce mot", "Urgent messages using the word"),
          0,
          3,
          1,
          2,
        ],
        [
          T("Autres messages avec ce mot", "Routine messages using it"),
          0,
          7,
          1,
          2,
        ],
      ],
      labels: T(
        ["Bien orientés", "Urgences oubliées", "Fausses alertes"],
        ["Correctly routed", "Missed emergencies", "False alarms"],
      ),
      calc: (a, f) => [a + 7 - f, 3 - a, f],
      explain: (a, f) =>
        T(
          `${a + f} messages sont prioritaires. « Pas urgent » déclenche aussi la règle. « Ma caisse est en panne » lui échappe.`,
          `${a + f} messages get priority. “Not urgent” still triggers the rule. “My checkout is down” slips through.`,
        ),
      limit: T(
        "Avant d’entraîner un modèle, mesure cette règle simple sur de nouveaux messages. Elle sert de point de comparaison, la baseline.",
        "Measure the simple rule on fresh messages before training a model. This gives you a baseline for comparison.",
      ),
      quiz: T(
        [
          "Un client bloqué écrit « Impossible de payer ». Que fait la règle seule ?",
          "Elle le traite en priorité.",
          "Elle le laisse dans la file normale.",
          "Elle apprend le mot « payer ».",
        ],
        [
          "A customer writes “I can’t pay”. What does the rule alone do?",
          "Prioritize it.",
          "Leave it in the regular queue.",
          "Learn the word “pay”.",
        ],
      ),
      right: 1,
      why: T(
        "La condition cherche une chaîne de caractères. Elle ne comprend ni le contexte, ni la gravité de la panne.",
        "The condition looks for a particular string. It cannot infer context or how serious the failure is.",
      ),
    },
    {
      art: 1,
      ref: 1,
      to: "module/3",
      title: T("Lire un jeu de données", "Read a dataset"),
      brief: T(
        "Distinguer ce que l’on sait de ce que l’on veut prévoir.",
        "Separate what you know from what you want to predict.",
      ),
      concept: T(
        "Un dataset est une collection d’exemples. Une ligne représente ici une livraison. Une feature est une information disponible au départ, comme la distance. Le label est la réponse observée ensuite, par exemple « en retard ».",
        "A dataset is a collection of examples. Each row here is one delivery. A feature is information available at dispatch, such as distance. The label is the outcome observed later, such as “late”.",
      ),
      story: T(
        "Sur vingt colis, certains n’ont pas encore de résultat confirmé. Parmi les autres, des lignes sont en double. Combien d’exemples distincts peux-tu utiliser pour apprendre avec des réponses connues ?",
        "Out of twenty parcels, some have no confirmed outcome yet. Others have duplicate entries. How many unique examples can you use to learn from known answers?",
      ),
      inputs: [
        [T("Résultats inconnus", "Unknown outcomes"), 0, 10, 1, 4],
        [
          T("Copies en trop parmi les autres", "Extra copies among the rest"),
          0,
          8,
          1,
          2,
        ],
      ],
      labels: T(
        ["Exemples distincts annotés", "En attente", "Copies à écarter"],
        ["Unique labeled examples", "Pending", "Extra copies"],
      ),
      calc: (u, d) => [20 - u - d, u, d],
      explain: (u, d) =>
        T(
          `20 − ${u} − ${d} = ${20 - u - d}. Vérifie que le numéro et l’événement sont identiques avant de retirer une copie.`,
          `20 − ${u} − ${d} = ${20 - u - d}. Verify both the parcel ID and event before discarding a duplicate.`,
        ),
      limit: T(
        "Un résultat inconnu ne signifie pas « livré à temps ». Si les retards sont plus lents à confirmer, les exclure peut aussi biaiser le lot.",
        "An unknown outcome does not mean “on time”. If delays take longer to confirm, excluding them can bias your data.",
      ),
      quiz: T(
        [
          "Quelle information peut servir au départ ?",
          "L’heure réelle d’arrivée",
          "La durée réelle du trajet",
          "La distance prévue",
        ],
        [
          "What can you use at dispatch?",
          "Actual arrival time",
          "Actual trip duration",
          "Planned distance",
        ],
      ),
      right: 2,
      why: T(
        "La distance prévue est déjà connue. Les deux autres colonnes dévoilent une partie de l’avenir.",
        "Planned distance is already known. The other fields reveal information from the future.",
      ),
    },
    {
      art: 0,
      ref: 2,
      to: "project/0",
      title: T("Apprendre sans tricher", "Learn without peeking"),
      brief: T(
        "Déceler une fuite de données dans un test trop facile.",
        "Spot data leakage in a suspiciously easy test.",
      ),
      concept: T(
        "L’entraînement ajuste le modèle. La validation aide à choisir une version. Le test final mesure cette version sur des cas gardés à part. Une fuite de données introduit dans l’apprentissage une information qui devrait rester inconnue.",
        "Training fits the model. Validation helps select a version. The final test measures that version on held-out examples. Data leakage lets training use information that should have stayed hidden.",
      ),
      story: T(
        "Une équipe teste la reconnaissance de vingt factures. Le modèle mémorise toutes les copies exactes déjà vues et réussit une facture nouvelle sur deux. Augmente le nombre de copies et observe le score annoncé.",
        "A team tests recognition on twenty invoices. The model remembers every exact duplicate and gets half the unseen invoices right. Increase the duplicates and watch the reported score.",
      ),
      inputs: [
        [
          T("Copies du lot d’entraînement", "Copies from training"),
          0,
          18,
          2,
          10,
        ],
      ],
      labels: T(
        ["Score publié", "Score sur les nouveautés"],
        ["Reported score", "Score on unseen items"],
      ),
      unit: "%",
      scale: 100,
      calc: (d) => [percent(d + (20 - d) / 2, 20), 50],
      explain: (d) =>
        T(
          `${d} copies réussies + ${(20 - d) / 2} nouvelles réussites sur 20. Sur les ${20 - d} nouvelles factures, la performance reste identique.`,
          `${d} correct copies + ${(20 - d) / 2} correct unseen invoices out of 20. Performance on the ${20 - d} unseen invoices stays flat.`,
        ),
      limit: T(
        "Sépare les documents par origine avant toute transformation apprise. Pour prédire le futur, réserve une période ultérieure et respecte les dates de disponibilité.",
        "Split by document origin before fitting transformations. For forecasts, hold out a later period and respect when each field becomes available.",
      ),
      quiz: T(
        [
          "Deux photos de la même facture. Où les placer ?",
          "Dans le même lot",
          "Une dans chaque lot",
          "Dans le test après chaque réglage",
        ],
        [
          "Two photos show one invoice. Where do they belong?",
          "In the same split",
          "One in each split",
          "In the test after each tuning step",
        ],
      ),
      right: 0,
      why: T(
        "Regrouper les variantes évite qu’un document presque identique se retrouve des deux côtés. Réserve le test final à la version retenue.",
        "Grouping variants prevents near duplicates from crossing the split. Save the final test for the selected version.",
      ),
    },
    {
      art: 1,
      ref: 3,
      to: "schemas/3",
      title: T("Comprendre une erreur", "Understand a mistake"),
      brief: T(
        "Décider entre moins de fausses alertes et moins d’oublis.",
        "Weigh fewer false alarms against fewer missed cases.",
      ),
      concept: T(
        "La precision répond à « Parmi mes alertes, combien sont justes ? ». Le recall répond à « Parmi les vraies urgences, combien ai-je trouvées ? ». L’accuracy compte toutes les décisions correctes, y compris les dossiers ordinaires.",
        "Precision asks “How many of my alerts were right?” Recall asks “How many real emergencies did I find?” Accuracy counts all correct decisions, including routine cases.",
      ),
      story: T(
        "Sur vingt dossiers, cinq sont urgents. On lance une alerte si le score atteint le seuil. Change ce seuil, puis augmente le coût d’une urgence manquée. Pour chaque décision, une fausse alerte coûte 4 €.",
        "Five out of twenty cases are urgent. Trigger an alert at or above the threshold. Change that threshold, then raise the cost of a miss. Each false alarm costs €4.",
      ),
      inputs: [
        [T("Seuil sur 100", "Threshold out of 100"), 20, 90, 5, 50],
        [T("Coût d’un oubli (€)", "Cost per miss (€)"), 5, 50, 5, 15],
      ],
      labels: ["Precision", "Recall", "Accuracy"],
      unit: "%",
      scale: 100,
      calc: (t) => {
        const [a, f, m, n] = M.classify(t);
        return [percent(a, a + f), percent(a, a + m), percent(a + n, 20)];
      },
      explain: (t, c) => {
        const [a, f, m] = M.classify(t);
        return T(
          `${a} urgences détectées. Coût = ${f} fausses alertes × 4 € + ${m} oublis × ${c} € = ${4 * f + m * c} €.`,
          `${a} emergencies detected. Cost = ${f} false alarms × €4 + ${m} misses × €${c} = €${4 * f + m * c}.`,
        );
      },
      limit: T(
        "Les coûts sont fictifs. Décide du seuil sur un lot de validation, puis mesure le résultat sur un test indépendant.",
        "Costs are fictional. Select the threshold on validation data, then measure results on an independent test.",
      ),
      quiz: T(
        [
          "Quelle mesure suit la proportion d’urgences retrouvées ?",
          "Accuracy",
          "Recall",
          "Precision",
        ],
        [
          "Which metric tracks the share of real emergencies found?",
          "Accuracy",
          "Recall",
          "Precision",
        ],
      ),
      right: 1,
      why: T(
        "À 50, quatre urgences sur cinq sont repérées. Le recall est de 80 %. Seules quatre alertes sur dix sont justifiées, soit 40 % de precision.",
        "At 50, four out of five emergencies are caught. Recall is 80%. Only four of ten alerts are justified, so precision is 40%.",
      ),
    },
    {
      art: 4,
      ref: 4,
      to: "schemas/4",
      title: T("Comment le texte se construit", "How text takes shape"),
      brief: T(
        "Faire varier le contexte disponible pour écrire une réponse.",
        "Explore how much context is left for an answer.",
      ),
      concept: T(
        "Un LLM est un grand modèle de langage. Pour générer du texte, il attribue des probabilités aux prochains tokens et en choisit un selon une stratégie de génération. Un token peut être un mot, une partie de mot ou un signe.",
        "An LLM is a large language model. To generate text it assigns probabilities to possible next tokens and picks one using a decoding strategy. A token can be a word, part of a word or punctuation.",
      ),
      story: T(
        "Ton assistant doit relire un échange et une pièce jointe. Dans cet exemple, sa fenêtre de contexte contient 1 024 tokens au total. Réserve 128 tokens aux instructions et essaie de garder 256 tokens pour la réponse.",
        "Your assistant needs to read a conversation and an attachment. This example has a shared 1,024-token context window. Reserve 128 tokens for instructions and try to leave 256 for the answer.",
      ),
      inputs: [
        [T("Conversation (tokens)", "Chat (tokens)"), 0, 896, 32, 320],
        [T("Document (tokens)", "Document (tokens)"), 0, 896, 32, 384],
      ],
      labels: T(
        [
          "Entrée demandée",
          "Place disponible pour la réponse",
          "Dépassement de l’entrée",
        ],
        ["Requested input", "Space left for output", "Input overflow"],
      ),
      calc: (a, d) => [
        128 + a + d,
        Math.max(0, 896 - a - d),
        Math.max(0, a + d - 896),
      ],
      explain: (a, d) =>
        a + d > 640
          ? T(
              `Retire au moins ${a + d - 640} tokens pour réserver 256 tokens de sortie. Garde la question et les passages qui y répondent.`,
              `Remove at least ${a + d - 640} tokens to reserve 256 for output. Keep the question and relevant passages.`,
            )
          : T(
              "La place suffit pour le budget demandé. Une réponse plausible peut toujours être fausse.",
              "The requested budget fits. A plausible answer can still be false.",
            ),
      limit: T(
        "Les limites d’entrée et de sortie dépendent du modèle. Compte avec le tokenizer correspondant, en incluant les messages système et les outils.",
        "Input and output limits depend on the model. Use its own tokenizer and include system messages and tools.",
      ),
      quiz: T(
        [
          "Un document fait 500 mots. Combien de tokens contient-il ?",
          "Toujours 500",
          "Toujours 1 000",
          "Il faut le découper avec le tokenizer du modèle.",
        ],
        [
          "How many tokens are in a 500-word document?",
          "Always 500",
          "Always 1,000",
          "Run the model’s tokenizer to find out.",
        ],
      ),
      right: 2,
      why: T(
        "Le découpage dépend du vocabulaire du modèle, de la langue, des espaces et des signes.",
        "Token boundaries depend on the model vocabulary, language, whitespace and punctuation.",
      ),
    },
    {
      art: 2,
      ref: 5,
      to: "module/1",
      title: T("Donner une consigne précise", "Write a precise instruction"),
      brief: T(
        "Passer d’une phrase à une donnée vérifiable.",
        "Turn a sentence into a verifiable field.",
      ),
      concept: T(
        "Le prompt est la consigne adressée au modèle. JSON est un format de données. Un schéma précise par exemple quels champs sont obligatoires et quel type de valeur chacun accepte.",
        "A prompt is an instruction to a model. JSON is a data format. A schema can specify required fields and the type of value each accepts.",
      ),
      story: T(
        "Le reçu dit « Total payé 42 € ». Demande le montant payé en centimes, ou null s’il manque. L’équipe vérifie le format de dix réponses, puis compare les valeurs au reçu.",
        "The receipt says “Paid €42”. Request the amount paid in cents, or null if missing. The team checks the format of ten answers and then compares the values with the receipt.",
      ),
      code: '{"amount_cents": 4200, "currency": "EUR"}',
      inputs: [
        [T("Formats invalides", "Invalid formats"), 0, 5, 1, 1],
        [
          T(
            "Valeurs fausses malgré un format valide",
            "Wrong values in valid records",
          ),
          0,
          5,
          1,
          3,
        ],
      ],
      labels: T(
        ["Format correct", "Montant vérifié et format correct", "À revoir"],
        ["Correct format", "Verified amount and format", "Review needed"],
      ),
      scale: 10,
      calc: (f, w) => [10 - f, 10 - f - w, f + w],
      explain: (f, w) =>
        T(
          `${10 - f} réponses passent le contrôle de structure. Après comparaison avec le reçu, il en reste ${10 - f - w}.`,
          `${10 - f} answers pass structural validation. After checking against the receipt, ${10 - f - w} remain.`,
        ),
      limit: T(
        "Vérifie aussi la devise et la différence entre total, acompte et solde. Une réponse absente demande un traitement explicite.",
        "Check currency and distinguish the total, deposit and balance. Handle missing answers explicitly.",
      ),
      quiz: T(
        [
          "Le reçu ne mentionne aucun montant. Que demande la consigne ?",
          "null",
          "0",
          "Le dernier montant connu",
        ],
        [
          "The receipt has no amount. What does the instruction require?",
          "null",
          "0",
          "The last known amount",
        ],
      ),
      right: 0,
      why: T(
        "Zéro est une valeur connue. null signale ici qu’il manque une information et permet de demander une vérification.",
        "Zero is a known value. Here null represents a missing value and lets the application request a review.",
      ),
    },
    {
      art: 7,
      ref: 6,
      to: "schemas/0",
      title: T("Trouver une preuve", "Find evidence"),
      brief: T(
        "Vérifier la source et les droits avant de répondre.",
        "Check evidence and access before answering.",
      ),
      concept: T(
        "Le RAG consiste à rechercher des passages avant de rédiger une réponse avec leur aide. Une citation permet de remonter au passage d’origine. Encore faut-il pouvoir le consulter et y trouver le fait annoncé.",
        "RAG retrieves passages and gives them to a model to help write an answer. A citation leads back to a source. The reader needs permission to see it, and the source needs to support the claim.",
      ),
      story: T(
        "Un client demande si les retours sont gratuits. La fiche publique dit « retours sous 30 jours ». Une annexe signée précise le prix. Simule l’accès à cette annexe, puis sa validité pour ce contrat.",
        "A customer asks if returns are free. The public page says “returns within 30 days”. A signed addendum states the fee. Change access to that addendum and whether it applies to this contract.",
      ),
      inputs: [
        [T("Lecture autorisée", "Read access"), 0, 1, 1, 0],
        [T("Annexe applicable", "Applicable addendum"), 0, 1, 1, 1],
      ],
      labels: T(
        ["Document autorisé", "Preuve utilisable sur le prix"],
        ["Authorized document", "Usable evidence about price"],
      ),
      binary: true,
      scale: 1,
      calc: (a, v) => [a, a * v],
      explain: (a, v) =>
        a && v
          ? T(
              "Le passage est accessible et applicable. Lis le prix exact et cite la clause concernée.",
              "The passage is authorized and applicable. Read the actual fee and cite the relevant clause.",
            )
          : T(
              "Le délai est connu. Les frais restent à confirmer. Propose un contact habilité sans dévoiler d’information privée.",
              "The return window is known. The fee still needs confirmation. Offer an authorized contact without revealing private information.",
            ),
      limit: T(
        "Le serveur doit faire respecter les droits avant de transmettre les extraits au modèle. Ne colle aucun document confidentiel dans une démo.",
        "The server must enforce permissions before exposing passages to a model. Never paste confidential documents into a demo.",
      ),
      quiz: T(
        [
          "La fiche publique suffit-elle pour annoncer la gratuité ?",
          "Oui, pendant trente jours",
          "Non, elle précise seulement le délai.",
          "Oui, si le modèle est sûr de lui.",
        ],
        [
          "Can the public page establish free returns?",
          "Yes, for thirty days.",
          "No, it only states the time limit.",
          "Yes, if the model is confident.",
        ],
      ),
      right: 1,
      why: T(
        "La durée et le prix sont deux informations distinctes. Mieux vaut signaler la limite de la source que compléter le contrat par supposition.",
        "Time and price are separate claims. State the source’s limits instead of guessing contract terms.",
      ),
    },
    {
      art: 8,
      ref: 7,
      to: "studio/python-0",
      title: T("Écrire une première condition", "Write your first condition"),
      brief: T(
        "Lire un résultat de service et décider quand intervenir.",
        "Read a service result and decide when to intervene.",
      ),
      concept: T(
        "Une API permet à deux programmes d’échanger des données. Dans une réponse HTTP, le code de statut indique le résultat de la demande. Une condition Python choisit quelle ligne exécuter selon qu’un test est vrai ou faux.",
        "An API lets two programs exchange data. An HTTP response status code describes the outcome of the request. A Python condition chooses which line runs depending on whether a test is true or false.",
      ),
      story: T(
        "Un tableau de bord compte les erreurs de serveur, de 500 à 599 inclus. Fais varier le statut de la réponse. Essaie les valeurs 499 et 500, puis vérifie la limite haute.",
        "A dashboard counts server errors from 500 through 599 inclusive. Vary the status. Try 499 and 500, then check the upper bound.",
      ),
      inputs: [
        [T("Code de statut à tester", "Status code to test"), 400, 599, 1, 503],
      ],
      labels: T(
        ["Erreur serveur", "Autre réponse"],
        ["Server error", "Other response"],
      ),
      scale: 1,
      code: (s) =>
        `status = ${s}\nif 500 <= status < 600:\n    print("5xx")\nelse:\n    print("other")`,
      calc: (s) => [Number(s >= 500), Number(s < 500)],
      explain: (s) =>
        T(
          `Sortie du code pour ${s} → ${s >= 500 ? "5xx" : "other"}. Les espaces en début de ligne marquent le bloc à exécuter.`,
          `Output for ${s} → ${s >= 500 ? "5xx" : "other"}. Indentation identifies the block to execute.`,
        ),
      limit: T(
        "Ici tu lis une simulation du code. Dans le studio, écris et exécute la fonction de comptage. Le statut 429 appartient à la famille 4xx même quand une nouvelle tentative est envisagée.",
        "This is a simulation. In the studio you can write and run the counting function. HTTP 429 belongs to the 4xx family even when a retry is considered.",
      ),
      quiz: T(
        ["Que doit afficher le code avec 500 ?", "other", "500", "5xx"],
        ["What should the code print for 500?", "other", "500", "5xx"],
      ),
      right: 2,
      why: T(
        "La comparaison 500 <= status inclut la borne 500. L’autre comparaison exclut 600.",
        "The comparison 500 <= status includes 500. The other comparison excludes 600.",
      ),
    },
    {
      art: 6,
      ref: 11,
      to: "expert/1",
      title: T("CPU, GPU et CUDA", "CPU, GPU and CUDA"),
      brief: T(
        "Répartir des pixels entre des threads sans perdre le dernier.",
        "Assign pixels to threads without missing the last one.",
      ),
      concept: T(
        "Un CPU exécute les instructions générales du programme. Un GPU peut effectuer de nombreux calculs en parallèle. Avec CUDA, on lance sur un GPU NVIDIA une fonction appelée kernel. Chaque thread en exécute une instance. Les threads sont regroupés en blocs.",
        "A CPU runs general program instructions. A GPU can run many computations in parallel. With CUDA, you launch a function called a kernel on an NVIDIA GPU. Each thread runs an instance. Threads are grouped into blocks.",
      ),
      story: T(
        "Pour éclaircir une image, attribue un pixel à chaque thread. Un bloc entamé est lancé en entier. Modifie le nombre de pixels et la taille du bloc. Que faire des threads sans pixel ?",
        "To brighten an image, assign one pixel per thread. The last block launches in full. Change the pixel count and block size. What should threads with no pixel do?",
      ),
      inputs: [
        [T("Pixels", "Pixels"), 1, 1024, 1, 513],
        [T("Threads par bloc", "Threads per block"), 32, 256, 32, 128],
      ],
      labels: T(
        ["Threads lancés", "Pixels à traiter", "Threads sans pixel"],
        ["Threads launched", "Pixels to process", "Threads without a pixel"],
      ),
      calc: (n, k) => [Math.ceil(n / k) * k, n, Math.ceil(n / k) * k - n],
      code: (n, k) =>
        `// CUDA C++  ·  ${Math.ceil(n / k)} × ${k}\nint i = blockIdx.x * blockDim.x + threadIdx.x;\nif (i < ${n}) pixels[i] *= 1.1f;`,
      explain: (n, k) =>
        T(
          `${Math.ceil(n / k)} blocs de ${k} threads. La condition i < ${n} protège la fin du tableau. Les indices commencent à zéro.`,
          `${Math.ceil(n / k)} blocks of ${k} threads. The guard i < ${n} protects the end of the array. Indices start at zero.`,
        ),
      limit: T(
        "Extrait de kernel pour des pixels en virgule flottante, sans saturation. Le nombre de threads lancés ne donne ni le nombre exécuté simultanément ni le gain de vitesse. Les transferts de données ont aussi un coût.",
        "Illustrative kernel fragment for floating-point pixels without clipping. Launch size tells you neither instantaneous parallelism nor speedup. Data transfers also cost time.",
      ),
      quiz: T(
        [
          "513 pixels et 128 threads par bloc. Combien de blocs faut-il ?",
          "5",
          "4",
          "128",
        ],
        [
          "513 pixels and 128 threads per block. How many blocks do you need?",
          "5",
          "4",
          "128",
        ],
      ),
      right: 0,
      why: T(
        "Quatre blocs couvrent 512 pixels. Un cinquième traite le dernier pixel et 127 threads ne font aucune écriture.",
        "Four blocks cover 512 pixels. A fifth processes the last pixel and 127 threads skip the write.",
      ),
    },
  ];
  const expert = [
    {
      art: 8,
      ref: 8,
      to: "systems/2",
      title: T(
        "Charge offerte et file d’attente",
        "Offered load and queue growth",
      ),
      brief: T(
        "Expliquer pourquoi le test reste vert pendant que le service sature.",
        "Explain how a passing test can hide saturation.",
      ),
      concept: T(
        "Un test ouvert programme les arrivées indépendamment de la durée des réponses. Dans un test fermé à population fixe, chaque utilisateur attend la fin de son itération. Si les réponses ralentissent, le test fermé peut envoyer moins de travail.",
        "An open test schedules arrivals independently of response time. In a closed test with fixed concurrency, users wait for their iteration to finish. Slower responses can reduce the workload a closed test sends.",
      ),
      story: T(
        "Une file vide alimente un service pendant 60 s. Modèle fluide avec débits constants, sans abandon ni rejet. Cherche le point où les demandes arrivent plus vite que le service ne les traite.",
        "Start with an empty queue for 60 s. Use a fluid model with constant rates, no timeouts or rejections. Find where incoming work outpaces service.",
      ),
      inputs: [
        [T("Arrivées par seconde", "Arrivals per second"), 10, 200, 5, 120],
        [T("Capacité par seconde", "Capacity per second"), 10, 200, 5, 100],
      ],
      labels: T(
        ["Requêtes offertes", "Traitées en 60 s", "En attente à la fin"],
        ["Offered requests", "Completed in 60 s", "Backlog at the end"],
      ),
      calc: (a, c) => [60 * a, 60 * Math.min(a, c), 60 * Math.max(a - c, 0)],
      explain: (a, c) =>
        T(
          `File finale = 60 × max(0, ${a} − ${c}). Si les arrivées cessent, il faut ${fmt((60 * Math.max(a - c, 0)) / c)} s pour la vider à pleine capacité.`,
          `Final backlog = 60 × max(0, ${a} − ${c}). Draining at full capacity after arrivals stop takes ${fmt((60 * Math.max(a - c, 0)) / c)} s.`,
        ),
      limit: T(
        "En charge réelle, vérifie le débit effectivement injecté, les itérations perdues, les refus et les percentiles de latence par longueur de requête. À capacité égale au débit moyen, la variabilité peut suffire à créer une file.",
        "Measure achieved arrival rate, dropped iterations, rejections and latency percentiles by input length. When average rates match, variability alone can still create a queue.",
      ),
      quiz: T(
        [
          "Le générateur manque d’utilisateurs virtuels et abandonne des itérations. Que conclus-tu ?",
          "La cible a tenu la charge prévue.",
          "Le test n’a pas appliqué toute la charge prévue.",
          "Le GPU est forcément saturé.",
        ],
        [
          "The generator runs out of virtual users and drops iterations. What follows?",
          "The target handled the planned load.",
          "The test did not deliver the full planned load.",
          "The GPU must be saturated.",
        ],
      ),
      right: 1,
      why: T(
        "Compare démarrages réels et prévus. Vérifie les ressources du générateur et les durées d’itération avant d’attribuer la limite au service.",
        "Compare scheduled and actual starts. Check generator resources and iteration durations before attributing the bottleneck to the service.",
      ),
    },
    {
      art: 6,
      ref: 10,
      extra: 17,
      to: "schemas/6",
      title: T("GPU et mémoire du KV cache", "GPU memory and the KV cache"),
      brief: T(
        "Calculer la concurrence théorique et repérer le premier dépassement.",
        "Size theoretical concurrency and find the first overflow.",
      ),
      concept: T(
        "Pour un décodeur Transformer, le KV cache conserve les clés et valeurs des tokens précédents. Avec la grouped-query attention, plusieurs têtes de requête partagent des têtes KV. On compte les têtes KV réellement stockées.",
        "For a Transformer decoder, the KV cache holds previous tokens’ keys and values. With grouped-query attention several query heads share KV heads. Count the KV heads actually stored.",
      ),
      story: T(
        "Un GPU de 24 Gio héberge 8 milliards de paramètres à 16 bits. Réserve hypothétique de 3 Gio, 32 couches, 8 têtes KV par couche, dimension 128, 2 octets par élément. À 4 096 tokens par séquence, passe de 12 à 13 séquences.",
        "One 24 GiB GPU hosts 8 billion 16-bit parameters. Assume 3 GiB overhead, 32 layers, 8 KV heads per layer, head size 128 and 2 bytes per element. At 4,096 tokens per sequence move from 12 to 13 sequences.",
      ),
      inputs: [
        [
          T("Tokens par séquence", "Tokens per sequence"),
          512,
          16384,
          512,
          4096,
        ],
        [T("Séquences simultanées", "Concurrent sequences"), 1, 32, 1, 12],
      ],
      labels: T(
        ["Poids + réserve", "KV cache", "Total", "Capacité"],
        ["Weights + overhead", "KV cache", "Total", "Capacity"],
      ),
      unit: T("Gio", "GiB"),
      calc: (t, c) => {
        const m = M.memory(8, 16, t, c, 3);
        return [m.weights + 3, m.kv, m.total, 24];
      },
      code: "KV bytes = 2 × 32 × 8 × 128 × tokens × 2 × batch",
      explain: (t, c) => {
        const m = M.memory(8, 16, t, c, 3),
          max = Math.floor((24 - m.weights - 3) / (m.kv / c));
        return T(
          `128 Kio par token. Plafond théorique de ${max} séquences. ${m.total > 24 ? "Dépassement" : "Marge"} de ${fmt(Math.abs(24 - m.total))} Gio.`,
          `128 KiB per token. Theoretical limit of ${max} sequences. ${fmt(Math.abs(24 - m.total))} GiB ${m.total > 24 ? "over budget" : "left"}.`,
        );
      },
      limit: T(
        "Séquences de même longueur, cache dense non partagé, aucune répartition entre GPU. Mesure les allocations réelles, les blocs inutilisés, les activations du prefill et le pic pendant la génération avant de fixer une limite.",
        "Equal lengths, dense unshared cache, no sharding. Measure allocations, unused blocks, prefill activations and peak usage during decoding before setting an admission limit.",
      ),
      quiz: T(
        [
          "À 8 192 tokens, combien de séquences tiennent selon ces hypothèses ?",
          "12",
          "7",
          "6",
        ],
        [
          "At 8,192 tokens, how many sequences fit under these assumptions?",
          "12",
          "7",
          "6",
        ],
      ),
      right: 2,
      why: T(
        "Une séquence coûte alors 1 Gio. Après les poids et la réserve, il reste environ 6,10 Gio. Il faut prendre la partie entière.",
        "Each sequence now costs 1 GiB. About 6.10 GiB remains after weights and overhead. Round down to a whole sequence.",
      ),
    },
    {
      art: 4,
      ref: 15,
      to: "module/6",
      title: T("GPU, calcul ou bande passante ?", "GPU compute or bandwidth?"),
      brief: T(
        "Lire un modèle Roofline avant de choisir une optimisation.",
        "Use a Roofline model before choosing an optimization.",
      ),
      concept: T(
        "L’intensité arithmétique I est le nombre d’opérations en virgule flottante par octet transféré au niveau de mémoire étudié. Roofline borne le débit par le minimum entre le pic de calcul et le produit bande passante × I.",
        "Arithmetic intensity I counts floating-point operations per byte transferred at the memory level under study. Roofline bounds throughput by the smaller of peak compute and bandwidth times I.",
      ),
      story: T(
        "Pour une précision donnée, suppose un pic de 120 TFLOP/s et 2 To/s vers la mémoire du GPU. Double l’intensité grâce à la réutilisation des données. Dans quel régime le débit plafonne-t-il ?",
        "For one precision assume 120 TFLOP/s peak compute and 2 TB/s GPU memory bandwidth. Double intensity by reusing data. Where does the throughput bound flatten?",
      ),
      inputs: [
        [T("Intensité (FLOP/octet)", "Intensity (FLOP/byte)"), 5, 160, 5, 30],
        [T("Bande passante (To/s)", "Bandwidth (TB/s)"), 1, 4, 0.5, 2],
      ],
      labels: T(
        ["Plafond du calcul", "Plafond mémoire", "Borne Roofline"],
        ["Compute ceiling", "Memory ceiling", "Roofline bound"],
      ),
      unit: "TFLOP/s",
      calc: (i, b) => [120, i * b, Math.min(120, i * b)],
      code: "P ≤ min(Ppeak, I × BW)",
      explain: (i, b) =>
        T(
          `Point de bascule à ${fmt(120 / b)} FLOP/octet. ${i * b < 120 ? "La mémoire impose la borne la plus basse." : i * b === 120 ? "Les deux plafonds coïncident." : "Le calcul impose la borne la plus basse."}`,
          `Ridge point at ${fmt(120 / b)} FLOP/byte. ${i * b < 120 ? "Memory sets the lower of the two ceilings." : i * b === 120 ? "The two ceilings coincide." : "Compute sets the lower of the two ceilings."}`,
        ),
      limit: T(
        "Unités décimales. Le pic dépend du format et des instructions. Profilage requis pour distinguer accès non coalescés, faible occupation, dépendances et coût de lancement. Cette borne ne prédit pas une latence de service.",
        "Decimal units. Peak depends on precision and instructions. Profile memory coalescing, occupancy, dependencies and launch overhead. This bound does not predict service latency.",
      ),
      quiz: T(
        [
          "Avec I = 20 et 2 To/s, doubler uniquement le pic de calcul change-t-il la borne ?",
          "Non, elle reste à 40 TFLOP/s.",
          "Oui, elle atteint 80 TFLOP/s.",
          "Oui, elle atteint 240 TFLOP/s.",
        ],
        [
          "At I = 20 and 2 TB/s, what if only peak compute doubles?",
          "The bound stays at 40 TFLOP/s.",
          "It reaches 80 TFLOP/s.",
          "It reaches 240 TFLOP/s.",
        ],
      ),
      right: 0,
      why: T(
        "Le produit 20 × 2 reste 40. C’est le terme limitant. Il faut mesurer les octets réellement transférés pour valider l’hypothèse.",
        "The product 20 × 2 stays at 40. It is the limiting term. Measure actual bytes transferred to check this assumption.",
      ),
    },
    {
      art: 6,
      ref: 16,
      to: "films/memory",
      title: T("GPU et attente du batch", "GPU batch formation delay"),
      brief: T(
        "Gagner en débit sans faire attendre le premier client trop longtemps.",
        "Improve throughput without keeping the first caller waiting too long.",
      ),
      concept: T(
        "Le dynamic batching regroupe des requêtes compatibles pour une même exécution. Cette expérience isole le temps de formation du premier batch. Une limite d’attente réduit les occasions de regrouper les arrivées tardives.",
        "Dynamic batching groups compatible requests into a single execution. This experiment isolates the first batch’s formation delay. A wait limit reduces opportunities to include late arrivals.",
      ),
      story: T(
        "Le premier appel arrive à 0 ms. Les suivants sont espacés régulièrement. Le batch part au huitième appel ou à l’expiration du délai, au premier des deux. Une arrivée à l’échéance est incluse. Durée fictive du calcul = 4 + taille du batch en ms.",
        "The first request arrives at 0 ms, then others arrive at regular intervals. Dispatch at eight requests or the timeout, whichever comes first. Include arrivals exactly at the deadline. Illustrative execution time is 4 ms plus 1 ms per item.",
      ),
      inputs: [
        [
          T("Intervalle entre arrivées (ms)", "Interarrival time (ms)"),
          1,
          10,
          1,
          3,
        ],
        [
          T("Délai maximal de formation (ms)", "Batch wait limit (ms)"),
          0,
          40,
          1,
          12,
        ],
      ],
      labels: T(
        [
          "Attente du premier appel",
          "Calcul du batch",
          "Latence du premier appel",
        ],
        ["First request wait", "Batch compute", "First request latency"],
      ),
      unit: "ms",
      calc: (a, d) => {
        const w = Math.min(a * 7, d),
          c = 5 + Math.floor(w / a);
        return [w, c, w + c];
      },
      explain: (a, d) => {
        const w = Math.min(a * 7, d),
          n = 1 + Math.floor(w / a);
        return T(
          `${n} requête(s) traitée(s) ensemble. Coût de calcul moyen par élément = ${fmt((4 + n) / n)} ms. La première réponse arrive à ${w + 4 + n} ms.`,
          `Batch size ${n}. Average compute cost per item = ${fmt((4 + n) / n)} ms. First response arrives at ${w + 4 + n} ms.`,
        );
      },
      limit: T(
        "Hypothèse d’une instance libre, hors réseau. Ce modèle simplifié ne reproduit ni l’ordonnanceur de Triton ni le continuous batching des LLM. Mesure le p99, les tailles effectives et les refus sur un trafic représentatif.",
        "Assume an idle instance and no network cost. This simplified policy does not reproduce Triton scheduling or continuous LLM batching. Measure p99, actual batch sizes and rejections on representative traffic.",
      ),
      quiz: T(
        [
          "Un appel toutes les 3 ms, délai de 12 ms. Combien d’appels partent ensemble ?",
          "4",
          "5",
          "8",
        ],
        [
          "Requests every 3 ms, wait limit 12 ms. How many ship together?",
          "4",
          "5",
          "8",
        ],
      ),
      right: 1,
      why: T(
        "Les arrivées à 0, 3, 6, 9 et 12 ms comptent. Le premier appel attend 12 ms puis le calcul dure 9 ms.",
        "Count arrivals at 0, 3, 6, 9 and 12 ms. The first call waits 12 ms and execution takes another 9 ms.",
      ),
    },
    {
      art: 8,
      ref: 14,
      to: "schemas/8",
      title: T("Trouver le chemin critique", "Find the critical path"),
      brief: T(
        "Réduire la durée perçue plutôt que la somme des spans.",
        "Reduce elapsed time by finding the blocking span.",
      ),
      concept: T(
        "Un span décrit une opération avec ses instants de début et de fin. Une trace les relie. Le chemin critique détermine quand la réponse peut partir compte tenu des dépendances.",
        "A span describes one operation with start and end times. A trace links spans. The critical path determines when a response can finish given the dependencies.",
      ),
      story: T(
        "La recherche et le catalogue démarrent ensemble. La génération prend 400 ms et attend les deux. Réduis la durée du service le plus rapide, puis du plus lent. Compare le résultat pour l’utilisateur.",
        "Search and catalog start together. Generation takes 400 ms and needs both results. Shorten the faster service first and then the slower one. Compare the user-visible result.",
      ),
      inputs: [
        [T("Recherche (ms)", "Search (ms)"), 50, 800, 25, 200],
        [T("Catalogue (ms)", "Catalog (ms)"), 50, 800, 25, 300],
      ],
      labels: T(
        ["Recherche", "Catalogue", "Génération après attente"],
        ["Search", "Catalog", "Generation after the join"],
      ),
      unit: "ms",
      scale: 1200,
      calc: (a, b) => [a, b, 400],
      offset: (a, b) => [0, 0, Math.max(a, b)],
      code: "T = max(search, catalog) + 400",
      explain: (a, b) =>
        T(
          `Durée écoulée = ${Math.max(a, b) + 400} ms. La somme des trois durées vaut ${a + b + 400} ms et compte deux fois ${Math.min(a, b)} ms de travail parallèle.`,
          `Elapsed time = ${Math.max(a, b) + 400} ms. The sum of durations is ${a + b + 400} ms and double-counts ${Math.min(a, b)} ms of parallel work.`,
        ),
      limit: T(
        "Si les appels sont décalés, compare les dates de fin à partir d’une origine commune. Un arbre de spans ne décrit pas forcément les attentes. Ne somme pas les p95 de services pour obtenir le p95 global.",
        "For staggered calls compare end times from a common origin. A span tree need not represent all dependencies. Summing service p95s does not produce the end-to-end p95.",
      ),
      quiz: T(
        [
          "Recherche 200 ms, catalogue 300 ms. La recherche passe à 100 ms. Quel gain sur la réponse ?",
          "100 ms",
          "200 ms",
          "0 ms",
        ],
        [
          "Search takes 200 ms and catalog takes 300 ms. Search drops to 100 ms. What is the response time saving?",
          "100 ms",
          "200 ms",
          "0 ms",
        ],
      ),
      right: 2,
      why: T(
        "Le catalogue termine toujours à 300 ms. Les deux appels restent nécessaires. La réponse part à 700 ms.",
        "The catalog still finishes at 300 ms and both results are required. The response still completes at 700 ms.",
      ),
    },
    {
      art: 1,
      ref: 9,
      to: "module/1",
      title: T("Évaluer le Speech to Text", "Evaluate speech to text"),
      brief: T(
        "Mesurer les erreurs de transcription et leur gravité métier.",
        "Measure transcription errors and their business impact.",
      ),
      concept: T(
        "Le Word Error Rate (WER) rapporte au nombre N de mots de référence la somme minimale des substitutions S, suppressions D et insertions I pour aligner les deux textes. Une insertion ajoute une erreur sans augmenter N.",
        "Word error rate (WER) divides the minimum number of word substitutions S, deletions D and insertions I needed to align the texts by the reference word count N. Insertions add errors without increasing N.",
      ),
      story: T(
        "Le lot A comporte 100 mots de référence et 5 erreurs. Le lot B contient 10 mots. Fais varier les substitutions et les insertions du lot B après alignement, sans suppression. Compare le WER global à la moyenne des deux taux.",
        "Set A has 100 reference words and 5 errors. Set B has 10 reference words. Change B’s aligned substitutions and insertions with no deletions. Compare corpus WER with the unweighted mean of the two rates.",
      ),
      inputs: [
        [T("Substitutions B", "B substitutions"), 0, 10, 1, 2],
        [T("Insertions B", "B insertions"), 0, 15, 1, 1],
      ],
      labels: T(
        ["WER du lot B", "WER du corpus", "Moyenne des deux taux"],
        ["Set B WER", "Corpus WER", "Mean of both rates"],
      ),
      unit: "%",
      calc: (s, i) => [
        10 * (s + i),
        percent(5 + s + i, 110),
        (5 + 10 * (s + i)) / 2,
      ],
      code: "WER = (S + D + I) / N",
      explain: (s, i) =>
        T(
          `Corpus = ${5 + s + i} / 110. Le petit lot pèse 10 mots sur 110. La moyenne simple donne la même importance aux deux lots. Une omission de « pas » peut inverser une consigne.`,
          `Corpus = ${5 + s + i} / 110. The smaller set contributes 10 of 110 words. An unweighted average treats the sets equally. Missing “not” can reverse an instruction.`,
        ),
      limit: T(
        "Fige la normalisation, isole les locuteurs du test, segmente par bruit et langue, et mesure séparément les nombres, noms et négations. Traite le silence à part si N = 0. Mesure aussi la latence de transcription finale.",
        "Freeze normalization, keep test speakers separate, segment by noise and language, and score numbers, names and negations separately. Handle silence separately when N = 0. Also measure time to final transcript.",
      ),
      quiz: T(
        [
          "10 mots de référence, 2 substitutions et 10 insertions. Quel WER ?",
          "120 %",
          "100 %",
          "20 %",
        ],
        [
          "10 reference words, 2 substitutions and 10 insertions. What is the WER?",
          "120%",
          "100%",
          "20%",
        ],
      ),
      right: 0,
      why: T(
        "12 erreurs divisées par 10 mots donnent 1,2. Les insertions peuvent porter le WER au-delà de 100 %.",
        "12 errors divided by 10 words gives 1.2. Insertions can push WER above 100%.",
      ),
    },
    {
      art: 7,
      ref: 12,
      to: "project/2",
      title: T(
        "Isoler une régression en canary",
        "Isolate a canary regression",
      ),
      brief: T(
        "Détecter une hausse d’erreurs masquée par la moyenne globale.",
        "Find a regression hidden by aggregate results.",
      ),
      concept: T(
        "Un canary reçoit une fraction du trafic pendant que la version de référence reste en service. Compare les versions sur une charge de même nature et fixe les conditions d’arrêt avant l’expérience.",
        "A canary receives a fraction of traffic while the reference version still serves requests. Compare versions under similar workloads and set stop criteria before the experiment.",
      ),
      story: T(
        "La version stable produit 1 % d’erreurs. La règle fictive de cette équipe interrompt le déploiement si le canary dépasse 3 % sur une fenêtre suffisamment renseignée. Teste un canary recevant seulement 5 % du trafic.",
        "The stable release has a 1% error rate. This team’s illustrative rule stops rollout above 3% on the canary once the window has sufficient data. Try sending only 5% of traffic to the new release.",
      ),
      inputs: [
        [T("Trafic vers le canary (%)", "Canary traffic (%)"), 1, 50, 1, 5],
        [T("Erreurs du canary (%)", "Canary errors (%)"), 0, 12, 0.5, 8],
      ],
      labels: T(
        ["Stable", "Canary", "Ensemble"],
        ["Stable", "Canary", "Overall"],
      ),
      unit: "%",
      scale: 12,
      calc: (w, c) => [1, c, 1 + ((c - 1) * w) / 100],
      explain: (w, c) =>
        T(
          `Pondération = ${100 - w} % × 1 % + ${w} % × ${fmt(c)} %. ${c > 3 ? "Seuil canary dépassé. Suspends la montée en charge." : "Le seuil seul ne justifie pas une promotion."}`,
          `Weighted rate = ${100 - w}% × 1% + ${w}% × ${fmt(c)}%. ${c > 3 ? "Canary limit exceeded. Halt the ramp." : "This threshold alone does not justify promotion."}`,
        ),
      limit: T(
        "Observe les volumes, l’incertitude, le coût et la qualité par segment. Contrôle les changements simultanés et les dépendances partagées. Prépare le retour à la version précédente, y compris les index et les prompts.",
        "Check sample sizes, uncertainty, costs and quality by segment. Control concurrent changes and shared dependencies. Prepare rollback of the model, indexes and prompts.",
      ),
      quiz: T(
        [
          "Canary à 8 % d’erreurs sur 5 % du trafic. Quel taux global ?",
          "4,5 %",
          "1,35 %",
          "8 %",
        ],
        [
          "Canary at 8% errors on 5% of traffic. What is the overall error rate?",
          "4.5%",
          "1.35%",
          "8%",
        ],
      ),
      right: 1,
      why: T(
        "0,95 × 1 % + 0,05 × 8 % = 1,35 %. Une alerte globale à 2 % manquerait cette dégradation.",
        "0.95 × 1% + 0.05 × 8% = 1.35%. A global alert at 2% would miss the regression.",
      ),
    },
    {
      art: 8,
      ref: 13,
      to: "systems/5",
      title: T(
        "Budget d’erreur et décision de mise en service",
        "Error budgets and launch decisions",
      ),
      brief: T(
        "Mesurer les échecs et les réponses lentes sans compter deux fois une demande.",
        "Count failures and slow requests without double-counting.",
      ),
      concept: T(
        "Un SLI mesure une propriété du service. Le SLO fixe une cible sur une fenêtre donnée. Pour un ratio de requêtes conformes, le budget d’erreur est la part de requêtes non conformes tolérée sur la fenêtre.",
        "A service level indicator (SLI) measures service behavior. A service level objective (SLO) sets a target over a window. For a good-request ratio, the error budget is the allowed share of bad requests in that window.",
      ),
      story: T(
        "Sur les 30 derniers jours, 100 000 demandes éligibles. Objectif de 99,9 % de réponses réussies en moins de deux secondes. On classe les échecs à part des succès trop lents. Observe le moment où la marge est épuisée.",
        "Over the last 30 days there were 100,000 eligible requests. Target 99.9% successful responses in under two seconds. Count failures separately from slow successes. Find where the remaining margin runs out.",
      ),
      inputs: [
        [T("Échecs", "Failures"), 0, 150, 1, 60],
        [
          T("Succès en 2 s ou plus", "Successes taking 2 s or more"),
          0,
          150,
          1,
          45,
        ],
      ],
      labels: T(
        ["Budget en requêtes", "Consommation", "Dépassement"],
        ["Request budget", "Used", "Overrun"],
      ),
      calc: (f, s) => [100, f + s, Math.max(0, f + s - 100)],
      explain: (f, s) =>
        T(
          `SLI = ${fmt(100 - (f + s) / 1000, 3)} %. ${f + s > 100 ? "Objectif manqué. Revois les risques avant tout déploiement." : `Il reste ${100 - f - s} requête(s) de marge à volume constant.`}`,
          `SLI = ${fmt(100 - (f + s) / 1000, 3)}%. ${f + s > 100 ? "Target missed. Review risk before deploying." : `${100 - f - s} requests of headroom remain at fixed volume.`}`,
        ),
      limit: T(
        "Un budget par requêtes ne se convertit pas directement en minutes de panne. Définis la politique avec le métier. Une réponse rapide peut rester incorrecte ou violer une exigence de confidentialité.",
        "A request budget does not directly convert to downtime minutes. Agree on a policy with stakeholders. A fast answer can still be incorrect or violate privacy requirements.",
      ),
      quiz: T(
        [
          "80 échecs et 30 succès lents. Que reste-t-il ?",
          "20 requêtes",
          "10 requêtes",
          "Le budget est dépassé de 10.",
        ],
        [
          "80 failures and 30 slow successes. What remains?",
          "20 requests",
          "10 requests",
          "The budget is exceeded by 10.",
        ],
      ),
      right: 2,
      why: T(
        "Les événements sont disjoints. 110 non conformes sur 100 000 donnent 99,89 % de conformité, sous la cible de 99,9 %.",
        "The categories are disjoint. 110 bad requests out of 100,000 give 99.89% compliance, below the 99.9% target.",
      ),
    },
  ];
  beginner[7].extra = 18;
  const tracks = [beginner, expert],
    slugs = ["debutant", "expert"],
    names = [b, x];
  const lessons = new Map();
  const plans = tracks.map((rows, i) => {
    const keys = rows.map((row, j) => {
      const key = slugs[i] + "/" + j;
      lessons.set(key, row);
      return key;
    });
    return [
      i
        ? T("Expert en production", "Production engineering")
        : T("Premiers pas en IA", "AI for beginners"),
      i
        ? T(
            "De la mémoire GPU à la décision de déploiement.",
            "From GPU memory to launch decisions.",
          )
        : T(
            "Découvrir les modèles, le code et les GPU sans prérequis.",
            "Explore models, code and GPUs. No prerequisites.",
          ),
      [keys.slice(0, 3), keys.slice(3, 6), keys.slice(6)],
    ];
  });
  const get = (k) => lessons.get(k);
  const progress = (i) => Learn.stats(plans[i][2].flat());
  const pad = (n) => String(n).padStart(2, "0");
  const label = (i) =>
    [
      T("Premiers pas", "First steps"),
      T("Fondamentaux", "Foundations"),
      T("Avancé", "Advanced"),
      T("Expert", "Expert"),
    ][i];
  function levels() {
    const lanes = [
      [
        "debutant",
        3,
        T("Découvrir l’IA sans prérequis", "Discover AI from scratch"),
      ],
      [
        "module/3",
        4,
        T("Entraîner et tester un modèle", "Train and test a model"),
      ],
      [
        "systems",
        0,
        T("Relier les outils en production", "Connect production tools"),
      ],
      [
        "expert",
        6,
        T("Dimensionner et fiabiliser", "Plan capacity and reliability"),
      ],
    ];
    return `<nav class="acLanes" aria-label="${T("Choisir son niveau", "Choose a level")}">${lanes.map(([route, a, copy], j) => `<a href="#${route}"><img src="${art[a]}" width="52" height="52" alt=""><span><b>${j === 0 ? b : label(j)}</b><small>${copy}</small></span>${I("chev", 15)}</a>`).join("")}</nav>`;
  }
  const assess = [
    [T("Repères", "Basics"), beginner[1], 0],
    [T("Mesures", "Metrics"), beginner[3], 1],
    [T("Diagnostic", "Diagnosis"), expert[4], 2],
  ];
  function orientation() {
    const title = T("Par où commencer ?", "Where should I start?");
    main.innerHTML =
      intro(
        title,
        T(
          "Trois questions pour choisir un point de départ. Tu peux toujours changer de parcours.",
          "Three questions to find a starting point. Switch paths anytime.",
        ),
      ) +
      `<section class="panel acCheck" id="placement"></section>` +
      levels();
    const el = $("#placement");
    let firstMiss = 3;
    function turn(i) {
      if (i === assess.length) {
        const dest = ["debutant", "module/3", "systems", "expert"][firstMiss];
        el.innerHTML = `<h2 tabindex="-1">${T("Point de départ conseillé", "Suggested starting point")} · ${label(firstMiss)}</h2><p>${T("Ce repère repose sur la première notion à revoir. Il ne valide aucun module.", "This suggestion uses the first concept to review. It awards no credit.")}</p><div class="act"><a href="#${dest}" class="btn">${T("Explorer", "Explore")} ${I("arrow", 16)}</a><button type="button" class="btn soft">${T("Recommencer", "Try again")}</button></div>`;
        el.querySelector("button").onclick = () => {
          firstMiss = 3;
          turn(0);
        };
        el.querySelector("h2").focus();
        return;
      }
      const [category, u, stage] = assess[i];
      el.innerHTML = `<div class="over">${category} · ${i + 1} / 3</div><h2 tabindex="-1">${e(u.quiz[0])}</h2><div class="acChoices">${[...u.quiz.slice(1), T("Je ne sais pas encore", "I’m not sure yet")].map((s) => `<button>${e(s)}</button>`).join("")}</div><div role="status"></div><button hidden id="continueTest" class="btn">${T("Continuer", "Continue")} ${I("arrow", 15)}</button>`;
      if (i) el.querySelector("h2").focus();
      const opts = el.querySelectorAll(".acChoices button");
      opts.forEach(
        (btn, j) =>
          (btn.onclick = () => {
            const ok = j === u.right;
            if (!ok) firstMiss = Math.min(firstMiss, stage);
            opts.forEach((other, k) => {
              other.disabled = true;
              other.classList.toggle("acRight", k === u.right);
            });
            el.querySelector("[role=status]").innerHTML =
              `<p><b>${T("Réponse", "Answer")} · ${e(u.quiz[u.right + 1])}</b> ${e(u.why)}</p>`;
            const next = $("#continueTest");
            next.hidden = false;
            next.onclick = () => turn(i + 1);
            next.focus();
          }),
      );
    }
    turn(0);
    return title;
  }
  function head(i) {
    const { passed, total, percent } = progress(i);
    return `<a class="acProgress" href="#${slugs[i]}"><span>${names[i]} · ${passed} / ${total}</span><progress aria-label="${names[i]}" class="trackMeter" value="${passed}" max="${total}">${percent} %</progress></a>`;
  }
  function catalog(i) {
    const list = tracks[i],
      { target, total } = progress(i),
      [title, desc, groups] = plans[i];
    main.innerHTML = `<div class="row"><a class="link" href="#paths">${I("back")}${T("Parcours", "Learning paths")}</a><a href="#orientation" class="link">${T("Trouver mon niveau", "Find my starting point")} ${I("arrow", 15)}</a></div>
 <section class="acIntro"><div><div class="over">${names[i]} · ${total} modules</div><h1>${title}</h1><p>${desc} ${i ? T("Il est utile de connaître les pourcentages, les unités de mémoire et les bases d’une API.", "Suggested background in percentages, memory units and APIs.") : T("Commence par la boutique et ses dix messages. Tu peux faire les exercices sur téléphone.", "Start with ten messages from a shop. You can do the exercises on a phone.")}</p><div class="act"><a class="btn" href="#${target || (!i ? "module/3" : "systems")}">${target ? (progress(i).passed || state.seen.includes(target) ? T("Reprendre", "Resume") : T("Commencer", "Start")) : T("Passer à la pratique", "Apply your skills")} ${I("arrow", 16)}</a>${state.track !== 5 + i ? `<button class="btn soft" id="adoptPath">${T("Choisir comme objectif", "Set as my goal")}</button>` : ""}</div></div><img src="${art[i ? 6 : 3]}" width="188" height="188" alt=""></section>
 <div class="acSummary">${head(i)}<p>${T("Termine chaque leçon à ton rythme. Les exercices sont facultatifs.", "Finish each lesson at your own pace. Exercises are optional.")} ${persistent ? T("Progression sauvegardée sur cet appareil.", "Progress saved on this device.") : T("Progression limitée à cette session.", "Progress saved for this session only.")}</p></div>
 ${groups
   .map(
     (keys, k) =>
       `<section class="acGroup"><div class="over">${pad(k + 1)} · ${stages[i][k]}</div><div class="acTiles">${keys
         .map((key) => {
           const u = get(key),
             passed = Learn.covered(key),
             n = list.indexOf(u);
           return `<a href="#${key}" class="acTile"><div><span>${pad(n + 1)}</span>${passed ? I("check", 18) : I("arrow", 17)}</div><h2>${u.title}</h2><p>${u.brief}</p><small>${passed ? (Learn.done(key) ? T("Test réussi", "Passed") : T("Lu", "Read")) : state.seen.includes(key) ? T("En cours", "In progress") : key === target ? T("Prochaine étape", "Up next") : T("À découvrir", "Explore")}</small></a>`;
         })
         .join("")}</div></section>`,
   )
   .join("")}${levels()}`;
    const adopt = $("#adoptPath");
    if (adopt)
      adopt.onclick = () => {
        state.track = 5 + i;
        state.mapGoal = null;
        state.current = target || null;
        save();
        adopt.textContent = T("Objectif sélectionné", "Goal selected");
        adopt.disabled = true;
        say(adopt.textContent);
      };
    return title;
  }
  function experiment(u) {
    return `<section class="acExperiment"><div class="acControls"><div class="over">${T("Expérience", "Experiment")}</div><h2>${T("À toi de régler", "Try the controls")}</h2><p>${u.story}</p>
 ${u.inputs.map(([name, lo, hi, step, init], j) => `<label class="acRange"><span>${name} <output></output></span>${u.binary ? `<select aria-label="${name}"><option value="0" ${init ? "" : "selected"}>${T("Non", "No")}</option><option value="1" ${init ? "selected" : ""}>${T("Oui", "Yes")}</option></select>` : `<input type="range" min="${lo}" max="${hi}" step="${step}" value="${init}" aria-label="${name}">`}</label>`).join("")}
 <div class="act"><button id="acPin" class="link">${I("mark", 16)} ${T("Mémoriser ce réglage", "Pin settings")}</button><button class="link" id="acReset">${I("repeat", 16)} ${T("Réinitialiser", "Reset")}</button></div></div>
 <div class="acGraph"><div class="over">${I("diagram", 16)} ${T("Résultats simulés", "Simulated results")}</div><div id="acData">${u.labels.map((s) => `<div class="acBar"><div>${s}<b></b></div><span aria-hidden="true"><i></i></span><small></small></div>`).join("")}</div>
 ${u.code ? '<pre><code id="acCode"></code></pre>' : ""}<p id="acRead" aria-live="polite"></p><small id="acSaved" role="status"></small></div></section>`;
  }
  function wire(u) {
    const fields = Array.from(
      main.querySelectorAll(".acRange input,.acRange select"),
    );
    const defaults = u.inputs.map((a) => a[4]);
    const read = () => fields.map((f) => Number(f.value));
    let fixed;
    function update() {
      const values = read(),
        data = u.calc(...values),
        offsets = u.offset?.(...values) || data.map(() => 0);
      const max =
        u.scale || Math.max(1, ...data, ...(fixed ? u.calc(...fixed) : []));
      const display = (v) =>
        u.binary
          ? v
            ? T("Oui", "Yes")
            : T("Non", "No")
          : fmt(v) + (u.unit ? " " + u.unit : "");
      all(
        ".acRange output",
        (o, j) => (o.textContent = u.binary ? "" : fmt(values[j])),
      );
      all(".acBar", (bar, j) => {
        bar.querySelector("b").textContent = display(data[j]);
        const fill = bar.querySelector("i");
        fill.style.width = (100 * data[j]) / max + "%";
        fill.style.marginInlineStart = (100 * offsets[j]) / max + "%";
        bar.querySelector("small").textContent = fixed
          ? T("Repère", "Pinned") + " · " + display(u.calc(...fixed)[j])
          : "";
      });
      if (u.code)
        $("#acCode").textContent =
          typeof u.code === "function" ? u.code(...values) : u.code;
      $("#acRead").textContent = u.explain(...values);
      $("#acSaved").textContent = fixed
        ? fixed
            .map(
              (v, j) =>
                u.inputs[j][0] + " · " + (u.binary ? display(v) : fmt(v)),
            )
            .join(" / ")
        : "";
    }
    fields.forEach(
      (f) =>
        (f.oninput = () => {
          update();
          if (read().some((v, j) => v !== defaults[j])) {
            $("#acTask").textContent = T(
              "Réglage testé. Vérifie ta compréhension.",
              "Setting tested. Check your understanding.",
            );
            $("#acQuiz").disabled = false;
          }
        }),
    );
    $("#acPin").onclick = () => {
      fixed = read();
      update();
    };
    $("#acReset").onclick = () => {
      fields.forEach((f, j) => (f.value = defaults[j]));
      fixed = null;
      update();
    };
    update();
  }
  function lesson(i, key) {
    const u = get(key),
      list = tracks[i],
      j = list.indexOf(u),
      slug = slugs[i],
      passed = Learn.done(key);
    const nextGoal = Learn.goalNext(key);
    const nav = nextGoal
      ? `<div class="act" data-goal-end ${passed ? "" : "hidden"}>${nextGoal}</div>`
      : `<div class="act">${j > 0 ? `<a href="#${slug}/${j - 1}" class="link">${I("back", 15)} ${T("Précédent", "Previous")}</a>` : ""}<a href="#${j + 1 < list.length ? slug + "/" + (j + 1) : slug}" class="btn">${j + 1 < list.length ? T("Leçon suivante", "Next lesson") : T("Bilan du parcours", "Path overview")} ${I("arrow", 16)}</a></div>`;
    main.innerHTML = `<article class="acLesson"><div class="row"><a href="#${slug}" class="link">${I("back")}${plans[i][0]}</a><div id="acMeter">${head(i)}</div></div>
 <div class="acIntro"><div><div class="over">${T("Leçon", "Lesson")} ${pad(j + 1)} / ${list.length}</div><h1>${u.title}</h1><p>${u.concept}</p></div><img src="${art[u.art]}" width="150" height="150" alt=""></div>
 ${experiment(u)}
 <p class="acLimit"><em>* ${u.limit}</em></p>
 <section class="acCheck panel"><div class="over" id="acCredit">${passed ? T("Leçon validée", "Lesson passed") : T("Vérification", "Knowledge check")}</div>
 <p id="acTask">${passed ? T("Tu peux refaire le test librement.", "You can retry anytime.") : T("Modifie au moins un réglage dans l’expérience pour activer le test.", "Change at least one experiment setting to enable the check.")}</p>
 <fieldset id="acQuiz" ${passed ? "" : "disabled"}><legend>${e(u.quiz[0])}</legend><div class="acChoices">${u.quiz
   .slice(1)
   .map((s) => `<button>${e(s)}</button>`)
   .join(
     "",
   )}</div></fieldset><div role="status" id="acAnswer"></div>${nav}</section>
 <div class="acFurther"><a href="#${u.to}" class="link">${I("lab", 17)} ${T("Mettre en pratique", "Apply the concept")} ${I("arrow", 15)}</a>${[
   u.ref,
   u.extra,
 ]
   .filter(Number.isInteger)
   .map(
     (id) =>
       `<a class="source" href="${sources[id]}" rel="noreferrer" target="_blank">${sources[id].split("/")[2]} ${I("external", 14)}</a>`,
   )
   .join("")}</div></article>`;
    wire(u);
    all(
      "#acQuiz button",
      (btn, n) =>
        (btn.onclick = () => {
          const ok = n === u.right;
          all("#acQuiz button", (el, k) =>
            el.setAttribute("aria-pressed", k === n),
          );
          $("#acAnswer").innerHTML =
            `<p class="response ${ok ? "good" : "bad"}"><strong>${ok ? T("Bonne réponse. ", "Correct. ") : T("Réessaie. ", "Try again. ")}</strong>${e(u.why)}</p>`;
          if (ok && !Learn.done(key)) {
            state.academy.push(key);
            const end = main.querySelector("[data-goal-end]");
            if (end) {
              end.innerHTML = Learn.goalNext(key);
              end.hidden = false;
            }
            save();
            $("#acMeter").innerHTML = head(i);
            $("#acCredit").textContent = T("Leçon validée", "Lesson passed");
          }
        }),
    );
    return u.title;
  }
  function view(p, n) {
    const i = slugs.indexOf(p);
    if (p === "orientation") return orientation();
    if (i >= 0) return get(p + "/" + n) ? lesson(i, p + "/" + n) : catalog(i);
  }
  const bridges = [
    [6, 4],
    [5, 5],
    [7, 6],
    [3, 6],
    [4, 2],
    [8, 2],
    [8, 1],
    [6, 6],
    [7, 7],
  ];
  function bridge(i) {
    return `<nav class="acBridge">${bridges[i].map((id, j) => `<a href="#${slugs[j]}/${id}"><small>${j ? T("Approfondir", "Go further") : T("Avant de commencer", "Before you start")}</small><b>${tracks[j][id].title} ${I("chev", 13)}</b></a>`).join("")}</nav>`;
  }
  const search = () => [
    [b, "Atlas", "debutant", plans[0][0]],
    [x, "Atlas", "expert", plans[1][0]],
    ...Array.from(lessons, ([key, u]) => [
      u.title,
      names[+key.startsWith("expert/")],
      key,
      u.brief + " " + u.concept,
    ]),
  ];
  return { view, stages, plans, levels, get, lessons, bridge, search, head };
})();
