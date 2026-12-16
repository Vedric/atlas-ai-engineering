// Cloud cases are simulations. No account, external scripts or billable API calls.
const Cloud = (() => {
  const T = tr;
  const providers = [
    {
      id: "aws",
      name: "AWS",
      full: "Amazon Web Services",
      accent: "#f1ac55",
      lesson: 7,
      title: T(
        "Cloisonner un RAG sur Bedrock",
        "Isolate tenants in a Bedrock RAG",
      ),
      intro: T(
        "Un portail de support mutualise les contrats de deux clients. Une citation du client B apparaît dans le dossier du client A. À quel moment faut-il couper le flux ?",
        "A support portal shares an index across two customers. A citation from customer B appears in customer A’s case. Where should the flow stop?",
      ),
      steps: [
        [
          "IAM",
          T(
            "L’API valide l’identité et résout le tenant côté serveur. Un rôle IAM autorise l’application à appeler Bedrock. Cette autorisation technique ne décrit pas les droits de chaque lecteur.",
            "The API validates identity and resolves the tenant on the server. An IAM role lets the app call Bedrock. That permission alone does not capture individual readers’ access rights.",
          ),
        ],
        [
          "Amazon S3",
          T(
            "À l’ingestion, associe à chaque document un tenant_id vérifié. Synchronise la source avec la Knowledge Base. Mets à l’écart les objets sans propriétaire. L’ingestion se déroule en amont de la requête.",
            "At ingestion, attach a verified tenant_id to each document. Sync the source to the knowledge base. Quarantine objects with no owner. This step happens before requests are served.",
          ),
        ],
        [
          "Bedrock Retrieve",
          T(
            "Ici, l’application appelle Retrieve avec un filtre d’égalité sur tenant_id. Valide les métadonnées des passages avant de composer le prompt. Interdis les appels directs au client. Vérifie que le vector store prend en charge ce filtre.",
            "Here the app calls Retrieve with an equality filter on tenant_id. Check passage metadata before building the prompt. Prevent direct client calls and verify filter support in your vector store.",
          ),
        ],
        [
          "Converse",
          T(
            "Passe au modèle uniquement les extraits autorisés. Construis les citations depuis les identifiants vérifiés. À chaque lecture du cache, contrôle les droits actuels et la version du document. Sans preuve, refuse l’accès.",
            "Send only allowed passages to the model. Build citations from verified IDs. Check current permissions and document version on every cache read. Deny when evidence is missing.",
          ),
        ],
      ],
      lab: T(
        "Quel contexte atteint le modèle ?",
        "What context reaches the model?",
      ),
      param: T("Droit de lecture du client A", "Customer A read access"),
      options: [
        T("Accordé", "Granted"),
        T("Révoqué", "Revoked"),
        T("Inconnu", "Unknown"),
      ],
      marks: ["A · S3/17", "B · S3/25", "? · S3/42"],
      note: T(
        "Lot fictif avant contrôle. La règle exige un droit explicite et un propriétaire A. Un document non étiqueté reste exclu, même si son score est excellent.",
        "Synthetic batch before checks. The rule requires an explicit grant and owner A. An unlabeled document stays out even if it scores well.",
      ),
      code: '{"vectorSearchConfiguration": {\n  "filter": {"equals": {\n    "key": "tenant_id", "value": "A"\n  }}\n}}',
      caption: T(
        "Extrait de retrievalConfiguration pour Retrieve. A provient de la session vérifiée. Le champ doit avoir été indexé.",
        "Excerpt from retrievalConfiguration for Retrieve. A comes from the verified session. The field must be indexed.",
      ),
      problem: T(
        "Un contrat a été retiré hier. Le moteur le cite toujours via une réponse en cache. Quelle première mesure protège le lecteur ?",
        "A contract was revoked yesterday. A cached answer still cites it. Which first action protects the reader?",
      ),
      actions: [
        [
          T("Raccourcir le TTL à cinq minutes", "Reduce TTL to five minutes"),
          T(
            "La fenêtre d’exposition subsiste. Un TTL limite l’ancienneté, sans établir le droit d’accès.",
            "Exposure continues within that window. TTL bounds age without proving access.",
          ),
        ],
        [
          T(
            "Suspendre la restitution et revérifier les droits",
            "Suspend delivery and recheck permissions",
          ),
          T(
            "Bloque les résultats concernés, invalide les entrées, vérifie la source et rejoue un test croisé avant réouverture. Garde des traces minimales de l’incident.",
            "Block affected results, invalidate entries, check the source and rerun a cross-tenant test before reopening. Preserve minimal incident evidence.",
          ),
        ],
        [
          T("Ajouter une consigne au modèle", "Add a model instruction"),
          T(
            "Le modèle aurait déjà reçu le passage. Il faut agir avant cette transmission.",
            "The model would already have received the passage. Enforce access before that handoff.",
          ),
        ],
      ],
      correct: 1,
      ops: [
        [
          T("Identité et isolation", "Identity and isolation"),
          T(
            "Limite bedrock:Retrieve à la base requise. Sépare les rôles d’ingestion et de lecture. En cas d’exigence d’isolation forte, évalue des bases ou comptes distincts.",
            "Scope bedrock:Retrieve to the required knowledge base. Separate ingestion and reader roles. Consider separate knowledge bases or accounts for stricter isolation.",
          ),
        ],
        [
          T("Observabilité et coût", "Observability and cost"),
          T(
            "Trace la latence p95 de Retrieve, les refus et les requêtes sans source dans CloudWatch, sans journaliser les contrats. Compare tokens de contexte et qualité des citations quand le nombre de passages change.",
            "Track Retrieve p95 latency, denials and no-source queries in CloudWatch without logging contracts. Compare context tokens and citation quality as passage count changes.",
          ),
        ],
        [
          T(
            "Peut-on se fier aux Guardrails pour les citations ?",
            "Can Guardrails secure citations?",
          ),
          T(
            "Non. Dans RetrieveAndGenerate, les Guardrails concernent l’entrée et la réponse générée. Les références récupérées nécessitent leurs propres contrôles.",
            "No. In RetrieveAndGenerate, guardrails apply to the input and generated answer. Retrieved references require separate checks.",
          ),
        ],
        [
          T("Comment tester une révocation ?", "How do you test revocation?"),
          T(
            "Réchauffe le cache avec un compte habilité, retire le droit, puis rejoue la même question. Vérifie le contexte envoyé, le texte et les liens de citation, y compris les accès directs.",
            "Warm the cache with an authorized account, revoke access, then repeat the question. Inspect model context, answer and citation links, including direct access.",
          ),
        ],
      ],
      refs: [
        [
          "Amazon S3 · Knowledge Bases",
          "https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html",
        ],
        [
          "RetrievalFilter",
          "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_RetrievalFilter.html",
        ],
        [
          "RetrieveAndGenerate · Guardrails",
          "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html",
        ],
      ],
    },
    {
      id: "azure",
      name: "Azure",
      full: "Microsoft Azure",
      accent: "#74c9ff",
      lesson: 0,
      title: T("Régler une recherche hybride", "Tune hybrid search"),
      intro: T(
        "Une équipe crédit cherche la clause exacte « CR-42 ». La recherche vectorielle favorise un contrat voisin. Certains résultats relèvent d’un autre département. Comment améliorer le classement en respectant les droits ?",
        "A credit team needs the exact clause CR-42. Vector search favors a similar contract, and some documents belong to another department. How do you improve ranking while respecting permissions?",
      ),
      steps: [
        [
          "Microsoft Entra ID",
          T(
            "L’API vérifie le token du lecteur et ses groupes. La managed identity du service porte les droits techniques sur Azure AI Search. Un rôle Search Index Data Reader permet de lire les données à la portée attribuée.",
            "The API validates the reader’s token and groups. The service’s managed identity carries technical access to Azure AI Search. Search Index Data Reader grants data access at the assigned scope.",
          ),
        ],
        [
          "Azure AI Search",
          T(
            "Indexe le texte, les vecteurs et les groupes autorisés dans un champ filtrable. Dans ce modèle de filtrage applicatif, construis le filtre depuis les groupes vérifiés. Si la liste est vide, refuse la requête.",
            "Index text, vectors and allowed groups in a filterable field. In this application-managed approach, build the filter from verified groups. Deny a request with an empty group list.",
          ),
        ],
        [
          "Hybrid search",
          T(
            "Le full-text valorise le code exact. La recherche vectorielle rapproche les formulations. Les deux requêtes tournent en parallèle. Avec preFilter, la branche vectorielle applique le filtre pendant la traversée HNSW.",
            "Full-text search helps with exact codes. Vectors connect paraphrases. Both queries run in parallel. With preFilter the vector branch filters during HNSW traversal.",
          ),
        ],
        [
          "RRF",
          T(
            "Reciprocal Rank Fusion additionne des contributions liées aux rangs. Le semantic ranker, s’il est activé, intervient ensuite. Contrôle les identifiants des extraits et cite la bonne version dans la réponse.",
            "Reciprocal Rank Fusion adds rank-based contributions. The optional semantic ranker runs afterward. Check passage IDs and cite the correct version in the answer.",
          ),
        ],
      ],
      lab: T(
        "La bonne clause remonte-t-elle ?",
        "Does the right clause rise to the top?",
      ),
      param: T("Listes retenues après filtrage", "Rankings after filtering"),
      options: [
        T("Texte", "Text"),
        T("Vecteurs", "Vector"),
        T("Hybride", "Hybrid"),
      ],
      marks: ["CR-42", "CR-24", "CR-12"],
      note: T(
        "Simulation RRF avec k = 60 et des poids égaux. Le texte classe CR-42 puis CR-12. Les vecteurs classent CR-24 puis CR-42. Chaque présence ajoute 1 / (60 + rang). L’absence vaut zéro. Les comptes non autorisés sont déjà écartés.",
        "RRF simulation with k = 60 and equal weights. Text ranks CR-42 then CR-12. Vectors rank CR-24 then CR-42. Each appearance adds 1 / (60 + rank), missing items add zero. Unauthorized items are already excluded.",
      ),
      code: '{\n  "filter": "group_ids/any(g:search.in(g, \'credit,legal\'))",\n  "vectorFilterMode": "preFilter"\n}',
      caption: T(
        "Extrait d’une requête hybride. Le champ group_ids est une collection de chaînes filtrable. Les groupes sont fictifs. L’API doit valider et encoder les identifiants fournis au filtre.",
        "Part of a hybrid query. group_ids is a filterable string collection. The groups are fictional. The API must validate and encode IDs used in the filter.",
      ),
      problem: T(
        "Depuis une refonte, les utilisateurs du crédit voient des extraits RH. Le frontend envoie directement les identifiants de groupe. Que corriges-tu en premier ?",
        "Credit users see HR excerpts after a redesign. The frontend sends group IDs directly. What should you change first?",
      ),
      actions: [
        [
          T(
            "Reconstruire le filtre sur le serveur",
            "Rebuild the filter on the server",
          ),
          T(
            "Suspends l’accès concerné, résous les droits côté serveur et applique le filtre à toutes les branches. Teste les groupes absents, révoqués et multiples avant réouverture.",
            "Suspend affected access, resolve rights server-side and enforce the filter on every branch. Test missing, revoked and multiple groups before restoring access.",
          ),
        ],
        [
          T("Augmenter le poids lexical", "Increase lexical weight"),
          T(
            "Le classement évolue, les droits restent identiques. Un document interdit peut encore remonter.",
            "Ranking changes while permissions stay the same. A forbidden document could still surface.",
          ),
        ],
        [
          T("Masquer les extraits à l’écran", "Hide snippets on screen"),
          T(
            "Les données sont déjà dans la réponse réseau. Contrôle le flux avant restitution et avant envoi au modèle.",
            "The network response already contains the data. Enforce controls before display or model access.",
          ),
        ],
      ],
      correct: 0,
      ops: [
        [
          T("Réseau et identité", "Network and identity"),
          T(
            "Un private endpoint limite le chemin réseau si l’accès public est aussi restreint. Vérifie la résolution DNS depuis l’application, les rôles et les règles de lecture des documents séparément.",
            "A private endpoint limits the network path when public access is also restricted. Check app-side DNS resolution, roles and document permissions separately.",
          ),
        ],
        [
          T("Mesure et coût", "Measurement and cost"),
          T(
            "Sépare les requêtes par code exact et par sens. Compare Recall@5 et latence p95 avec le même corpus autorisé. Suis le volume d’index, le coût des embeddings et les appels au semantic ranker.",
            "Split exact-code and semantic queries. Compare Recall@5 and p95 latency on the same permitted corpus. Track index size, embedding costs and semantic ranker calls.",
          ),
        ],
        [
          T(
            "Un score RRF est-il une probabilité ?",
            "Is an RRF score a probability?",
          ),
          T(
            "Non. Il dépend des listes fusionnées, de leur pondération et des rangs. Un seuil d’abstention se calibre sur des questions annotées et doit être revu si la configuration change.",
            "No. It depends on the lists, weights and ranks. Calibrate abstention on labeled questions and revisit it after configuration changes.",
          ),
        ],
        [
          T(
            "Pourquoi preFilter peut-il coûter plus cher ?",
            "Why can preFilter cost more?",
          ),
          T(
            "Si le filtre est très sélectif, HNSW peut parcourir davantage de voisins pour trouver assez de candidats autorisés. Mesure CPU, latence et rappel avant de changer de stratégie.",
            "For a highly selective filter HNSW may visit more neighbors to find enough allowed candidates. Measure CPU, latency and recall before changing strategy.",
          ),
        ],
      ],
      refs: [
        [
          "Security filters",
          "https://learn.microsoft.com/en-us/azure/search/search-security-trimming-for-azure-search",
        ],
        [
          "Hybrid search · RRF",
          "https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking",
        ],
        [
          "Vector filters",
          "https://learn.microsoft.com/en-us/azure/search/vector-search-filters",
        ],
        [
          "RBAC",
          "https://learn.microsoft.com/en-us/azure/search/search-security-rbac",
        ],
      ],
    },
    {
      id: "gcp",
      name: "GCP",
      full: "Google Cloud",
      accent: "#8bddbb",
      lesson: 8,
      title: T(
        "Absorber un pic de requêtes Gemini",
        "Handle a Gemini traffic spike",
      ),
      intro: T(
        "À l’ouverture du service, une application Cloud Run envoie des lots de résumés à Gemini. Les réponses HTTP 429 se multiplient. Les retries consomment la capacité restante. Comment protéger les demandes interactives ?",
        "At opening time, a Cloud Run service submits batches of summaries to Gemini. HTTP 429 responses spike. Retries consume remaining capacity. How do you protect interactive requests?",
      ),
      steps: [
        [
          "Cloud Run",
          T(
            "L’API attribue un identifiant à chaque demande. Elle sépare travail en lot et demandes interactives. La concurrence par instance limite les requêtes simultanées sur une instance, sans fixer le débit total.",
            "The API assigns each request an ID. It separates batch work from interactive traffic. Per-instance concurrency limits simultaneous requests to one instance without fixing total throughput.",
          ),
        ],
        [
          "Service account",
          T(
            "Attache un compte de service dédié à Cloud Run. Les bibliothèques clientes utilisent Application Default Credentials pour obtenir une identité de service. Limite les permissions à l’inférence nécessaire.",
            "Attach a dedicated service account to Cloud Run. Client libraries use Application Default Credentials to obtain a service identity. Scope permissions to required inference calls.",
          ),
        ],
        [
          "Gemini · Vertex AI",
          T(
            "Un HTTP 429 peut refléter un quota ou une capacité partagée sous pression. Vérifie le modèle, la région et le mode de capacité. Mesure les tokens envoyés et produits par requête.",
            "HTTP 429 can reflect a quota or pressure on shared capacity. Check model, region and capacity mode. Measure input and output tokens per request.",
          ),
        ],
        [
          "Backoff",
          T(
            "Pour les appels rejouables, espace les tentatives avec un délai exponentiel plafonné et du jitter. Respecte le délai global et les indications du service. Diffère le lot si le budget est épuisé.",
            "For retryable requests, use capped exponential backoff with jitter. Honor the overall deadline and server guidance. Defer batch work when the budget is spent.",
          ),
        ],
      ],
      lab: T(
        "Quel volume de retries autorises-tu ?",
        "How many retries do you allow?",
      ),
      param: T("Retries maximum par demande", "Maximum retries per request"),
      options: ["0", "1", "2"],
      marks: [T("Initial", "Initial"), "Retry 1", "Retry 2"],
      note: T(
        "Lot fictif de 100 demandes. Hypothèse volontairement défavorable, chaque essai reçoit un 429. Les barres comptent les appels par vague. Ce plafond théorique ignore les délais, les abandons et la facturation.",
        "Synthetic batch of 100 requests. Worst case, every attempt returns 429. Bars count calls per wave. This upper bound ignores deadlines, cancellation and billing.",
      ),
      code: "from random import uniform\n\ndef wait_seconds(retry):\n    cap = min(8.0, 0.5 * 2 ** retry)\n    return uniform(0, cap)",
      caption: T(
        "Python standard. Full jitter pour un compteur de retries borné, à partir de zéro. Avant toute attente, vérifie le temps restant et les indications du serveur. Aucun appel réseau dans cet extrait.",
        "Standard Python. Full jitter for a bounded, zero-based retry index. Check remaining time and server guidance before waiting. This snippet makes no network requests.",
      ),
      problem: T(
        "Les lots et le chat partagent la même capacité. Le chat dépasse déjà sa limite de latence. Quelle action immédiate choisis-tu ?",
        "Batch and chat traffic share capacity. Chat is already missing its latency target. What is your immediate response?",
      ),
      actions: [
        [
          T("Doubler le nombre d’instances", "Double the instance count"),
          T(
            "Si le service en aval est saturé, le trafic supplémentaire aggrave la contention. Isole d’abord le goulot.",
            "If the downstream service is saturated, extra traffic worsens contention. Isolate the bottleneck first.",
          ),
        ],
        [
          T(
            "Rejouer immédiatement tous les 429",
            "Immediately replay every 429",
          ),
          T(
            "Les clients alignent leurs retries. Le pic se répète alors que les requêtes attendent déjà trop longtemps.",
            "Clients synchronize their retries and repeat the spike while requests are already waiting too long.",
          ),
        ],
        [
          T(
            "Différer les lots et borner les retries",
            "Defer batches and bound retries",
          ),
          T(
            "Réserve la capacité interactive, différencie les budgets et dégrade explicitement le service en cas de dépassement. Reprends le lot progressivement quand le taux de 429 redescend.",
            "Reserve interactive capacity, assign separate budgets and return an explicit fallback on deadline exhaustion. Resume batches gradually as the 429 rate falls.",
          ),
        ],
      ],
      correct: 2,
      ops: [
        [
          T("Sécurité de l’identité", "Identity security"),
          T(
            "Distingue le compte de déploiement de l’identité d’exécution. Évite les clés JSON dans l’image. Inspecte les permissions effectives du compte et le projet ciblé.",
            "Keep deployment and runtime identities separate. Avoid JSON keys in images. Inspect effective account permissions and the target project.",
          ),
        ],
        [
          T("Suivi et coût", "Monitoring and cost"),
          T(
            "Dans Cloud Monitoring, compare p95 de bout en bout, part de 429, tentatives par requête et tokens par réponse utile. Une baisse du coût par appel peut cacher davantage de retries.",
            "In Cloud Monitoring compare end-to-end p95, 429 rate, attempts per request and tokens per useful answer. Lower cost per call can hide more retries.",
          ),
        ],
        [
          T("Une hausse de quota suffira-t-elle ?", "Will more quota fix it?"),
          T(
            "Vérifie le type de capacité et le message précis. Une limite ajustable et une saturation de capacité partagée demandent des réponses différentes. Lisse d’abord le trafic et mesure à nouveau.",
            "Check capacity type and the exact message. An adjustable quota and shared capacity pressure require different responses. Smooth demand first and measure again.",
          ),
        ],
        [
          T(
            "Comment tester sans dépenser de tokens ?",
            "How do you test without spending tokens?",
          ),
          T(
            "Simule 429, 429, 200 avec une horloge contrôlée. Vérifie le nombre de tentatives, les délais, l’annulation et l’absence de double écriture. Réserve les appels réels aux tests de contrat plafonnés.",
            "Simulate 429, 429, 200 with a controlled clock. Check attempts, delays, cancellation and absence of duplicate writes. Reserve real calls for capped contract tests.",
          ),
        ],
      ],
      refs: [
        [
          "Cloud Run · Service identity",
          "https://docs.cloud.google.com/run/docs/securing/service-identity",
        ],
        [
          "Cloud Run · Concurrency",
          "https://docs.cloud.google.com/run/docs/configuring/concurrency",
        ],
        [
          "Gemini · HTTP 429",
          "https://cloud.google.com/vertex-ai/generative-ai/docs/error-code-429",
        ],
      ],
    },
  ];
  const index = (id) => providers.findIndex((x) => x.id === id);
  const title = (id) => providers[index(id)]?.full || "Cloud";
  const search = () =>
    providers.map((p) => [
      p.full + " · " + p.title,
      "Cloud",
      "cloud/" + p.id,
      [p.name, p.intro, ...p.steps.flat(), ...p.ops.flat()].join(" "),
    ]);
  const logo = (p) =>
    `<span class="vendor ${p.id}"><img width="40" height="40" alt="" src="${brandImages[p.id]}"></span>`;
  const links = () =>
    providers
      .map((p) => `<a href="#cloud/${p.id}">${logo(p)}${p.name}</a>`)
      .join("");
  const explore = () =>
    `<div class="exploreStrip"><a class="exploreLead" href="#cloud">${I("cloud", 21)} ${tr("Architectures Cloud", "Cloud architectures")}</a>${links()}<a class="explorePy" href="#python">${I("code", 20)} ${T("Ateliers Python", "Python labs")} ${I("arrow", 16)}</a></div>`;
  const news = () =>
    `<article class="panel gap"><div class="over">${T("16 décembre 2026", "December 16, 2026")} · Atlas</div><h2>${T("Trois architectures Cloud et neuf ateliers Python", "Three cloud architectures and nine Python labs")}</h2><p>${T("Explore AWS, Azure et Google Cloud. Exécute les exemples Python sur ton appareil et retrouve les modules en cours. Le thème suit ton système ou ton choix dans Apparence.", "Explore AWS, Azure and Google Cloud. Run Python locally and resume modules in progress. Your theme follows your system or your choice under Appearance.")}</p>${explore()}</article>`;
  function simulate(i, n) {
    if (i === 0)
      return {
        bars: [n === 0 ? 1 : 0, 0, 0],
        total:
          n === 0
            ? T("1 passage autorisé sur 3", "1 of 3 passages allowed")
            : T("Aucun passage autorisé", "No passages allowed"),
      };
    if (i === 1) {
      const x = 1 / 61,
        y = 1 / 62;
      const bars = [
        [x, 0, y],
        [y, x, 0],
        [x + y, x, y],
      ][n];
      return {
        bars,
        total:
          T("En tête", "Top result") +
          " · " +
          providers[1].marks[bars.indexOf(Math.max(...bars))],
      };
    }
    return {
      bars: [100, n > 0 ? 100 : 0, n > 1 ? 100 : 0],
      total: 100 * (n + 1) + T(" appels au maximum", " calls at most"),
    };
  }
  let timer;
  function stop() {
    clearTimeout(timer);
    timer = null;
  }
  function tableau(i) {
    const paths = [
      "M8 16 32 4l24 12M9 22h46M15 27v18m11-18v18m12-18v18m11-18v18M8 51h48",
      "M8 10h18a7 7 0 0 1 6 6 7 7 0 0 1 6-6h18v37H38q-6 0-6 6-1-6-6-6H8zM32 17v34M15 20h10m-10 8h10m14-8h10m-10 8h10",
      "M6 17c0 11 8 20 24 19l11-11C22 23 14 26 6 17ZM11 31q2 13 13 13m-7-5q0 12 11 10L55 22 45 12 28 29m18-15 5-6 8 8-5 5",
    ];
    return `<svg class="cloudPrint" aria-hidden="true" viewBox="0 0 220 126" fill="none" stroke="currentColor">
   <path opacity=".36" d="M7 111h206M0 116h220M20 107V74a90 68 0 0 1 180 0v34M27 107V74a83 61 0 0 1 166 0v34"/>
   <g class="starArc" stroke-dasharray="1 9" stroke-width="3" stroke-linecap="round"><circle cx="110" cy="68" r="44"/></g>
   <path d="M0 95q24-18 50 0t57 4 54-3 59-4M0 102q24-18 50 0t57 4 54-3 59-4" opacity=".45"/>
   <path d="M110 8v14m-7-7h14M49 59v10m-5-5h10M171 59v10m-5-5h10M0 121h220"/>
   <path d="${paths[i]}" transform="translate(78 36)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  function overview() {
    main.innerHTML =
      intro(
        T("Architectures Cloud", "Cloud architectures"),
        T(
          "Trois incidents simulés. Suis une requête, fais varier une règle, puis défends une décision d’exploitation.",
          "Three simulated incidents. Follow a request, adjust a rule, then defend an operational decision.",
        ),
      ) +
      `<div class="cloudShelf">${providers.map((p, i) => `<a href="#cloud/${p.id}" style="--metal:${p.accent}"><div>${tableau(i)}</div><section>${logo(p)}<strong>${p.full}</strong><h2>${p.title}</h2><p>${p.intro}</p><b>${state.cloud.includes(i) ? T("Cas résolu", "Case solved") : T("Ouvrir le cas", "Open case")} ${I("arrow", 18)}</b></section></a>`).join("")}</div>
   <section class="panel gap"><h2>${T("Repères entre les clouds", "Across clouds")}</h2><p>${T("Lis chaque ligne par besoin. Les services diffèrent en portée, en tarification et en garanties.", "Compare by requirement. Service scope, pricing and guarantees differ.")}</p>
   <div class="cloudMatrix">${[
     [
       T("Identité applicative", "Workload identity"),
       "IAM role",
       "Managed identity",
       "Service account",
     ],
     [
       T("Stockage objet", "Object storage"),
       "Amazon S3",
       "Blob Storage",
       "Cloud Storage",
     ],
     [
       T("Conteneurs gérés", "Managed containers"),
       "Amazon ECS on Fargate",
       "Azure Container Apps",
       "Cloud Run",
     ],
     [
       T("Modèles génératifs", "Generative models"),
       "Amazon Bedrock",
       "Azure OpenAI",
       "Gemini on Vertex AI",
     ],
     [
       T("Métriques", "Metrics"),
       "CloudWatch",
       "Azure Monitor",
       "Cloud Monitoring",
     ],
   ]
     .map(
       ([label, ...cells]) =>
         `<div><strong>${label}</strong>${cells.map((v, k) => `<span><small>${providers[k].name}</small>${v}</span>`).join("")}</div>`,
     )
     .join("")}</div></section>`;
  }
  function view(id) {
    const i = index(id),
      p = providers[i];
    if (!p) return overview();
    const solved = () =>
      state.cloud.includes(i)
        ? T("Cas résolu", "Case solved")
        : T("À résoudre", "Open case");
    main.innerHTML = `<div class="cloudNav"><a href="#cloud" class="link">${I("back")}Cloud</a>${links()}</div>
    <div class="cloudPage" style="--metal:${p.accent}">
    <section class="cloudHero"><div><div class="over">${p.full} · <span id="caseState">${solved()}</span></div><h1>${p.title}</h1><p>${p.intro}</p></div>${tableau(i)}</section>
    <section class="panel flowPanel"><div class="row"><h2>${T("Architecture pas à pas", "Architecture walkthrough")}</h2><button class="btn soft" id="autoFlow"></button></div>
    <div class="flowPath">${p.steps.map(([name], j) => `<button aria-pressed="false" aria-controls="flowCaption"><b>0${j + 1}</b>${name}</button>`).join("")}</div>
    <div id="flowCaption" aria-live="polite"></div><small>${T("L’étape en couleur est détaillée ci-dessus. Les traits indiquent l’ordre de lecture, sans mesure de durée.", "The highlighted step is explained above. Lines show reading order, not elapsed time.")}</small></section>
    <div class="cloudSplit"><section class="panel"><div class="over">${T("Simulation locale", "Local simulation")}</div><h2>${p.lab}</h2><h3>${p.param}</h3>
    <div class="cloudOpts">${p.options.map((opt) => `<button aria-pressed="false">${opt}</button>`).join("")}</div>
    <div class="cloudMeter">${p.marks.map((m) => `<div><b>${m}</b><span><i></i></span><output></output></div>`).join("")}</div>
    <h3 id="cloudTotal" aria-live="polite"></h3><p class="footnote"><em>* ${p.note}</em></p></section>
    <section class="panel"><div class="over">${T("Mise en œuvre", "Implementation")}</div><h2>${["Bedrock · JSON", "Azure AI Search · JSON", "Jitter · Python"][i]}</h2><pre tabindex="0" dir="ltr"><code>${pythonTokens(p.code)}</code></pre><p>${p.caption}</p></section></div>
    <section class="panel"><div class="over">${T("Incident simulé", "Incident drill")}</div><h2>${p.problem}</h2>
    <div class="caseActions">${p.actions.map(([action], j) => `<button aria-pressed="false"><b>${"ABC"[j]}</b>${action}</button>`).join("")}</div>
    <div id="cloudAnswer" aria-live="polite"></div></section>
    <div class="cloudSplit"><section class="panel"><h2>${T("En production", "In production")}</h2>${p.ops
      .slice(0, 2)
      .map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`)
      .join("")}</section>
    <section class="panel"><h2>${T("Questions d’entretien", "Interview questions")}</h2>${p.ops
      .slice(2)
      .map(
        ([q, a]) =>
          `<details class="pyHelp"><summary>${q}</summary><p>${a}</p></details>`,
      )
      .join("")}</section></div>
    <section class="panel"><h2>${T("Documentation officielle", "Official documentation")}</h2>${refs(p)}
    <div class="act"><a href="#module/${p.lesson}" class="btn soft">${I("book", 16)} ${course[p.lesson].title}</a><a href="#cloud/${providers[(i + 1) % 3].id}" class="btn">${providers[(i + 1) % 3].full} ${I("arrow", 18)}</a></div></section></div>`;
    $(".cloudNav a[href='#cloud/" + id + "']").setAttribute(
      "aria-current",
      "page",
    );
    let step = 0;
    const player = $("#autoFlow");
    function show(n) {
      step = n;
      all(".flowPath button", (el, j) =>
        el.setAttribute("aria-pressed", String(j === step)),
      );
      const [label, detail] = p.steps[step];
      $("#flowCaption").innerHTML =
        `<div class="example"><strong>${label}</strong><p>${detail}</p></div>`;
      player.innerHTML = timer
        ? T("Pause", "Pause")
        : I("play", 14) + T("Lecture", "Play");
    }
    function tick() {
      if (step === p.steps.length - 1) {
        stop();
        show(step);
        return;
      }
      timer = setTimeout(tick, 8200);
      show(step + 1);
    }
    player.onclick = () => {
      if (timer) stop();
      else {
        if (step === p.steps.length - 1) step = 0;
        timer = setTimeout(tick, 8200);
      }
      show(step);
    };
    all(
      ".flowPath button",
      (b, j) =>
        (b.onclick = () => {
          stop();
          show(j);
        }),
    );
    show(0);
    function update(n) {
      const { bars, total } = simulate(i, n);
      all(".cloudOpts button", (b, j) =>
        b.setAttribute("aria-pressed", String(j === n)),
      );
      all(".cloudMeter div", (el, k) => {
        el.querySelector("i").style.width =
          (bars[k] / [1, 2 / 61, 100][i]) * 100 + "%";
        el.querySelector("output").textContent =
          i === 0
            ? bars[k]
              ? T("Admis", "Allow")
              : T("Exclu", "Deny")
            : i === 1
              ? bars[k].toFixed(5)
              : bars[k];
      });
      $("#cloudTotal").textContent = total;
    }
    all(".cloudOpts button", (b, n) => (b.onclick = () => update(n)));
    update(i === 1 ? 2 : 0);
    all(
      ".caseActions button",
      (b, n) =>
        (b.onclick = () => {
          all(".caseActions button", (el) =>
            el.setAttribute("aria-pressed", String(el === b)),
          );
          const ok = n === p.correct;
          if (ok && !state.cloud.includes(i)) {
            state.cloud.push(i);
            save();
            $("#caseState").textContent = solved();
          }
          $("#cloudAnswer").innerHTML =
            `<div class="response ${ok ? "good" : "bad"}"><strong>${ok ? T("Bonne décision. ", "Good decision. ") : T("À revoir. ", "Try again. ")}</strong>${p.actions[n][1]}</div>`;
        }),
    );
  }
  return { explore, title, search, view, news, stop, simulate };
})();

// AWS https://a0.awsstatic.com/libra-css/images/logos/aws_logo_smile_179x109.png
// Azure https://github.com/Azure.png?size=160
// Google Cloud https://github.com/GoogleCloudPlatform.png?size=160
const brandImages = {
  aws: "data:image/png;base64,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",
  azure:
    "data:image/png;base64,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",
  gcp: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACgCAYAAACLz2ctAAAX5UlEQVR4nOydCVhV1dr43z2cfSZmAQ0wVHBA43JVstJCC80sh1LLzH9qqWWZUpqV9y/6NdyuzV2yDMOu2ucIYg51LbWupICChjcTBGSIQebhwJn2+D3H6+qmHhCQs/c5nPV76XnW++4t5zw8v/bea++11qYlSQIMRilI1MACYgGxgFhALCAWEAuIBcQCYgGxgFhALCAWEAuIBcQCYgGxgFhALCAWEAuIBcQCYgGxgFhALCAWEAuIBcQCYgGxgFhALODNCEijBqZziMZWUqyt0aCcUKlEKrivBeVYQCxglwXkS4puEUqLIoTqqjChsjxMrL4UKtRU9QGOCxAqy/0AwBcANNf8M1sIAGAkNNoG0q9XA+HjW0X5B5aRvfuUUUF9i6jgvgX0oCHnSA9PLOoVUQk3HxF9eUQ0d/6XQdzZ0+PYM6fu5S/k3i2ZjCFomwOwkkEhPzNRIzLoiMhjzO13plEBvRvRRiygOwjIsoQ1I22s5djRx7jszEmSydgPbVIAgQrtf5y5KyZVPTZ2n2rgkFK0AQvYwwTkCvL6W/65/0nrsSNPSs1N4ajuREh0+ODD6rGx2zQPPZJMenmb0QYsoKsKyLJg+eHQQ6bkbS8JpcX3ukzPn6br1GPHJ2lnPpGoGjikBJWxgC4ioFBRFmjeu+spy7GjT0uN9YNQ3QUR6CHDDmtiH9iknTR1L2i0wjXbsYDOJCCXe66/8Yv173P/PjMd1XoKhEZ7SfvonDXamU9sJvUePKpjAZ1AQLGpUWfc+sUrlv0pKwFAh+o9EdI/ME83e96r2mmP7kc1LKCCAppStj9q2vrFhw6+feJ0QYcP/t7z5dWL6fDBxaiGBZRRQL6kKKhl3dokvvDCJFRzO2i6WTd7/gr97PmbgGFQFQvoaAFNu/93rnHLxg/AavFHNXfGdi/R48XXFjCRw/NRDQvoAAHFpka9Yd3a9Vx25nxUw1xBpWrVPT5viX7eM1tRCQvYjQKyOaeHGt5clSI1N0WgGuZ61DGxH3m99voKYBgJC9hNApoPpE5u/eyD7cBxnqiGaRs6fPABr/i3F1LBfWtQDQvYFQFZFloS3l1rObT/f1AJ00FUqjqv+L89rB4dcwKV8IDUTgxIFQ3Nno2vLEnG8nVBPtsPx/mnJKYd3ZLGLkYlPB6wg+MB+ZIi/6YViw9LzU1/RjVM59gbOgd2hS1Uw3FuQ0Or5P3Sg+p30DZ8BGznCCgamtWGN1ftwfLdtHwohYM5/Ov7srn7UY4FbEtAlgXDmpc3CqXFMaiE6RyHg6ZeJd+VUCd8z+7dl83F/l7BAl4vYEvCu29x587ORTmmc2QGxMA/Bi9D6bXoNhxlv866yN+JCrgX/IdesOG9N+Kt3x18A+WYzvGvPhNhY8RKEAkKlexCk9C4Zrp60phB9ElUc3sBDe+/tcZ6aP/rKMd0ju+Dp8LmgUtBJDvWr1RR0PDebE1s5K1UDqq5rYDGLRsXmL5KSkI57nDcXIejo3hqoGDzs7oRPnqiFdXc7hqQPXPqNtNXSetRjjsc3dLh6FC0WGDg6mTLlyzvrp0QlqVaP16X1MYcW9zhuLkOR4fIrRQf3fqT9QWUu5WAzevWrhMqy+9AOabj2K75Em5bc8MOR0diRwb//ol8/m6Uu8U1oDUrI9qwKi4L5S4GBwA1pH9gK6HXXz6BidVVGsli7gUAPmgnZ7vma48gHyJn0zO6aIYGoecLyLJU/YJZJ8RLFU5/9CM02hp6cMS/6IjILLrfgF+o0P75dMitpYRWJ6J9/ohQW60TKsvDhZKiwXxx4e1s5ol7xLqakbahAWgfZ5MPMeN2+pXnJ6jfQ3mPFbB1w0fLzHt2/B3lzgah0xeqx0/azUTfeYAZHn2qLdk6ilBb7cmmp41nszMfYTN+mtHVSVPHe8fC+mGrUeoITIlPa4aE96HKUKHHCcjmnI5oXrUsGzjO2WauWZnRMV9qZ8xOYiIizwLDOORUJFRfCrD+9GOseX/yMrGy4i5UvxG2JxyfDV0FLOXY/lpkCJn68VztjJ4pIM8R9U/PShMryxW54LUXtlOs5oEpn2kfmZVIBfetQnU5YE+ljzLv3RXHZmU81t7IJFuHY/OgZd3S4ehIvPwQ88CkKNV3KO8xApoP7Jne+vd39qBcYTjNpKnv6+Yu+isV0NuIikrAnkqPbvnw7U1iXc2fUE2Oa7620DFQuHOpfqheDdw1m1z7Now5edtKO2XZIXT6Uq/4t8d5rlj9F6XlswUzanS276adIzWTpq5WWj7bj4mF8JST7MIedR/QcuzIWKGyXPFRGGRQSLpPwqYY9djx6ajmDNiW2vBcsfqvHktXTgOVquFmnnB0BymnuFVGK6hR7vKn4IYFs44KpcX3oVwJVNF3JHrF/20pqffgZPrILmG6WDTgya/9v22yUoNRTQnm3q16bl4M8znKXfYIePnop6x8Vt2TCxf4rPtksbPLZwtd2ICiTxd4xAT5EmmopgS7T3KrDGZQu7yApq1fxKN2lyEkIPQckL0sQPrb+c/HCmDvzolKZfKIe3W2ft4zX6KSK9DHh6z5ZK52wl0Dqe2oJjcWDm7dm8U+hXKXPAVb04+NMqxZ2amBjzbR6NBWoPuYgAqwAOlrBdKLhY7chRAtFIgNahBqNCDUaEE14uHV2unx74HKj0X7uBK2kSrxyeaE7GJxKarJiY6BktSX9GEqCsRu+HXyC9gcvyKJzfhpAcrtQkpAh7aAKswAqn6tl49uBIE2dgst4HXHMbLXhEOE/5QDhNfw39AGV4DlgXhtp3n32d/EmagmJ2/MUI8dM5hOczkBbeu41M+ceAkA7K5mQAaYQT28DpihTUDKt/CnBPqINDJ40afkLXP3Au2l4Gi4jkeTUdItSjJlNRhhKKrJRewwKuEv0zRxKHeZa0Dzt18/dp18KgGYyHrw+H8F4L3wAmhG1sspny0IMOaOFfOX7+aPh5YL5+Z9LNYd+lMb+zoNPnrC9Nx45kWUy0lmoTDDxALpcgJajx767+w2UgL1qBrwXnIe9JPLQNVX8fu/AIKxt1S9I048O/Usnxn1vVh3aATa5IzcN0x1OGYI9SnK5cJoheCcEv5u1xKQ4wihtPjyl1YNagKvRbmgi62U+2jXcYy5E8SzU08KZ6d/DmytFyo7G3ET1a/qGJD9XSIldeJtqO0SAnJ554aRPlbaY1YheMwoAco1OqG0VHfwWT59yL/Fsg1TUdGZ8NETxoXjmDgHfoRd0vP5B1HbJQQUqxPnei3MA9UAxSZcdT2EllAxP24fn3VPCrTkON0LbaZFq/ZFBJEHUC4HuZXSvb+WC0Odvxfcej6Ez120AQxZk1HJpSFUTWTYm8vJvi/8A0jnWYM5t0IIfWGLJU/mCV2Wh6PpNxeOU7+rZYB3OgHFii8niheW7QCJ9b1mk+vjE7ObjtzxFDABJlRSmtdTLZ+k5Qmyz2gL9SdOvDlT83CwH1mHaoqfgoX8l58X8xYf7JHy2X6a0h7js+85Bq3n+6CS0swcpUpAbTkprZPGvLzd8kNJrdgb1RQVUMh/ZblUlvCpM6832C1hLormz4xPB2uVZzt7ycawEKog2JfIRLmc1BikyOXbzOkFVcIAVFNEQCFv6SKp7GNZZ1IpGlxdf/70vV8DW+sUF4SjB1Jfo7bcNJtgwNItluNZF/khqCargELRG89IFYmfd4fILhXmi/fxZ8Z/A1yD4kfCuwZSBxT42N/hBLhldbI1rbxB7Itqsghou08mFb/1mdvJh8KYO54/fe8BYGvVMn2iXaJC6fM6BhR9VRcvQsCyreYfKhrEXrIIKJZtmCbmx+0CAHmmaTkrxtyx/M8PfQu8QdHTcfQA6lvUVopmE4Sv2mU52GSUGIcKKDWfChMLVn6FFxS6sqBQa859/K/zExT8BvDnUMopXsNQ0Sjd+f63lvWOE1C0EsL5RUkgsU7RC3SaMF8MA76V7OK/vmnCe5M/o7bSZBSIi7aksXMdIqCQtyQeTLnjUO7m/AfvMTvpkT9OAdpDdOCntEv/QKrA9r8BypVmezr32clCfjjKu0VAsTrlHunS1rUod3P+g9+ERHrEoSdA5WdBJSXQMSB466AE5UrDi6B/56B1Z5NR0qLazQnIG9TihWUbOyNsj8cmX1Tqc0CqJYf8/k7ioyMqUdsZaDbBoA1HrGu7RUCh8P+vAK6uyzcbe1zYTrtOJN+V9f0aUNtZOPKrsDy3QghDedcEbD3fR6pIXIVSt0fln0tH7ZnvTPLZgqEJo9N8mf+i2p7OvYaSLgnI5y7aDAAeKHdrbEe+u86NAJWfFZUw7ZNeIDx9spC/s0sCio3HR4IhayLKcYdD+Q6HC0KmZnErUNIpAaWalAdQG3c4nKfD4WpkF4uTS2rFQJR3TEDRClLNnnkodSIEIJgy0EecBn1EFqiDcy9PPEdb3aDDYS8CPIniIB/iFwCoRzUnQrPvNLe4UyOixeqUGPHcE8dQriiU50Wiz+PbiIBph0jP4T8DE3D1aVC02jpLt4qGzNFS1e5HpOYTD9uuy9HmLqOPOEKP/HGyq13zFVYJQb9WiDHp+cKD2cXCNABQfJafjoHynUv1/fRqEDokIH9m4k5o/HEWyhWAI3pN3EWELPmc9LvvRKfmY5gKA4WyT5+TLm1+HgRjYDt7ts3lI9+ep1z9mq++VdSl5QrTk09yK6sNkqIT8F98gJkxZYQq9cYCmi768hkRVd1yFOkKtG8JOTRpFhkw5RQqdQlLuYdQsPJtqWbPkhtd716F34SNdFTq4p50zWcwS+qP/mldl5YnLOvU36IbCe9NfJO4QHfVZDW7X0So2vaoYvL5xOylbz9xx03LZ/vRhLRSkTuWkREbZwLBdOxGrU/MDjpyR1xPks8WXlrCuna65qX4R9QTvXVQcM1mWSislsZXNIgBNxRQqj04HbVlxW/CR/Twb2aALrwGlboDMmj+XjIqdSwQTPur4NtOu8O/mQO0l0ufdtuLcRH0kQ/naMd46+AsqsmIOr2An9K+gLYRvq058r8u32/Cl3RU6nJHHXnIXvefI6NSJwHBGFDtKmwdDid8wuGI6BdA1n44R3u/pwZkX6Yuo0CY0K6AYv1h23ouNxzF0K3hEfUdHbnrWSAdO7qd7HV/Djlk/WNX3vV2/ZAqN3rC0S+ArHllsvrx6/4WDo5fy8VYXgCiTQGl5kx5j36Eqp6O3DkHaA9Z1ukjg+Z/R/R+YoObP+G4/IRj9CA6Y1IU9RbK5cA2f6SgSghrW8CWn2VdoowIXvQR6MJkvXlK3Rr3gW31ODd/wnH5Ccdz4zXv2JbhRbkclP5hpa3rBATj+UjUlAEz1feFz2X4nKvxGv4bMeCNJ91dPlvo1WCdOUr1NsrloKJBHGRfQEu5FoSWLs3v7FL4T94FunBFHh1R/V9Ldnf5EDPvYL5SUSDbeMKKRqm/XQFFY/7A66R0YJC3zJd9tU8c14deDZaYIVQSyh3NpSbRvoDAN8h39KM8K8jAqdkoxSjLmEH0qe76XTcKoxVusS+g6aI/ajocTUgtamKUx1tHyPZ0pLpZ8rUvoMR6o6bDobxkX+cYR9sR5Evko7aj4UXwsC8gOP7tiAhCEyLry6FxtB+BXqTt8WMjyh2Mpi0B5Vxuw2kmUuP4PWR9KmJPQDmfBsgpO6Zj0EoLKNu7FCS2NsBOGaMQV1a18kG5g2HtC0gwcl0DAHC1A6+pYBSkoEoYZueA5JCgSWi2L6Au7KZXPe9wmC4Ggug2g0+cniaTFNaB3bqF3t5Eo30Bab9y1HQ4EttHbPgxGqXXglvytn4uFUahtqPx1hJVdgUk9YMuorYcSJe2PI3aGOUwWoH+KU94EuWOJsCLKLUrIGhCjEAwFSh1NFLtgf/nLK88cGeO/MLNNLEg2/tPAr2IEvsC2n70Q3+5puI4JNZTqNi4oCO74nBMsDxQ2zPY1SiXg34BZH6bAhK2id8yIv320UqwlOOjoEJHwa0/WZ+va4Fh15QdSqg/+WvbAvaa8ANqy4JgDOJ/mbUNuAZ8Y1rmG9Pp+fzo5JP8OpTLgUYFtf0DqLaPgGSv+4/Z1n5HuSwYsqbw/37sf0G0km3sgelmSmrFW9/eZ03lRdChmhzcFkJ+p2FAbFNAoL048LpD/jVhmtJm8Gen/wNEa89+35wTUFIr9l2+zfyDmYPe3fQrO0z0AOp71LYvoO007D95P2rLSsPhuXzWPfvAWuW0r8x39UjP50cu3WJObzZBmMwfbQt+9ED6nzcUkOo90/YCPFmmSV4XrTkP8lljjkNT5mBUwtw8nADUZ0esK+NTrCdMLISgupyE9ybSrn3HsF0BQRdWA163/9POFnmwlkXyZ2JPC+fmffxb3c8RqIzpPJwA5JFz3ITn/2E6vOcU/66cYz6vJXYY/Q/Ubn91LNsEpUvbJonnn1L0HWR7zbfCe8YoCPbokzkpNOarO/v8+Z9/8h+s6Iv5XCEMZlCfKeFHZeTzD6UXCI+bWAhF25RCRUHtnhf1fW3TQDskoK1Hyqf1KQHBKN9EpT/wvSUI/qd1JEhAXLu9vr9XSKGHSlcTqOul+GoGJO8LmronUKooJXWit8kKt9S2SIOUPNLZi/HDqPdWTdO8gvIbD0Ak1SJxy7zPpfLP/opKcvGjtQ+83Trcnny26FVsKP/Pa0EVmVF8dZBsEHiUzVL+izh3tM4ezXyIkhtfA16BCJwp+8uQT7H+8D8tI8Hq5m+C7UkR3Z880C+ArOq0gKTv3b+A1+17Ue5oDluCYKXhDmCxfD1GPtvdlOm3q95DSacEtP1QAz94+fJCPqjgIGwdjrWtI7F8PUs+GB5K7rkjnP65ywISPncWEb1n/x3ljuzttnHNh8N1Q3xitKrdPsQNBbT9UOF/fRMoT4espmk77WL5eqR8EN2f/GJEf/qXmxYQNCGt5MD3lnS3gLYOx1tt93YxLoyOgcoVD6nbfVFhxwW07Rj89EGi9+z3UX6zZLIBuMPR8zocaNabacVD6icCvcgmVLtpAW0/1G1bVoJH1E0/HbFd8y033Inl64Hy2X4W3quaNy6C7tCIqk4JaPuhh215FgimHnc4cIfjmg7H5YgZQn346B1MCsq7XUDwGFpORiRev9I87nC4dYfD9hPsS5xYNVXzKsodI6DtsHnLnB+I/qsXt7ML7nC4UYfjymCD6jdmqmczNPAOF9D2Qw1Y8yUR8vwq/ITDbZ9w/A5NguHd2Zr7+gVQZajWUW5q+Ds1+ON1giSopIrEN1ANX/O51zWfioKmN2eqp/zpVuo8qslyBERBDfnkTaL34+uwfG4pX92bM9UTbg+jj6Oa7ALafqihSauIvnGr/ri+oO0+H5av58oX6EWcW/e4ZsztYfRNLTTfLQLaXiZNDXpvHfmnPfcC5Vlpe8LxqmEUlq+HyhfqT3z/6XzN3X8OpfLt7iC7gFeCDJiSKd6eFbVbu3Ab7nD0vA4HTULLo3fQLyYu0E3y8yCbr9ncJdoekn+T/G/evjl/P/vV5pvt6Dg7/xkR/TeU9liCfIjja6arnxzYh+rW98p16xHwj/H/hkzblhCz+q5AbS9Z15rB0e0hjR1CJXy+QDehu+Vz6BEQBStw1MZfdz+z/cKB1zmRD8BHQNc5Avp7EllxE5kXRw+i01HN5QREUW2q80o8t2v1geIfl/akFfJ7ooD+nsQvT4xWvTEpSpXCOPgCSjYBUfzWcql36sXv5x0q/WlevaVpKKpjARUXkB8SRB5+6M/0hgmRqoMqCmQRQ3YBUbACR2ZU5Yw9VnHqvh/KMucZebMi84/dXEA+vDd5dGwEtef2AdSPA/tQhWiDXCgm4B+DFTg4XfNrdFpl1kOna34dX2wov8N2ox1txwJ2n4AqCuqHBpNp0QOo70YPpL/uF0BWo21K4BQCXht15kaPE5fOjClqLru9yFA2tLy1alB5a3U/26R0tA8W8IYCcioKKoN8iZJ+/mR+eG/yzNAQ6l9Dg6kLDA2S7N/GlQRsi2pTncbImW2rIniWtVbpOJFT/G43IeiANt+GUkUJ8CSsOjVhsr10MMiXbHAm0XqEgDh6XpAO/v1YQCwgFhALiAXEAmIBsYBYQCwgFhALiAXEAmIBsYBYQCwgFhALiAXEAmIBsYBYQCwgFhALiAXEAmIBsYBYQCwgFhALiAXEAmIBsYBYwB4u4P8NADu+trkowHEfAAAAAElFTkSuQmCC",
};
