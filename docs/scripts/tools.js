// Each entry describes a decision and a specific input, operation and outcome.
const Toolkit = (() => {
  const sources = {
    litellm: "https://docs.litellm.ai/docs/proxy/architecture",
    qdr: "https://qdrant.tech/documentation/concepts/filtering/",
    neoa: "https://neo4j.com/docs/cypher-manual/current/patterns/",
    hf: "https://huggingface.co/docs/huggingface_hub/guides/download",
    ml: "https://mlflow.org/docs/latest/ml/tracking/",
    otel: "https://opentelemetry.io/docs/concepts/context-propagation/",
    langchain: "https://docs.langchain.com/oss/python/langchain/agents",
    "mcp.png":
      "https://modelcontextprotocol.io/specification/latest/server/tools",
    fa1: "https://fastapi.tiangolo.com/tutorial/body/",
    learn: "https://scikit-learn.org/stable/common_pitfalls.html",
    panda1: "https://pandas.pydata.org/docs/reference/api/pandas.merge.html",
    num1: "https://numpy.org/doc/stable/user/basics.broadcasting.html",
    ptl: "https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html",
    jup3: "https://jupyter-notebook.readthedocs.io/en/stable/notebook.html",
    "vllm3.png": "https://docs.vllm.ai/en/latest/serving/online_serving/",
    llama: "https://docs.ollama.com/api/generate",
    kubernetes:
      "https://kubernetes.io/docs/concepts/security/rbac-good-practices/",
    prometheus: "https://prometheus.io/docs/practices/naming/",
    aws: "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_Retrieve.html",
    azure:
      "https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking",
    gcp: "https://cloud.google.com/vertex-ai/generative-ai/docs/provisioned-throughput/error-code-429",
  };
  const groups = [
    tr("Données et modèles", "Data and models"),
    tr("Recherche et agents", "Retrieval and agents"),
    tr("Évaluation et exploitation", "Evaluation and operations"),
    "Cloud",
  ];
  const items = [];
  function entry(key, id, group, fr, en) {
    const [role, when, input, operation, result, benefit, limit, check] = tr(
      fr,
      en,
    );
    const [name, src] = logos[key] ?? [
      {
        aws: "AWS · Amazon Bedrock",
        azure: "Azure AI Search",
        gcp: "Google Cloud · Gemini",
      }[key],
      brandImages[key],
    ];
    items.push({
      key,
      id,
      name,
      src,
      group,
      role,
      when,
      input,
      operation,
      result,
      benefit,
      limit,
      check,
      source: sources[key],
    });
  }
  entry(
    "panda1",
    "pandas",
    0,
    [
      "Préparer des tables avec des DataFrames.",
      "Avant de prédire les impayés, rattacher chaque facture au bon client.",
      "1 000 factures et une table clients. Le client C7 apparaît deux fois dans cette dernière.",
      'Joindre à gauche sur client_id avec validate="many_to_one". pandas refuse la table de référence ambiguë.',
      "Après correction des doublons, conserver 1 000 lignes et isoler les factures sans client avec indicator=True.",
      "La cardinalité attendue devient une condition vérifiable dans le code.",
      "Deux clés nulles peuvent correspondre dans pandas. Une jointure peut aussi saturer la mémoire. Pour des volumes importants, filtrer en base.",
      "Compter les clés nulles et les factures distinctes avant et après la jointure. Que ferait une facture C7 sans validation ? Elle produirait deux lignes.",
    ],
    [
      "Prepare tabular data with DataFrames.",
      "Attach the right customer to each invoice before predicting late payments.",
      "1,000 invoices and a customer table with two entries for C7.",
      'Left join on client_id with validate="many_to_one". pandas rejects the ambiguous lookup table.',
      "After resolving duplicates, keep 1,000 rows and flag unmatched invoices with indicator=True.",
      "Expected key cardinality becomes an executable check.",
      "Null keys can match in pandas. A large join can exhaust memory. Push filters into the database for large inputs.",
      "Count null keys and distinct invoices on both sides of the join. Without validation a C7 invoice would produce two rows.",
    ],
  );
  entry(
    "num1",
    "numpy",
    0,
    [
      "Calculer sur des tableaux multidimensionnels typés.",
      "Centrer trois mesures par équipement sans écrire une boucle Python par ligne.",
      "100 équipements × 3 mesures. Les moyennes apprises sur le train valent [8, 3, 5].",
      "Le broadcasting aligne le vecteur de forme (3,) sur les colonnes du tableau (100, 3) et soustrait les moyennes.",
      "La ligne [10, 4, 5] devient [2, 1, 0]. Le tableau garde sa forme.",
      "Le calcul est vectorisé et évite de répéter physiquement le vecteur d’entrée.",
      "Des dimensions compatibles peuvent donner un résultat absurde. (100, 1) moins (100,) donne (100, 100).",
      "Vérifier shape, dtype et une ligne calculée à la main. Utiliser un DataFrame si les noms des colonnes sont indispensables.",
    ],
    [
      "Compute on typed multidimensional arrays.",
      "Center three measurements per device without a Python loop over rows.",
      "100 devices × 3 readings. Training means are [8, 3, 5].",
      "Broadcasting aligns the (3,) vector with the columns of the (100, 3) array and subtracts it.",
      "[10, 4, 5] becomes [2, 1, 0]. The array keeps its shape.",
      "Vectorization avoids explicitly copying the input vector for every row.",
      "Compatible shapes can still be wrong. Subtracting (100,) from (100, 1) returns (100, 100).",
      "Assert shape and dtype and check one row by hand. Use a DataFrame if column names matter.",
    ],
  );
  entry(
    "learn",
    "scikit-learn",
    0,
    [
      "Entraîner et comparer des modèles de machine learning classique.",
      "Établir une baseline de classification sur des dossiers structurés avant de financer un modèle complexe.",
      "Des features numériques et une cible binaire. Les dossiers d’un même client restent dans le même groupe.",
      "Dans chaque fold, ajuster StandardScaler puis LogisticRegression dans un Pipeline sur les seules lignes d’entraînement.",
      "Produire des scores sur le fold tenu à l’écart. Choisir le seuil sur la validation selon le coût des erreurs.",
      "Un seul pipeline applique les mêmes transformations à la validation et à l’inférence.",
      "Le pipeline ne corrige ni un mauvais split ni une colonne créée après la décision. Pour entraîner un réseau sur mesure, considérer PyTorch.",
      "Comparer au coût d’une règle naïve. Réserver un jeu indépendant pour l’estimation finale.",
    ],
    [
      "Train and compare classical machine learning models.",
      "Build a classification baseline for structured records before funding a more complex model.",
      "Numeric features and a binary target. Keep each customer’s records in the same group.",
      "Within each fold, fit StandardScaler and LogisticRegression in a Pipeline using the training rows only.",
      "Score held-out rows. Select the threshold on validation data using the cost of errors.",
      "A single pipeline applies consistent transformations at validation and inference.",
      "It cannot fix a bad split or a feature created after the decision. Consider PyTorch for a custom neural network.",
      "Compare cost against a naive rule. Reserve an independent set for the final estimate.",
    ],
  );
  entry(
    "jup3",
    "jupyter",
    0,
    [
      "Explorer des données dans un notebook relié à un kernel.",
      "Expliquer à un analyste pourquoi un modèle classe mal les tickets courts.",
      "Un échantillon anonymisé avec longueur, classe attendue et prédiction.",
      "Une cellule regroupe les tickets par longueur. La suivante affiche le nombre d’erreurs et l’effectif de chaque tranche.",
      "Sur 5 erreurs pour 20 tickets courts, le taux observé vaut 25 %. Le faible effectif appelle un autre échantillon.",
      "Le notebook réunit code, raisonnement et visualisations pour la revue.",
      "Un kernel conserve les variables des cellules précédentes. Une sortie peut être périmée. Pour un batch récurrent, extraire le calcul dans un module testé.",
      "Redémarrer le kernel puis tout exécuter dans l’ordre. Retirer données et secrets des sorties avant partage.",
    ],
    [
      "Explore data in a notebook connected to a kernel.",
      "Show an analyst why a model struggles with short support tickets.",
      "A de-identified sample with length, expected class and prediction.",
      "One cell groups tickets by length. The next shows error counts and sample size in each bucket.",
      "5 errors out of 20 short tickets gives 25%. Collect more examples before drawing conclusions.",
      "Reviewers can inspect code, reasoning and plots together.",
      "The kernel retains variables across cells and outputs can be stale. Move recurring batch work to a tested module.",
      "Restart the kernel and run all cells in order. Remove data and secrets from outputs before sharing.",
    ],
  );
  entry(
    "ptl",
    "pytorch",
    0,
    [
      "Construire des réseaux de neurones et différencier leurs opérations avec autograd.",
      "Adapter un modèle de classement sur des paires question et passage.",
      "Deux passages pour une question, l’un pertinent et l’autre hors sujet. Le modèle produit deux scores.",
      "Construire une loss qui pénalise le mauvais ordre. Après remise à zéro des gradients, backward() les calcule et optimizer.step() met à jour les paramètres entraînables.",
      "Vérifier sur d’autres questions si le bon passage remonte dans la liste.",
      "Le contrôle de la loss et des poids entraînables permet de tester une adaptation ciblée.",
      "Les activations et l’optimiseur consomment de la mémoire. Pour comparer seulement deux modèles existants, une évaluation en inférence peut suffire.",
      "Tester sur un petit batch. Avec LoRA, vérifier que les poids gelés restent identiques après un step et que les adaptateurs reçoivent des gradients.",
    ],
    [
      "Build neural networks and differentiate operations using autograd.",
      "Adapt a ranking model to question and passage pairs.",
      "One relevant and one irrelevant passage for a question. The model outputs two scores.",
      "Choose a loss that penalizes the wrong order. After clearing gradients, backward() computes them and optimizer.step() updates trainable parameters.",
      "Check whether relevant passages move up the ranking on unseen queries.",
      "Control over losses and trainable weights enables targeted adaptation.",
      "Activations and optimizer state use memory. An inference benchmark may suffice to compare existing models.",
      "Test on a tiny batch. With LoRA verify that frozen weights stay unchanged after a step and adapters receive gradients.",
    ],
  );
  entry(
    "hf",
    "hugging-face",
    0,
    [
      "Versionner et récupérer des modèles, tokenizers et jeux de données sur le Hub.",
      "Reproduire le résultat d’un modèle d’embeddings après une mise à jour de la branche principale.",
      "Identifiant du dépôt, hash complet du commit approuvé et liste des fichiers requis.",
      "Télécharger la révision précise avec snapshot_download et revision. Charger le tokenizer compatible et figer les dépendances.",
      "Associer à l’index le modèle, sa révision et la préparation du texte. Une révision incompatible impose de réindexer.",
      "Le cache local facilite la reproduction des expériences et évite des téléchargements répétés.",
      "Une révision figée ne garantit ni la licence, ni la qualité, ni la sûreté du code distant. Examiner les fichiers et leurs droits.",
      "Relancer sur des textes de référence dans un environnement propre et comparer les voisins, la dimension et les scores avec une tolérance documentée.",
    ],
    [
      "Version and retrieve models, tokenizers and datasets on the Hub.",
      "Reproduce an embedding benchmark after the default branch has changed.",
      "Repository ID, approved full commit hash and required files.",
      "Use snapshot_download with an explicit revision. Load the matching tokenizer and pin dependencies.",
      "Record model, revision and preprocessing with the index. Rebuild if the embedding space changes.",
      "The local cache reduces repeated downloads and makes experiments easier to repeat.",
      "A pinned revision guarantees neither license suitability, quality nor code safety. Review files and permissions.",
      "Run reference texts in a clean environment. Compare neighbors, dimensions and scores within a documented tolerance.",
    ],
  );
  entry(
    "qdr",
    "qdrant",
    1,
    [
      "Stocker et rechercher des vecteurs avec des filtres sur les métadonnées.",
      "Retrouver « résiliation » quand le client écrit « je veux arrêter » et limiter la recherche à ses contrats.",
      "Une question encodée avec le modèle de l’index. L’API déduit le tenant du lecteur authentifié.",
      "Rechercher les voisins du vecteur avec un filtre obligatoire sur tenant_id et sur la version active.",
      "Sur les cinq passages candidats, l’API vérifie à nouveau les droits et transmet les extraits admis avec leurs références.",
      "Le filtre structurel et la proximité sémantique interviennent dans une même requête.",
      "Un voisin peut être hors sujet. Une référence exacte peut justifier une recherche lexicale en complément. Le filtre ne remplace pas l’autorisation.",
      "Mesurer Recall@5 par tenant et tester un contrat retiré. Contrôler aussi les résultats mis en cache et les citations.",
    ],
    [
      "Store and search vectors with metadata filters.",
      "Match “I want to stop” to a termination clause while restricting results to the reader’s contracts.",
      "The query uses the index embedding model. The API derives the tenant from the authenticated reader.",
      "Search nearby vectors with mandatory tenant_id and active version filters.",
      "The API rechecks permissions on five candidates and passes allowed excerpts with references.",
      "One query combines structural constraints and semantic proximity.",
      "Neighbors can be irrelevant. Add lexical search for exact identifiers. A filter cannot replace authorization.",
      "Measure Recall@5 by tenant and test a revoked contract. Include cached results and citations.",
    ],
  );
  entry(
    "neoa",
    "neo4j",
    1,
    [
      "Interroger un graphe de nœuds et de relations avec Cypher.",
      "Identifier quel avenant modifie la clause de préavis du contrat A-17.",
      "Des nœuds Contrat, Clause et Avenant avec dates d’effet et références aux documents signés.",
      "Suivre les relations CONTIENT puis MODIFIÉE_PAR avec un motif Cypher limité. Filtrer sur la date et les droits.",
      "Le chemin désigne un avenant applicable. Rouvrir la source signée avant de donner le délai.",
      "Le chemin rend les dépendances explicites et auditables.",
      "Une relation absente masque un avenant. L’extraction et la maintenance du graphe ont un coût. Une jointure SQL suffit parfois.",
      "Comparer les chemins avec des contrats annotés et mesurer les liens manquants. Utiliser une recherche textuelle pour une clause sans lien fiable.",
    ],
    [
      "Query a graph of nodes and relationships using Cypher.",
      "Find the amendment that changes the notice period in contract A-17.",
      "Contract, clause and amendment nodes with effective dates and signed source references.",
      "Traverse CONTAINS and AMENDED_BY using a bounded Cypher pattern. Apply date and access constraints.",
      "The path identifies an applicable amendment. Check the signed source before quoting a period.",
      "Explicit paths make dependencies auditable.",
      "A missing edge hides an amendment. Graph extraction and upkeep cost time. A SQL join may be enough.",
      "Compare paths to annotated contracts and measure missing links. Fall back to text search for clauses without reliable links.",
    ],
  );
  entry(
    "langchain",
    "langchain",
    1,
    [
      "Composer des appels au modèle et aux outils dans un agent.",
      "Traiter un ticket dont la prochaine étape dépend de la réponse du service de commandes.",
      "Une demande de suivi et deux outils en lecture seule, chercher une commande et consulter une expédition.",
      "Le modèle propose un appel structuré. Le serveur valide l’identité et les paramètres, exécute la lecture et renvoie le résultat à la boucle.",
      "Si la commande est ambiguë, l’agent demande une précision. Sinon il peut consulter le suivi et citer la date.",
      "Les interfaces communes facilitent le remplacement d’un modèle et les tests avec des outils simulés.",
      "Une boucle variable complique la latence et le coût. Pour deux appels toujours identiques, préférer une fonction déterministe.",
      "Simuler une commande absente et un timeout. Borner les tours, les tokens et la durée. Vérifier la dernière action autorisée.",
    ],
    [
      "Compose model and tool calls in an agent.",
      "Handle a ticket whose next step depends on the order service reply.",
      "A tracking request and two read-only tools for orders and shipments.",
      "The model proposes a structured call. The server validates identity and arguments, performs the read and returns its result to the loop.",
      "For ambiguous orders the agent asks for details. Otherwise it can fetch tracking and cite a date.",
      "Common interfaces make swapping models and testing with fake tools easier.",
      "Variable loops complicate latency and cost. Use a deterministic function for a fixed pair of calls.",
      "Simulate a missing order and a timeout. Cap turns, tokens and time. Check the final authorized action.",
    ],
  );
  entry(
    "mcp.png",
    "mcp",
    1,
    [
      "Standardiser les échanges entre un client IA et des serveurs qui exposent notamment des outils.",
      "Partager la consultation des tickets entre un assistant interne et un éditeur de code.",
      "Un serveur déclare get_ticket avec un schéma d’entrée. Le client découvre les outils par tools/list.",
      "Le client envoie tools/call avec l’identifiant du ticket. Le serveur valide les arguments et vérifie le droit de lecture de cet utilisateur.",
      "Renvoyer uniquement les champs autorisés. Traiter le texte du ticket comme une donnée non fiable.",
      "Un contrat d’échange commun réduit les adaptations propres à chaque client.",
      "MCP est un protocole. Les règles métier, les droits et la confirmation des actions sensibles relèvent de l’implémentation. Une API directe suffit pour un seul client simple.",
      "Essayer un ticket accessible, un ticket interdit et des paramètres incomplets. Contrôler le refus côté serveur et l’absence de contenu sensible dans les traces.",
    ],
    [
      "Standardize exchanges between an AI client and servers exposing capabilities such as tools.",
      "Share ticket lookup between an internal assistant and a code editor.",
      "A server declares get_ticket with an input schema. The client discovers tools through tools/list.",
      "The client sends tools/call with a ticket ID. The server validates arguments and checks the caller’s permission to read that ticket.",
      "Return only allowed fields. Treat ticket text as untrusted data.",
      "A common contract reduces client-specific integration work.",
      "MCP is a protocol. Business rules, access checks and sensitive action confirmation depend on implementation. A direct API may suffice for a simple client.",
      "Test an allowed ticket, a forbidden ticket and incomplete arguments. Verify server-side denial and check traces for sensitive data.",
    ],
  );
  entry(
    "fa1",
    "fastapi",
    1,
    [
      "Exposer une API Python typée avec validation des requêtes.",
      "Donner à une application métier un point d’entrée stable vers un assistant RAG.",
      "POST /questions avec une question et un entier top_k limité de 1 à 10 dans un modèle Pydantic.",
      "Valider le corps, authentifier le lecteur et appliquer ses droits avant d’appeler la recherche avec un délai maximal.",
      "Un top_k de 20 produit par défaut une réponse 422 avec cette contrainte. Une requête valide peut renvoyer une réponse et ses sources.",
      "Le schéma génère un contrat OpenAPI et centralise la validation de forme.",
      "Un corps valide peut contenir un identifiant interdit. Une fonction async qui exécute une inférence bloquante ralentit les autres requêtes.",
      "Vérifier séparément schéma, refus d’accès et annulation. Sous charge, mesurer la latence des requêtes légères pendant une génération.",
    ],
    [
      "Expose a typed Python API with request validation.",
      "Give a business application a stable entry point to a RAG assistant.",
      "POST /questions with a question and an integer top_k constrained to 1 through 10 in a Pydantic model.",
      "Validate the body, authenticate the reader and enforce access before invoking search with a deadline.",
      "With this constraint, top_k of 20 returns 422 by default. A valid request can return an answer and sources.",
      "The schema generates an OpenAPI contract and centralizes structural validation.",
      "A valid body may contain a forbidden ID. Blocking inference in an async function slows other requests.",
      "Test schema, access denial and cancellation separately. Measure lightweight request latency under generation load.",
    ],
  );
  entry(
    "ml",
    "mlflow",
    2,
    [
      "Suivre les expériences, paramètres, métriques et artefacts par run.",
      "Décider si un nouveau reranker justifie son coût sur les demandes de support.",
      "Mêmes 200 questions annotées et même index pour les versions A et B.",
      "Enregistrer un run par version avec le hash du dataset, les paramètres, les réussites par question, la latence et le coût.",
      "Si A retrouve la bonne source sur 160 cas et B sur 170, le taux passe de 80 à 85 %. Inspecter aussi les cas perdus.",
      "La comparaison reste liée à la configuration mesurée et peut être relue lors de la mise en production.",
      "Un historique propre ne corrige pas un dataset biaisé. Les artefacts peuvent exposer des données privées.",
      "Rejouer les deux versions sur un segment rare. Vérifier les droits du stockage et tracer des identifiants pseudonymisés.",
    ],
    [
      "Track experiments, parameters, metrics and artifacts per run.",
      "Decide whether a new reranker is worth its cost on support queries.",
      "The same 200 labeled queries and index for both versions.",
      "Log one run per version with dataset hash, settings, per-query outcomes, latency and cost.",
      "If A finds the right source in 160 cases and B in 170, the rate rises from 80% to 85%. Check which cases regressed.",
      "Measurements stay tied to their configuration for release reviews.",
      "Good tracking cannot fix biased data. Artifacts may expose private records.",
      "Repeat the comparison for a rare segment. Check storage access and record pseudonymous identifiers.",
    ],
  );
  entry(
    "otel",
    "opentelemetry",
    2,
    [
      "Instrumenter les services et propager le contexte des traces distribuées.",
      "Expliquer une requête qui dure 700 ms alors que la somme des spans enfants atteint 900 ms.",
      "Un span HTTP parent démarre deux branches parallèles, recherche de 200 ms et catalogue de 300 ms.",
      "Propager le contexte aux services. Après les deux réponses, créer un span de génération de 400 ms et exporter la trace.",
      "La branche catalogue fixe le départ de la génération. Dans cet exemple, max(200, 300) + 400 vaut 700 ms.",
      "Un contexte commun relie les appels de différents services à une même requête.",
      "Un contexte perdu ou un échantillonnage partiel peut masquer un segment. Prévoir un backend pour stocker et explorer les traces.",
      "Suivre une requête synthétique de bout en bout. Contrôler les relations parent et enfant sans exporter de prompts ni de clés.",
    ],
    [
      "Instrument services and propagate distributed trace context.",
      "Explain a 700 ms request whose child spans add up to 900 ms.",
      "A parent HTTP span starts parallel search and catalog calls taking 200 ms and 300 ms.",
      "Propagate context downstream. Once both return, create a 400 ms generation span and export the trace.",
      "The catalog gates generation. In this example max(200, 300) + 400 equals 700 ms.",
      "Shared context connects calls across services to one request.",
      "Broken propagation and sampling can hide work. Plan for a backend to store and explore traces.",
      "Follow a synthetic request end to end. Check parent and child relationships without exporting prompts or keys.",
    ],
  );
  entry(
    "prometheus",
    "prometheus",
    2,
    [
      "Collecter et interroger des séries temporelles avec PromQL.",
      "Alerter quand les générations échouent durablement, même si les pods restent en vie.",
      "Un compteur de requêtes par service et résultat, avec un ensemble borné de valeurs comme ok et error.",
      "Calculer rate sur cinq minutes par série avant agrégation. Diviser le débit d’erreurs par le débit total du même périmètre.",
      "Sur un débit stable de 2 erreurs par seconde et 100 requêtes par seconde, la part d’erreurs vaut 2 %.",
      "Les agrégations et règles d’alerte suivent une tendance même quand les processus redémarrent.",
      "Un label par utilisateur ou prompt multiplie les séries. Pour comprendre une requête particulière, ouvrir sa trace.",
      "Tester absence de trafic, métriques absentes et redémarrage. Éviter d’interpréter un dénominateur nul comme un service sain.",
    ],
    [
      "Collect and query time series with PromQL.",
      "Alert on sustained generation failures even when pods stay alive.",
      "A request counter by service and outcome with bounded values such as ok and error.",
      "Compute a five-minute rate per series before aggregation. Divide error throughput by total throughput for the same scope.",
      "A steady 2 errors per second out of 100 requests per second gives a 2% error ratio.",
      "Aggregations and alert rules track trends across process restarts.",
      "User or prompt labels multiply time series. Use a trace for individual requests.",
      "Test idle traffic, missing metrics and restarts. A zero denominator cannot establish service health.",
    ],
  );
  entry(
    "kubernetes",
    "kubernetes",
    2,
    [
      "Orchestrer les workloads et limiter leurs droits sur l’API du cluster.",
      "Déployer un worker d’inférence qui ne doit pas lire les Secrets des autres applications.",
      "Un Deployment utilise un ServiceAccount dédié dans un namespace de traitement.",
      "Si le worker n’appelle jamais l’API Kubernetes, désactiver le montage automatique du token et éviter les rôles inutiles.",
      "Le conteneur peut servir le modèle sans recevoir par défaut un jeton d’accès au cluster.",
      "Les manifestes rendent l’identité et les autorisations du workload vérifiables en revue.",
      "RBAC ne filtre pas le trafic vers la base métier. Contrôler aussi les droits Cloud, le réseau et les volumes. Un service managé peut suffire.",
      "Tester les droits effectifs de l’identité et les volumes montés. Vérifier la disponibilité d’un pod prêt pendant un déploiement.",
    ],
    [
      "Orchestrate workloads and restrict their access to the cluster API.",
      "Run inference without granting a worker access to other applications’ Secrets.",
      "A Deployment uses a dedicated ServiceAccount in a processing namespace.",
      "If the worker never calls the Kubernetes API, disable automatic token mounting and avoid unnecessary roles.",
      "The container can serve the model without receiving a cluster access token by default.",
      "Manifests let reviewers inspect workload identity and permissions.",
      "RBAC does not filter database traffic. Review cloud privileges, network and volumes. A managed service may suffice.",
      "Check effective permissions and mounted volumes. Verify ready pod availability during rollout.",
    ],
  );
  entry(
    "vllm3.png",
    "vllm",
    2,
    [
      "Servir des modèles génératifs sur une infrastructure que l’équipe exploite.",
      "Absorber des demandes simultanées dont les longueurs de contexte varient.",
      "Un modèle compatible et un lot de requêtes courtes et longues, avec une limite de tokens par réponse.",
      "Le moteur ordonnance les séquences et gère le KV cache. Le serveur expose des routes compatibles avec une partie de l’API OpenAI.",
      "Un test progressif donne le débit de tokens et le délai avant le premier token pour chaque niveau de concurrence.",
      "La mutualisation du GPU peut augmenter le débit sur une charge concurrente.",
      "Le KV cache et les poids se partagent la mémoire. Une file trop longue pénalise le premier token. Vérifier modèle et fonctionnalités compatibles.",
      "Augmenter progressivement la concurrence avec le même mix de prompts. Surveiller mémoire, erreurs et p95 avant de fixer une limite d’admission.",
    ],
    [
      "Serve generative models on infrastructure your team operates.",
      "Handle simultaneous requests with varying context lengths.",
      "A supported model and a mix of short and long requests with bounded output tokens.",
      "The engine schedules sequences and manages the KV cache. Its server supports a subset of OpenAI-compatible routes.",
      "A load sweep reveals token throughput and time to first token at each concurrency level.",
      "Sharing a GPU across requests can increase throughput under concurrent load.",
      "Weights and KV cache share memory. Long queues hurt first-token latency. Check model and feature compatibility.",
      "Ramp concurrency with a fixed prompt mix. Track memory, errors and p95 before setting an admission limit.",
    ],
  );
  entry(
    "llama",
    "ollama",
    2,
    [
      "Exécuter des modèles sur une machine via une API locale.",
      "Tester un résumé avec un modèle local sur un poste de développement avant de dimensionner le service.",
      "Un modèle local installé, un court compte rendu fictif et une consigne de synthèse.",
      "Envoyer le nom du modèle, le prompt et stream=false à /api/generate sur le serveur local.",
      "Lire response et comparer load_duration au temps total entre le premier et le deuxième appel.",
      "Une API simple facilite le prototype et la comparaison de modèles compatibles.",
      "La quantification, la mémoire et le matériel influencent le résultat. Un test local ne prédit pas la capacité d’une plateforme partagée.",
      "Confirmer que le modèle et la destination sont locaux. Mesurer à froid puis à chaud avec des entrées identiques et vérifier les faits du résumé.",
    ],
    [
      "Run models on a machine through a local API.",
      "Try summarization with a local model on a development machine before sizing a service.",
      "An installed local model, a synthetic meeting note and a summarization prompt.",
      "Send model, prompt and stream=false to /api/generate on the local server.",
      "Read response and compare load_duration with total duration on the first and second calls.",
      "A small API makes prototyping and model comparisons straightforward.",
      "Quantization, memory and hardware affect results. A local benchmark cannot predict shared service capacity.",
      "Verify that the model and endpoint are local. Compare cold and warm runs with identical inputs and check summary facts.",
    ],
  );
  entry(
    "aws",
    "bedrock",
    3,
    [
      "Utiliser Knowledge Bases for Amazon Bedrock pour retrouver des sources avant génération.",
      "Une compagnie d’assurance veut expliquer les garanties du seul contrat autorisé.",
      "Le serveur déduit le tenant et la police du lecteur. Chaque extrait possède des métadonnées vérifiées.",
      "Appeler Retrieve avec un filtre compatible sur le tenant et la police. Examiner les références et les droits des résultats.",
      "N’envoyer au modèle que les passages admis. Si aucun ne fait foi, demander la référence signée.",
      "Le service gère le lien entre requête et base de connaissances. Retrieve laisse inspecter les candidats avant génération.",
      "Les filtres disponibles dépendent du stockage choisi. Une mauvaise étiquette peut exposer le mauvais passage. Le rôle IAM de l’application ne prouve pas les droits du lecteur.",
      "Retirer un accès puis rejouer la même question, cache inclus. Exiger zéro passage interdit et tracer les refus sans journaliser les contrats.",
    ],
    [
      "Use Knowledge Bases for Amazon Bedrock to retrieve sources before generation.",
      "An insurer needs to answer from the reader’s authorized policy only.",
      "The server derives tenant and policy from user identity. Each chunk has verified metadata.",
      "Call Retrieve with supported tenant and policy filters. Check references and permissions on the results.",
      "Send only authorized excerpts to the model. Ask for the signed document if the evidence is missing.",
      "The service handles knowledge base queries. Retrieve lets the application inspect candidates before generation.",
      "Filter support depends on storage. Mislabeled chunks can surface incorrectly. The app IAM role cannot establish the reader’s rights.",
      "Revoke access and repeat the query including cache hits. Require zero unauthorized excerpts and record denials without logging policies.",
    ],
  );
  entry(
    "azure",
    "azure-ai-search",
    3,
    [
      "Combiner recherche textuelle et vectorielle dans un index managé.",
      "Retrouver la clause CR-42 malgré une formulation très proche dans CR-24.",
      "Une requête avec le code exact, un vecteur de la question et des restrictions de lecture.",
      "Combiner les listes de résultats par Reciprocal Rank Fusion. À poids égaux, chaque rang r apporte 1 / (k + r).",
      "Avec k = 60 et des rangs 1 et 2, CR-42 obtient environ 0,03252. Vérifier la référence et la version signée.",
      "Le signal lexical aide sur les codes précis et les vecteurs aident sur les paraphrases.",
      "Le score RRF dépend des listes. Un seuil appris sur une seule configuration peut devenir trompeur après ajout d’une requête vectorielle.",
      "Comparer texte seul, vecteurs seuls et hybride avec les mêmes droits. Mesurer les références exactes et les paraphrases séparément.",
    ],
    [
      "Combine text and vector retrieval in a managed search index.",
      "Find clause CR-42 even though CR-24 uses similar wording.",
      "An exact identifier, a query vector and access restrictions.",
      "Combine ranked lists using Reciprocal Rank Fusion. At equal weights each rank r contributes 1 / (k + r).",
      "With k = 60 and ranks 1 and 2, CR-42 scores about 0.03252. Verify the signed reference and version.",
      "Lexical matching helps precise codes while vectors handle paraphrases.",
      "RRF scores depend on the lists. Adding another vector query can invalidate an existing threshold.",
      "Compare text, vector and hybrid runs under identical permissions. Score exact references separately from paraphrases.",
    ],
  );
  entry(
    "gcp",
    "gemini",
    3,
    [
      "Appeler un modèle Gemini managé pour résumer des documents sur Google Cloud.",
      "Traiter un lot du matin sans bloquer les questions interactives.",
      "Un worker Cloud Run consomme une file de résumés avec une identité de service dédiée.",
      "Limiter la concurrence avant l’appel. En cas de 429 transitoire, contrôler la capacité et espacer les tentatives rejouables dans le budget restant.",
      "Si le délai proposé vaut 410 ms pour 300 ms restantes, remettre le lot en attente et respecter la limite globale de tentatives.",
      "L’application délègue l’inférence et peut découpler le traitement des lots de l’API utilisateur.",
      "Les quotas, la capacité disponible et le coût par token restent contraignants. Des retries simultanés peuvent amplifier le pic.",
      "Injecter des réponses simulées 429 et suivre les appels par demande, le p95 interactif et le coût par résumé réussi.",
    ],
    [
      "Call a managed Gemini model to summarize documents on Google Cloud.",
      "Process a morning batch while keeping interactive traffic responsive.",
      "A Cloud Run worker consumes a summary queue with a dedicated service identity.",
      "Limit concurrency before calling the model. For transient 429s, check capacity and space safe retries within the remaining budget.",
      "If the next delay is 410 ms with 300 ms left, defer the batch and preserve the overall attempt limit.",
      "Managed inference lets the app decouple batch processing from the user API.",
      "Quotas, available capacity and token cost still matter. Synchronized retries can amplify spikes.",
      "Inject simulated 429 responses and monitor calls per request, interactive p95 and cost per successful summary.",
    ],
  );
  entry(
    "litellm",
    "litellm",
    2,
    [
      "LiteLLM aide une application à appeler des modèles de plusieurs fournisseurs. Le SDK est une bibliothèque intégrée au code Python. L’AI Gateway est un service intermédiaire que plusieurs applications peuvent partager pour contrôler les accès et choisir où envoyer les demandes.",
      "Partager des modèles entre une application de support et un service de résumé sans distribuer les clés fournisseur.",
      "Le support envoie un nom logique de modèle (alias) et une clé d’accès délivrée par la gateway (virtual key). Un lot de résumés vient de saturer sa propre limite. Les équipes disposent de plafonds distincts.",
      "Le proxy contrôle la clé du support et son budget. Le Router choisit une cible autorisée. En cas de panne, l’application vérifie si une reprise compatible tient dans le délai.",
      "Compare les tentatives fournisseur aux demandes métier. Une erreur de quota du lot ne doit pas consommer la limite du support. Une saturation du fournisseur partagé peut encore les affecter tous deux.",
      "Une interface commune facilite les changements de fournisseur et la répartition des coûts. Une application isolée peut démarrer avec le SDK seul.",
      "Une API commune ne garantit ni les mêmes capacités ni les mêmes résultats. Une gateway partagée concentre le risque de panne et doit être dimensionnée et surveillée.",
      "Teste cible indisponible, clé révoquée, quota local, bascule interdite et flux interrompu. Observe les tentatives, les réponses utiles et leur coût.",
    ],
    [
      "LiteLLM helps applications call models from different providers. The SDK is a library you use inside Python code. The AI Gateway is a shared service that can control access and decide where to send requests.",
      "Share models across a support application and a summarization service without distributing provider credentials.",
      "Support sends a logical model name (alias) and an access key issued by the gateway (virtual key). A batch job just hit its own limit. The teams have separate caps.",
      "The proxy checks the support key and budget. The Router selects a permitted deployment. On failure the app checks whether a compatible recovery fits the remaining time.",
      "Compare provider attempts with business requests. The batch limit should not consume the support allowance. Saturation at a shared provider can still affect both.",
      "A common interface simplifies switching providers and attributing costs. A single application can start with the SDK alone.",
      "A common API cannot guarantee equivalent features or outputs. A shared gateway concentrates availability risk and needs monitoring and capacity planning.",
      "Test an unavailable deployment, revoked key, local limit, blocked failover and interrupted stream. Track attempts, useful replies and cost.",
    ],
  );
  const roles = [
      [
        "Filtrer les passages par tenant",
        "Figer l’encodeur des passages",
        "Relier clauses et avenants",
      ],
      [
        "Comparer deux runs RAG",
        "Versionner le jeu de référence",
        "Tracer chaque appel évalué",
      ],
      [
        "Orchestrer les appels",
        "Décrire les outils disponibles",
        "Valider les requêtes HTTP",
      ],
      [
        "Tester une baseline sans fuite",
        "Contrôler les jointures",
        "Centrer les features",
      ],
      [
        "Calculer les gradients",
        "Charger un tokenizer précis",
        "Examiner les erreurs par classe",
      ],
      [
        "Reproduire le modèle de base",
        "Mettre à jour les adaptateurs",
        "Suivre la loss de validation",
      ],
      [
        "Mesurer le débit concurrent",
        "Tester un modèle local",
        "Profiler les allocations",
      ],
      [
        "Délimiter les outils autorisés",
        "Limiter les droits du worker",
        "Auditer sans exposer de secrets",
      ],
      [
        "Retrouver le chemin critique",
        "Alerter sur les erreurs",
        "Relier une régression au run",
      ],
    ],
    rolesEN = [
      [
        "Filter chunks by tenant",
        "Pin the embedding model",
        "Link clauses and amendments",
      ],
      [
        "Compare RAG runs",
        "Version the benchmark",
        "Trace each evaluated call",
      ],
      [
        "Orchestrate calls",
        "Describe available tools",
        "Validate HTTP requests",
      ],
      [
        "Test a leakage-free baseline",
        "Check join cardinality",
        "Center features",
      ],
      [
        "Compute gradients",
        "Load a specific tokenizer",
        "Review errors by class",
      ],
      ["Reproduce the base model", "Update adapters", "Track validation loss"],
      [
        "Measure concurrent throughput",
        "Test a local model",
        "Profile allocations",
      ],
      [
        "Scope authorized tools",
        "Limit worker permissions",
        "Audit without leaking secrets",
      ],
      [
        "Identify the critical path",
        "Alert on errors",
        "Trace a regression to a run",
      ],
    ];
  const title = tr("Guide des outils", "Tool guide"),
    get = (id) => items.find((t) => t.id === id),
    byKey = (key) => items.find((t) => t.key === key);
  const href = (t) => "#tools/" + t.id;
  const badge = (t) =>
    `<img class="vendorMark" alt="" width="58" height="48" src="${t.src}">`;
  function moduleLinks(i, tiny) {
    return course[i].logos
      .map((key, j) => {
        const t = byKey(key),
          desc = tr(roles, rolesEN)[i][j];
        return `<a class="${tiny ? "logoHit" : "tool"}" href="${href(t)}" title="${t.name} · ${desc}" aria-label="${t.name} · ${desc}">${logo(key)}${tiny ? "" : `<span><b>${t.name}</b><small>${desc}</small></span>${I("chev", 15)}`}</a>`;
      })
      .join("");
  }
  function keywords(t) {
    return [
      t.name,
      t.role,
      t.when,
      groups[t.group],
      t.operation,
      t.limit,
      ...Workbenches[t.id].steps.map((s) => s.label + " " + s.reason),
      ...(t.id === "litellm"
        ? gatewayTopics.flatMap((g) =>
            g.topics.map((s) => s.title + " " + s.body),
          )
        : []),
    ].join(" ");
  }
  function search() {
    return items.map((t) => [t.name, title, "tools/" + t.id, keywords(t)]);
  }
  const back = () => `<a class="link" href="#tools">${I("back")}${title}</a>`;
  function catalog() {
    main.innerHTML =
      intro(
        title,
        tr(
          "Choisis un problème à résoudre. Suis la donnée, compare les options et vérifie le résultat.",
          "Start with a problem. Follow the data, compare options and check the outcome.",
        ),
      ) +
      Architecture.progress() +
      `<a href="#tools/litellm" class="gatewayStart">${badge(get("litellm"))}<span><b>LiteLLM · AI Gateway</b><small>${tr("6 chapitres, 24 sujets et un simulateur de bascule", "6 chapters, 24 topics and a failover simulator")}</small></span>${I("arrow", 20)}</a><div class="toolFilter">${field("toolQuery", tr("Chercher un outil ou un usage", "Search by tool or use case"), "")}<a class="btn" href="#compare">${I("layers")}${tr("Comparer deux outils", "Compare two tools")}</a></div><div id="toolList"></div>`;
    function filter() {
      const q = fold($("#toolQuery").value);
      const found = items.filter((t) => fold(keywords(t)).includes(q));
      $("#toolList").innerHTML =
        `<small role="status">${found.length} / ${items.length}</small>` +
        (found.length
          ? groups
              .map((label, j) => {
                const rows = found.filter((t) => t.group === j);
                return rows.length
                  ? `<section class="toolSection"><h2>${label}</h2><div class="learnGrid">${rows.map((t) => `<a class="toolCard" href="${href(t)}"><div>${badge(t)}<b>${t.name}</b>${state.toolPass.includes(t.id) ? I("check", 16) : I("chev", 16)}</div><p>${t.role}</p><small>${t.when}</small></a>`).join("")}</div></section>`
                  : "";
              })
              .join("")
          : empty(tr("Aucun outil trouvé", "No matching tools")));
    }
    $("#toolQuery").oninput = filter;
    filter();
  }
  const labels = [
    tr("Situation", "Scenario"),
    tr("Atout", "Strength"),
    tr("Limite", "Trade-off"),
    tr("Contrôle en production", "Production check"),
  ];
  const ref = (t) =>
    `<a href="${t.source}" class="source" rel="noopener noreferrer" target="_blank">${tr("Documentation officielle", "Official documentation")} · ${t.name}${I("external", 17)}</a>`;
  function review(t, pair = false) {
    return [t.when, t.benefit, t.limit, t.check]
      .map((p, i) =>
        !pair && !i ? "" : `<div><h3>${labels[i]}</h3><p>${p}</p></div>`,
      )
      .join("");
  }
  function compare(key) {
    const initial = get(key) || get("qdrant");
    const label = tr("Comparer deux outils", "Compare two tools");
    main.innerHTML =
      back() +
      intro(
        label,
        tr(
          "Compare les usages et les limites. Certains outils interviennent à des étapes complémentaires.",
          "Compare use cases and constraints. Some tools serve complementary stages.",
        ),
      ) +
      `<div class="toolPair">${[initial, items.find((t) => t.group === initial.group && t !== initial)].map((t, j) => `<section class="panel"><label class="over" for="compare${j}">${tr("Outil", "Tool")} ${j + 1}</label><select id="compare${j}">${items.map((x) => `<option value="${x.id}" ${t === x ? "selected" : ""}>${x.name}</option>`).join("")}</select><article></article></section>`).join("")}</div>`;
    const selects = [...main.querySelectorAll("select")];
    function update() {
      selects.forEach((s, j) => {
        const t = get(s.value);
        for (const opt of s.options)
          opt.disabled = opt.value === selects[1 - j].value;
        s.nextElementSibling.innerHTML = `<a class="toolBrand" href="${href(t)}">${badge(t)}<b>${t.name}</b>${I("arrow", 17)}</a><p>${t.role}</p>${review(t, true)}${ref(t)}`;
      });
    }
    selects.forEach((s) => (s.onchange = update));
    update();
    return label;
  }
  function view(id) {
    const t = get(id);
    if (!t) {
      catalog();
      return title;
    }
    const steps = [
      tr("Entrée", "Input"),
      tr("Traitement", "Processing"),
      tr("Résultat", "Outcome"),
    ];
    const links = course.flatMap((m, i) =>
      m.logos.includes(t.key)
        ? [
            `<a class="link" href="#module/${i}">${m.title}${I("arrow", 16)}</a>`,
          ]
        : [],
    );
    if (t.id === "litellm") {
      const flow = Connections.cases.findIndex((c) =>
        c.chain.some(([key]) => key === t.key),
      );
      links.push(
        `<a class="link" href="#systems/${flow}">${tr("Orchestration et autorisations", "Orchestration and permissions")}</a>`,
      );
    }
    if (t.group === 3)
      links.push(
        `<a class="link" href="#cloud/${t.key}">${tr("Résoudre le cas Cloud", "Solve the cloud case")}${I("arrow")}</a>`,
      );
    main.innerHTML = `<div class="row">${back()}<a class="link" href="#compare/${t.id}">${I("layers")}${tr("Comparer", "Compare")}</a></div>
<div class="toolHead">${badge(t)}<div><div class="over">${groups[t.group]}</div><h1>${t.name}</h1><p>${t.role}</p></div></div>
<section class="panel toolWalk"><div class="over">${tr("Cas pratique", "Case study")}</div><h2>${t.when}</h2>
<div class="processFlow">${steps.map((s, i) => `<button aria-controls="toolOutcome"><b>0${i + 1}</b>${s}${i < 2 ? I("arrow", 18) : I("check", 18)}</button>`).join("")}</div>
<div id="toolOutcome" aria-live="polite"></div><small>${tr("Sélectionne une étape pour suivre les données de ce scénario fictif.", "Select a stage to follow the data through this illustrative scenario.")}</small></section>
<div class="learnGrid toolReview">${review(t)}</div>
<div class="panel"><h2>${tr("Mise en pratique", "Put it to work")}</h2><div class="studyLinks">${links.join("")}</div>${ref(t)}</div>`;
    const stepsUI = main.querySelectorAll(".processFlow button");
    function show(i) {
      stepsUI.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
      $("#toolOutcome").innerHTML =
        `<p>${[t.input, t.operation, t.result][i]}</p>`;
    }
    stepsUI.forEach((b, i) => (b.onclick = () => show(i)));
    show(0);
    Architecture.tool(t);
    return t.name;
  }
  return { items, get, byKey, moduleLinks, view, compare, search, title };
})();
