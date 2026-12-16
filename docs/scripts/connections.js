// Curated sources. The local illustrations are independent from the fictional exercises.
const Connections = (() => {
  const T = tr;
  const figures = [
    [
      "litellm",
      "litellm",
      null,
      "LiteLLM · Virtual Keys",
      "https://docs.litellm.ai/docs/proxy/ui",
      "Repère Team et Spend / Budget. Un statut actif ne prouve pas qu’une clé est limitée au bon modèle. Vérifie aussi les modèles autorisés, les plafonds et l’expiration.",
      "Find Team and Spend / Budget. Active status alone cannot establish that a key is restricted to the intended model. Check allowed models, caps and expiry.",
    ],
    [
      "aws",
      "aws",
      0,
      "Amazon Bedrock · Knowledge Bases",
      "https://github.com/aws-samples/bedrock-kb-rag-workshop/blob/main/blog_post.md",
      "Repère la source et son état dans Data sources. Une synchronisation réussie ne valide ni les filtres par client ni la pertinence des résultats.",
      "Read the status in Data sources. A successful sync alone tells you nothing about tenant filtering or retrieval quality.",
    ],
    [
      "azure",
      "azure",
      1,
      "Azure AI Search · Search explorer",
      "https://learn.microsoft.com/en-us/azure/search/search-explorer",
      "Compare le texte de la requête et le champ renvoyé. Le score surligné concerne ici une recherche textuelle. Ne le compare pas directement à un score RRF.",
      "Compare the query with the returned field. The highlighted score belongs to a text query. Do not compare it directly with an RRF score.",
    ],
    [
      "gcp",
      "gcpB",
      0,
      "Google Cloud · Vertex AI Studio",
      "https://codelabs.developers.google.com/2025-gcloud-intro?hl=en",
      "Localise le point de départ d’un prompt et le projet actif. Pour reproduire un test, note aussi le modèle, la région et les paramètres choisis.",
      "Find the prompt entry point and the active project. To reproduce a test, record the model, region and settings as well.",
    ],
    [
      "ml",
      "ml",
      1,
      "MLflow Tracking",
      "https://mlflow.org/docs/latest/ml/tracking/",
      "Suis la courbe au fil des étapes. Avant de retenir le point le plus bas, identifie la métrique, son sens d’optimisation et le jeu utilisé.",
      "Follow the curve across steps. Before choosing its lowest point, check the metric, whether lower is better and the dataset used.",
    ],
    [
      "jup3",
      "ju",
      1,
      "JupyterLab",
      "https://jupyterlab.readthedocs.io/en/stable/user/notebook.html",
      "Distingue la cellule qui lit le CSV du tableau produit. Redémarre le kernel puis relance toutes les cellules pour révéler les dépendances cachées.",
      "Distinguish the CSV cell from its table output. Restart the kernel and run all cells to reveal hidden dependencies.",
    ],
    [
      "llama",
      "ol",
      0,
      "Ollama",
      "https://ollama.com/blog/new-app",
      "Repère le sélecteur de modèle. Avant de comparer deux réponses, vérifie le tag et le digest réellement téléchargés sur chaque machine.",
      "Locate the model picker. Before comparing responses, check which tag and digest each machine actually downloaded.",
    ],
    [
      "qdr",
      "qdr",
      0,
      "Qdrant · Web UI",
      "https://qdrant.tech/documentation/web-ui/",
      "À gauche, lis la requête de création. À droite, distingue le résultat de l’opération des points qui seront indexés. Vérifie la dimension avant le premier import.",
      "Read the creation request on the left. The result on the right reports the operation. Check vector dimensions before importing points.",
    ],
    [
      "langchain",
      "lang3",
      0,
      "LangGraph Studio",
      "https://www.langchain.com/blog/langgraph-studio-the-first-agent-ide",
      "Suis l’arête qui ramène l’action à l’agent. Dans un agent LangChain orchestré par LangGraph, où limiterais-tu le nombre d’itérations ?",
      "Trace the edge from the action back to the agent. For a LangChain agent running on LangGraph, where would you cap iterations?",
    ],
    [
      "langchain",
      "lang5",
      1,
      "LangSmith",
      "https://docs.langchain.com/langsmith/observability-quickstart",
      "Compare l’entrée et la sortie de cette trace. Dans un environnement autorisé, cherche la première étape où une information incorrecte apparaît. Masque les données sensibles avant l’export.",
      "Compare this trace’s input and output. In an approved environment, locate the first step introducing an error. Redact sensitive data before exporting.",
    ],
    [
      "ptl",
      "pt",
      1,
      "PyTorch · TensorBoard",
      "https://docs.pytorch.org/tutorials/recipes/recipes/tensorboard_with_pytorch.html",
      "Observe la loss en fonction des étapes. La baisse de la loss d’entraînement doit être confrontée à une mesure sur des exemples indépendants.",
      "Track loss by step. Compare falling training loss with a metric on independent examples before concluding that the model generalizes.",
    ],
    [
      "kubernetes",
      "k8",
      0,
      "Kubernetes Dashboard",
      "https://kubernetes.io/docs/tasks/access-application-cluster/web-ui-dashboard/",
      "Vue historique du Dashboard. Compare les ressources agrégées avec les lignes des pods. Un pod Running peut être exclu du trafic si sa readiness probe échoue.",
      "Historical Dashboard view. Compare aggregate resources with the pod rows. A Running pod may be excluded from traffic if its readiness probe fails.",
    ],
    [
      "otel",
      "otel",
      1,
      "OpenTelemetry · Grafana Explore",
      "https://grafana.com/docs/grafana/latest/visualizations/explore/trace-integration/",
      "Dans cette vue Grafana, repère les spans qui se chevauchent. OpenTelemetry transporte le contexte. Le stockage des traces et leur affichage sont des fonctions distinctes.",
      "Find the overlapping spans in Grafana. OpenTelemetry propagates context. Storing and viewing traces are separate concerns.",
    ],
    [
      "prometheus",
      "pr2",
      1,
      "Prometheus · CPU",
      "https://prometheus.io/blog/2024/11/14/prometheus-3-0/",
      "Compare les séries sur la même fenêtre. Cette figure illustre un benchmark de versions de Prometheus. Les rapports mesurés dépendent de la charge testée.",
      "Compare the series over the same window. This benchmark compares Prometheus versions. Ratios depend on the workload tested.",
    ],
    [
      "hf",
      "hf",
      0,
      "Hugging Face Hub",
      "https://huggingface.co/docs/hub/model-cards",
      "Remonte de l’adapter au modèle de base. Conserve les identifiants de révision des deux dépôts pour reconstruire exactement cette paire.",
      "Follow the adapter link back to its base model. Save both repository revisions to rebuild the same pair.",
    ],
    [
      "num1",
      "np",
      0,
      "NumPy · broadcasting",
      "https://numpy.org/doc/stable/user/basics.broadcasting.html",
      "Compare les dimensions de droite. Pour (4, 3) et (4,), 3 et 4 sont incompatibles. Un vecteur de forme (4, 1) ajoute une valeur par ligne.",
      "Compare the trailing dimensions. For (4, 3) and (4,), 3 and 4 are incompatible. A vector shaped (4, 1) adds one value per row.",
    ],
    [
      "panda1",
      "pd",
      0,
      "pandas · merge",
      "https://pandas.pydata.org/docs/user_guide/merging.html",
      "La clé 2 est présente deux fois à gauche et trois fois à droite. Chaque paire produit une ligne, soit six lignes pour cette seule clé.",
      "Key 2 occurs twice on the left and three times on the right. Every pair creates a row, giving six rows for that key alone.",
    ],
    [
      "fa1",
      "fast",
      0,
      "FastAPI · Swagger UI",
      "https://fastapi.tiangolo.com/tutorial/first-steps/",
      "Observe la route, ses paramètres et le code de réponse. Le schéma décrit le contrat attendu. Il reste à vérifier les permissions et erreurs avec des tests.",
      "Inspect the route, parameters and response status. The schema describes the contract. Test permissions and errors separately.",
    ],
    [
      "learn",
      "sk",
      1,
      "scikit-learn · decision threshold",
      "https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html",
      "Compare les points de fonctionnement sur les courbes et le gain par seuil. Un autre coût d’erreur peut déplacer le meilleur seuil sans réentraîner le classifieur.",
      "Compare operating points on the curves with gain by threshold. Different error costs can shift the best threshold without retraining the classifier.",
    ],
    [
      "neoa",
      "neo",
      0,
      "Neo4j Browser",
      "https://neo4j.com/docs/browser/visual-tour/",
      "Distingue les nœuds, les relations et le panneau de propriétés. Le sens d’une flèche dépend du type de relation défini par le modèle de données.",
      "Locate nodes, relationships and the properties panel. Read arrow direction in the context of the specific relationship type.",
    ],
    [
      "mcp.png",
      "mc",
      1,
      "MCP Inspector",
      "https://github.com/modelcontextprotocol/inspector/tree/v1/main",
      "Repère la liste des tools et les champs d’entrée. L’inspection décrit ce que le serveur propose. Chaque appel doit encore être autorisé côté serveur.",
      "Find the tool list and input fields. Inspection describes what a server offers. Each call still needs server-side authorization.",
    ],
    [
      "vllm3.png",
      "vllm",
      0,
      "vLLM · preemption",
      "https://docs.vllm.ai/en/stable/design/metrics/",
      "Repère l’interruption du decode et le retour en file. Une requête peut attendre après son premier token. Mesure aussi les intervalles entre tokens.",
      "Locate the interrupted decode and return to the queue. A request can wait after its first token. Measure inter-token gaps as well.",
    ],
  ].map(([key, id, pack, name, href, fr, en]) => ({
    key,
    id,
    pack,
    name,
    href,
    note: T(fr, en),
  }));
  const title = T("Architectures en pratique", "Architecture in practice");
  const cases = [
    {
      title: T("Le score trop parfait", "The suspiciously high score"),
      brief: T(
        "Une banque évalue le risque d’impayé chez de nouveaux clients. Après une jointure, l’AUC passe de 0,74 à 0,96. Des dossiers du même client apparaissent dans le train et le test.",
        "A bank estimates default risk for new customers. After a join, AUC jumps from 0.74 to 0.96. Records from the same customer appear in both train and test.",
      ),
      chain: [
        [
          "jup3",
          "CSV",
          T(
            "Fixe l’instant de prédiction à la signature. Dans un kernel vierge, charge l’instantané daté et compte dossiers et clients distincts.",
            "Set prediction time to the signature date. Load the dated snapshot in a clean kernel and count cases and distinct customers.",
          ),
        ],
        [
          "panda1",
          "customer_id",
          T(
            "Avec merge(validate='many_to_one'), vérifie que la table de référence possède une ligne par client. Rejette les clés nulles et recherche les clients sans correspondance.",
            "Use merge(validate='many_to_one') to enforce one reference row per customer. Reject null keys and look for unmatched customers.",
          ),
        ],
        [
          "num1",
          "X · y",
          T(
            "Aligne les features X et la cible y sur les mêmes identifiants avant conversion. Vérifie que X est de forme (n, p) et y de forme (n,). Exclue du modèle, la clé client définit les groupes.",
            "Align features X and labels y by ID before conversion. Check for shapes (n, p) and (n,). Keep customer IDs as groups outside the feature matrix.",
          ),
        ],
        [
          "learn",
          "GroupKFold",
          T(
            "Réserve des clients pour le test final. Sur le reste, utilise GroupKFold et ajuste les transformations dans un Pipeline à chaque fold. Pour anticiper le futur, impose aussi un découpage temporel adapté.",
            "Reserve customers for a final test. On the rest, use GroupKFold and fit transformations inside a Pipeline per fold. When forecasting, also design a time-aware split.",
          ),
        ],
      ],
      question: T(
        "L’AUC baisse après correction. Quelle mesure présenter ?",
        "AUC drops after the fix. Which number do you present?",
      ),
      answers: T(
        [
          "Le meilleur score historique",
          "L’AUC du test isolé, avec son incertitude",
          "La moyenne des deux scores",
        ],
        [
          "The best historical score",
          "Held-out AUC with uncertainty",
          "The average of both scores",
        ],
      ),
      answer: 1,
      why: T(
        "Des clients communs rendent l’ancienne mesure optimiste. Mesure aussi le coût du seuil retenu et la calibration sur la population cible.",
        "Customer overlap can inflate the old score. Check the operating threshold’s cost and calibration on the target population too.",
      ),
      source: [
        "GroupKFold",
        "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html",
      ],
      film: "threshold",
      cloud: "gcp",
      variant: T(
        "Sur Vertex AI, conserve aussi la référence de l’instantané de données avec le job.",
        "On Vertex AI, keep the dataset snapshot reference with the job.",
      ),
    },
    {
      title: T("Reconstruire le modèle livré", "Rebuild the shipped model"),
      brief: T(
        "Une équipe adapte un modèle au tri de tickets. Le run de validation passe, puis le service classe tous les tickets courts dans la même catégorie. Quel composant a changé ?",
        "A team tunes a model to route tickets. Validation passes but the service sends all short tickets to the same queue. Which component changed?",
      ),
      chain: [
        [
          "hf",
          "revision",
          T(
            "Épingle la révision du modèle de base et du tokenizer. Vérifie licence, empreintes et origine des fichiers avant chargement. Évite d’activer l’exécution de code distant.",
            "Pin the base model and tokenizer revisions. Verify license, provenance and file hashes before loading. Avoid enabling remote code execution.",
          ),
        ],
        [
          "ptl",
          "adapter",
          T(
            "Avec PyTorch et PEFT, entraîne les matrices LoRA sur le train. Enregistre le rang, les couches ciblées et le template du prompt. Passe en mode eval pour mesurer les sorties.",
            "Train LoRA matrices with PyTorch and PEFT on the training data. Record rank, target layers and prompt template. Switch to eval mode to measure outputs.",
          ),
        ],
        [
          "ml",
          "run_id",
          T(
            "Dans MLflow, associe au run le manifeste, l’adapter et les scores par catégorie. Recharge les artefacts en environnement propre et rejoue les tickets de référence avant promotion.",
            "Log the manifest, adapter and per-category scores to an MLflow run. Reload artifacts in a clean environment and replay reference tickets before promotion.",
          ),
        ],
      ],
      question: T(
        "La révision du modèle a changé pendant le déploiement. Que faire ?",
        "The base revision changed during deployment. What now?",
      ),
      answers: T(
        [
          "Restaurer la paire validée et rejouer les tests",
          "Augmenter le rang LoRA",
          "Réentraîner sur le test",
        ],
        [
          "Restore the validated pair and rerun checks",
          "Raise the LoRA rank",
          "Train on the test set",
        ],
      ),
      answer: 0,
      why: T(
        "L’adapter dépend du modèle de base. Compare d’abord les tokens puis les logits avec une tolérance documentée. Isole une différence à la fois.",
        "The adapter depends on the base model. Compare tokens first, then logits with a documented tolerance. Isolate one difference at a time.",
      ),
      source: [
        "PEFT",
        "https://huggingface.co/docs/peft/developer_guides/checkpoint",
      ],
      film: "lora",
      cloud: "aws",
      variant: T(
        "Pour un modèle hébergé par un fournisseur, journalise la version exposée et les paramètres disponibles. Vérifie séparément sa compatibilité avec les adapters.",
        "For a provider-hosted model, log its exposed version and settings. Check adapter support separately.",
      ),
    },
    {
      title: T("La clause qui a changé", "The superseded clause"),
      brief: T(
        "Un portail juridique cite un ancien tarif. La recherche retrouve le bon sujet, mais un avenant signé hier remplace le passage. Il faut conserver une preuve consultable par le lecteur.",
        "A legal portal quotes an old price. Retrieval finds the right topic but yesterday’s amendment supersedes the clause. Keep evidence the reader can actually open.",
      ),
      chain: [
        [
          "fa1",
          "principal",
          T(
            "FastAPI valide la requête. Une dépendance serveur vérifie l’identité puis résout les droits et la date d’effet. Ignore toute portée revendiquée dans le prompt.",
            "FastAPI validates the request. A server dependency verifies identity, then resolves access and effective date. Ignore scope claimed inside the prompt.",
          ),
        ],
        [
          "hf",
          "embedding",
          T(
            "Charge l’encodeur référencé sur le Hub. Garde la même révision et le prétraitement prévu pour requête et document. Un changement d’espace vectoriel exige une réindexation.",
            "Load the encoder pinned on the Hub. Keep the same revision and the intended query and document preprocessing. Reindex when the embedding space changes.",
          ),
        ],
        [
          "qdr",
          "top k",
          T(
            "Envoie le vecteur et le filtre d’accès à Qdrant. Récupère les identifiants de clauses autorisées avec leur version. Si le filtre ne peut pas être appliqué, arrête la recherche.",
            "Send a vector plus the access filter to Qdrant. Retrieve permitted clause IDs and versions. Stop retrieval if filtering cannot be applied.",
          ),
        ],
        [
          "neoa",
          "SUPERSEDES",
          T(
            "Dans Neo4j, suis les avenants autorisés à la date visée. Vérifie la signature et les droits sur la version finale avant lecture. En cas de conflit, demande une revue.",
            "Use Neo4j to follow authorized amendments at the target date. Verify signature and permission on the final version before reading it. Escalate conflicts for review.",
          ),
        ],
      ],
      question: T(
        "Le graphe indique une version plus récente, encore absente de l’index. Que renvoyer ?",
        "A newer version exists in the graph but is missing from the index. What should the service return?",
      ),
      answers: T(
        [
          "Le passage au meilleur score",
          "L’ancien prix sans citation",
          "Une réponse différée avec contrôle de synchronisation",
        ],
        [
          "The highest scoring passage",
          "The old price with no citation",
          "Defer the answer and check synchronization",
        ],
      ),
      answer: 2,
      why: T(
        "Une similarité élevée ne garantit pas la validité juridique. Réconcilie les identifiants et versions entre systèmes puis teste à nouveau les droits avant toute citation.",
        "High similarity cannot establish legal validity. Reconcile IDs and versions across systems and check permissions again before citing.",
      ),
      source: [
        "Qdrant",
        "https://qdrant.tech/documentation/concepts/filtering/",
      ],
      film: "azure",
      cloud: "azure",
      variant: T(
        "Azure AI Search peut combiner recherche textuelle et vectorielle. Garde la résolution des versions et le contrôle d’accès explicites.",
        "Azure AI Search can combine lexical and vector search. Keep version resolution and authorization explicit.",
      ),
    },
    {
      title: T("Un remboursement, deux appels", "One refund, two calls"),
      brief: T(
        "Un agent de support déclenche un remboursement. Le client voit un timeout et renvoie le message. L’équipe doit déterminer si le premier ordre a abouti avant de reprendre.",
        "A support agent requests a refund. The customer sees a timeout and repeats the message. The team must establish whether the first request succeeded before proceeding.",
      ),
      chain: [
        [
          "litellm",
          "model",
          T(
            "La gateway choisit le modèle autorisé pour le support et enregistre la tentative d’inférence. Son éventuel retry ne doit jamais provoquer une nouvelle écriture dans le système de remboursement.",
            "The gateway selects the approved support model and records the inference attempt. An inference retry must never trigger another write in the refund system.",
          ),
        ],
        [
          "langchain",
          "intent",
          T(
            "L’agent propose une action structurée. Le workflow conserve un identifiant métier stable, un budget de tentatives et une étape d’approbation pour ce montant.",
            "The agent proposes a structured action. The workflow retains a stable business ID, a retry budget and an approval step for this amount.",
          ),
        ],
        [
          "mcp.png",
          "tools/call",
          T(
            "Le client MCP sélectionne un serveur autorisé et valide les arguments selon le schéma. L’approbation est liée aux paramètres exacts. Un nouvel appel MCP peut viser la même opération métier.",
            "The MCP client selects an approved server and validates arguments against the schema. Approval covers the exact parameters. A new MCP call may refer to the same business operation.",
          ),
        ],
        [
          "fa1",
          "operation_id",
          T(
            "Le serveur MCP appelle l’API métier. FastAPI vérifie identité, droits et montant. Une transaction réserve la clé avec une empreinte de la demande. Le prestataire reçoit une clé stable si son contrat le permet.",
            "The MCP server calls a business API. FastAPI checks identity, permissions and amount. A transaction reserves the key and request fingerprint. Send a stable key to the provider when supported.",
          ),
        ],
        [
          "otel",
          "trace_id",
          T(
            "Propage le contexte entre services. Compare le statut de la demande au journal métier et au reçu du prestataire. Une trace échantillonnée peut manquer. N’y stocke aucun secret.",
            "Propagate context across services. Compare status with the business ledger and provider receipt. A sampled trace may be missing. Keep secrets out of telemetry.",
          ),
        ],
      ],
      question: T(
        "Le prestataire ne confirme ni succès ni échec. Quelle transition choisir ?",
        "The provider confirms neither success nor failure. Which transition is safe?",
      ),
      answers: T(
        [
          "Relancer avec une nouvelle clé",
          "Laisser en attente et réconcilier",
          "Considérer le timeout comme un refus",
        ],
        [
          "Retry with a new key",
          "Keep pending and reconcile",
          "Treat the timeout as rejection",
        ],
      ),
      answer: 1,
      why: T(
        "Un timeout décrit ce que l’appelant a observé. Consulte la référence du prestataire ou fais vérifier l’opération. Refuse toute réutilisation de la clé avec des paramètres différents.",
        "A timeout describes what the caller observed. Look up the provider reference or request manual review. Reject key reuse with different parameters.",
      ),
      source: [
        "MCP",
        "https://modelcontextprotocol.io/specification/latest/server/tools",
      ],
      film: "retry",
      cloud: "aws",
      variant: T(
        "Le rôle IAM qui appelle Bedrock et l’autorisation métier de rembourser un client répondent à deux questions différentes.",
        "The IAM role calling Bedrock and permission to refund a customer answer different questions.",
      ),
    },
    {
      title: T("Le treizième utilisateur", "The thirteenth user"),
      brief: T(
        "Une démo locale fonctionne bien. En charge, certains utilisateurs attendent plusieurs secondes avant le premier token. Faut-il acheter un GPU ou modifier l’admission des requêtes ?",
        "A local demo works well. Under load some users wait seconds for the first token. Should the team add a GPU or change request admission?",
      ),
      chain: [
        [
          "llama",
          "baseline",
          T(
            "Sur Ollama, constitue un jeu de prompts courts et longs. Note template, quantification et longueurs générées. Sépare les démarrages à froid des requêtes suivantes.",
            "Build a short and long prompt set on Ollama. Record template, quantization and output lengths. Separate cold starts from subsequent calls.",
          ),
        ],
        [
          "vllm3.png",
          "TTFT",
          T(
            "Rejoue le corpus sur une version compatible servie par vLLM. Augmente la concurrence par paliers. Mesure attente, prefill, temps au premier token et intervalles entre tokens. Note les différences de format de poids.",
            "Replay the corpus on a compatible build served by vLLM. Increase concurrency in stages. Measure queueing, prefill, time to first token and inter-token gaps. Record weight format changes.",
          ),
        ],
        [
          "kubernetes",
          "readiness",
          T(
            "Dans Kubernetes, demande les ressources GPU, prévois le chargement du modèle au démarrage et ouvre le trafic après readiness. Borne la file et le nombre de tokens admis par requête.",
            "Request GPU resources in Kubernetes, allow time for model loading at startup and route traffic only after readiness. Bound the queue and per-request token budget.",
          ),
        ],
        [
          "prometheus",
          "p95",
          T(
            "Expose les métriques du serveur à Prometheus. Compare le p95 à charge identique, la saturation du cache KV et les rejets. Avant de conclure, vérifie aussi la qualité des réponses.",
            "Expose server metrics to Prometheus. Compare p95 at equal load, KV cache saturation and rejections. Check response quality before drawing conclusions.",
          ),
        ],
      ],
      question: T(
        "L’attente en file grimpe tandis que le temps de decode par token reste stable. Quel test réaliser d’abord ?",
        "Queueing grows but decode time per token stays flat. Which test comes first?",
      ),
      answers: T(
        [
          "Réduire la concurrence à corpus constant",
          "Doubler tous les timeouts",
          "Supprimer la readiness probe",
        ],
        [
          "Lower concurrency with a fixed workload mix",
          "Double every timeout",
          "Remove the readiness probe",
        ],
      ),
      answer: 0,
      why: T(
        "Isole le point de saturation. Si la file se résorbe, compare débit utile et latence pour choisir admission, batching ou capacité. Changer de runtime et de quantification en même temps brouille la comparaison.",
        "Find the saturation point. If the queue drains, compare goodput with latency to choose admission, batching or capacity. Changing runtime and quantization together confounds the comparison.",
      ),
      source: ["vLLM", "https://docs.vllm.ai/en/stable/design/metrics/"],
      film: "memory",
      cloud: "gcp",
      variant: T(
        "Avec une API Vertex AI, examine aussi les quotas, la capacité disponible et les réponses 429 avant de relancer.",
        "With a Vertex AI API, check quotas, available capacity and 429 responses before retrying.",
      ),
    },
    {
      title: T("Le canary qui passe au rouge", "The failing canary"),
      brief: T(
        "Un service de recherche reçoit 1 000 requêtes. Il échoue dans 1,7 % des cas, sous la limite fictive de 2 %. La nouvelle version ne reçoit que 10 % du trafic. Peut-on généraliser ?",
        "A search service gets 1,000 requests. Its 1.7% failure rate is below a fictional 2% limit. The new release sees just 10% of traffic. Should you roll it out?",
      ),
      chain: [
        [
          "ml",
          "run_id",
          T(
            "Lie la release à son run MLflow et conserve aussi les versions de l’index et du prompt. Un bon score hors ligne ne couvre pas les timeouts du service.",
            "Map the release to its MLflow run and keep index and prompt versions too. A good offline score does not account for service timeouts.",
          ),
        ],
        [
          "fa1",
          "HTTP",
          T(
            "Dans FastAPI, définis quels appels comptent dans le SLI. Enregistre le statut final côté service et distingue requêtes utilisateur et tentatives internes.",
            "Define which FastAPI calls count toward the SLI. Record the final service status and distinguish user requests from internal attempts.",
          ),
        ],
        [
          "otel",
          "OTLP",
          T(
            "L’instrumentation envoie traces et métriques au Collector via OTLP. Configure deux pipelines. L’un exporte les traces vers un backend comme Tempo. L’autre expose des métriques pour le scrape Prometheus.",
            "Instrumentation sends traces and metrics to the Collector over OTLP. Configure two pipelines. One exports traces to a backend such as Tempo. The other exposes metrics for Prometheus to scrape.",
          ),
        ],
        [
          "prometheus",
          "release",
          T(
            "Calcule le taux d’erreur par release sur la même fenêtre. Garde des labels bornés. Explore ensuite les spans dans Grafana pour distinguer erreur de retrieval et timeout de génération.",
            "Calculate error rates by release over the same window. Bound label cardinality. Then inspect spans in Grafana to distinguish retrieval errors from generation timeouts.",
          ),
        ],
      ],
      question: T(
        "Stable compte 9 erreurs sur 900, le canary 8 sur 100. Quelle décision prendre ?",
        "Stable has 9 errors in 900, canary 8 in 100. What should you do?",
      ),
      answers: T(
        [
          "Généraliser car la moyenne passe",
          "Moyenner les deux pourcentages sans pondération",
          "Suspendre la montée en charge et comparer les cohortes",
        ],
        [
          "Roll out because overall results pass",
          "Average both percentages without weighting",
          "Pause rollout and compare cohorts",
        ],
      ),
      answer: 2,
      why: T(
        "Le canary est à 8 % contre 1 % pour la version stable. Vérifie le mix de trafic, la durée et les traces avant d’attribuer la cause au modèle. Applique le rollback prévu si le seuil de sécurité est atteint.",
        "Canary errors are 8% versus 1% on stable. Check traffic mix, duration and traces before blaming the model. Follow the rollback policy if its safety threshold is reached.",
      ),
      source: [
        "OpenTelemetry",
        "https://opentelemetry.io/docs/collector/architecture/",
      ],
      film: "latency",
      cloud: "azure",
      variant: T(
        "Sur Azure AI Search, sépare la durée de recherche de la durée de génération pour identifier le composant en cause.",
        "With Azure AI Search, separate retrieval time from generation time to isolate the failing component.",
      ),
    },
  ];
  const bundles = new Map();
  async function picture(f) {
    if (f.id === "litellm") return "./assets/litellm.png";
    if (!bundles.has(f.pack))
      bundles.set(
        f.pack,
        fetch("./assets/views-" + f.pack + ".txt")
          .then(async (r) => {
            if (!r.ok) throw Error();
            return new Map(
              (await r.text())
                .trim()
                .split(/\r?\n\r?\n/)
                .map((x) => {
                  const [key, ...lines] = x.split(/\r?\n/);
                  return [key, lines.join("")];
                }),
            );
          })
          .catch((e) => {
            bundles.delete(f.pack);
            throw e;
          }),
      );
    const data = (await bundles.get(f.pack)).get(f.id);
    if (!data || !data.startsWith("UklGR")) throw Error();
    return "data:image/webp;base64," + data;
  }
  const source = (url, name) =>
    `<a class="source" href="${url}" target="_blank" rel="noopener noreferrer">${name} ${I("external", 15)}</a>`;
  function exhibit(host, keys, syncStep) {
    const views = keys.flatMap((key) => figures.filter((f) => f.key === key));
    if (!views.length || !host) return;
    const box = document.createElement("section");
    box.className = "panel exhibit";
    host.after(box);
    const related = cases.flatMap((c, i) =>
      keys.includes(c.cloud) || c.chain.some(([key]) => keys.includes(key))
        ? [i]
        : [],
    );
    box.innerHTML = `<div class="over">${T("Carnet de terrain", "Field notes")}</div>
 <h2>${T("Lire l’interface", "Reading the interface")}</h2>
 ${views.length > 1 ? `<div class="switchView">${views.map((f) => `<button aria-pressed="false">${f.name.split(" · ")[0]}</button>`).join("")}</div>` : ""}
 <div class="documented"></div>
 ${
   syncStep
     ? ""
     : `<div class="studyLinks">${related
         .slice(0, 2)
         .map(
           (i) =>
             `<a href="#systems/${i}">${I("flow", 16)} ${cases[i].title} ${I("arrow", 15)}</a>`,
         )
         .join("")}</div>`
 }`;
    const holder = box.querySelector(".documented"),
      tabs = box.querySelectorAll(".switchView button");
    function show(i) {
      const f = views[i];
      tabs.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
      const figure = ["sk", "vllm", "pd", "np", "pr2"].includes(f.id);
      holder.innerHTML = `<figure><button class="photo" disabled><span>${T("Chargement…", "Loading…")}</span><img hidden alt="${f.name}"><b>${I("plus", 14)} ${T("Agrandir", "Enlarge")}</b></button>
   <figcaption><div class="over">${figure ? T("Figure publiée", "Published figure") : T("Capture publiée", "Published screenshot")}</div><h3>${f.name}</h3>
   <p>${f.note}</p>${source(f.href, T("Voir la source", "View source"))}
   <small>${T("Visuel de la documentation. L’interface peut évoluer.", "From the publisher’s documentation. Interfaces may change.")}</small></figcaption></figure>`;
      const image = holder.querySelector("img"),
        btn = holder.querySelector(".photo");
      const fail = () => {
        btn.querySelector("span").textContent = T(
          "Visuel indisponible. Consulte la source.",
          "Image unavailable. See the source.",
        );
      };
      image.onload = () => {
        btn.disabled = false;
        image.hidden = false;
        btn.querySelector("span").hidden = true;
      };
      image.onerror = fail;
      btn.onclick = () => {
        popup(
          f.name,
          `<div class="inspectView"><button aria-pressed="false">${T("Zoom ×2", "Zoom ×2")}</button><div tabindex="0"><img alt="${f.name}"></div><p>${f.note}</p>${source(f.href, T("Source originale", "Original source"))}</div>`,
        );
        const port = modal.querySelector(".inspectView"),
          zoom = port.querySelector("button");
        port.querySelector("img").src = image.src;
        zoom.onclick = () =>
          zoom.setAttribute("aria-pressed", port.classList.toggle("zoomed"));
      };
      picture(f)
        .then((url) => {
          if (image.isConnected) image.src = url;
        })
        .catch(fail);
    }
    tabs.forEach(
      (b, i) =>
        (b.onclick = () => {
          show(i);
          syncStep?.(keys.indexOf(views[i].key), false);
        }),
    );
    show(0);
    return (key) => show(views.findIndex((f) => f.key === key));
  }
  const banner = () =>
    `<a class="systemsProgress" href="#systems"><div><div class="over">${T("Parcours complémentaire", "Companion path")}</div><b>${title}</b></div><progress aria-label="${title}" value="${state.systems.length}" max="${cases.length}"></progress><b>${state.systems.length} / ${cases.length}</b> ${I("chev", 17)}</a>`;
  const tag = (i) =>
    [
      T("Fondamentaux", "Foundations"),
      T("Intermédiaire", "Intermediate"),
      T("Avancé", "Advanced"),
    ][Math.floor(i / 2)];
  const mark = (key) =>
    `<img class="vendorMark" alt="" width="50" height="42" src="${Toolkit.byKey(key).src}">`;
  function view(n) {
    const i = Number(n),
      c = cases[i];
    if (!c || String(i) !== n) {
      main.innerHTML =
        `<a class="link" href="#paths">${I("back")}${T("Parcours", "Learning paths")}</a>` +
        intro(
          title,
          T(
            "Six enquêtes pour comprendre ce que les outils échangent. Suis le parcours des données, examine les interfaces et tranche une décision de production.",
            "Six investigations into how tools exchange data. Follow the data, inspect real interfaces and make a production decision.",
          ),
        ) +
        banner() +
        `<p class="trackNote">${T("Scénarios et chiffres fictifs. Chaque bonne décision valide un module de ce parcours indépendant.", "Illustrative cases and figures. Each correct decision earns one credit on this independent path.")}</p><div class="systemIndex">${cases.map((x, j) => `<a class="systemTile" href="#systems/${j}"><div class="over">0${j + 1} · ${tag(j)} ${state.systems.includes(j) ? I("check", 18) : ""}</div><h2>${x.title}</h2><p>${x.brief}</p><div class="logoChain">${x.chain.map(([k]) => mark(k)).join(I("chev", 15))}</div><small>${x.chain.map(([k]) => Toolkit.byKey(k).name).join(" · ")}</small></a>`).join("")}</div>`;
      return title;
    }
    const py = examples.findIndex((x) => x.system === i);
    main.innerHTML = `<a href="#systems" class="link">${I("back")} ${title} · 0${i + 1} / 06</a>${intro(c.title, c.brief)}
 <section class="panel systemFlow">
 <div class="over">${tag(i)} · ${T("Cas fictif", "Illustrative scenario")}</div><h2>${T("Suivre les données", "Follow the data")}</h2>
 <div class="chainBars">${c.chain.map(([k, label], j) => `<button aria-controls="handover"><small>0${j + 1}</small>${mark(k)}<b>${Toolkit.byKey(k).name}</b><span>${label}</span></button>`).join("")}</div>
 <div id="handover" aria-live="polite"></div></section>
 <div class="checkpoint panel"><div class="over">${T("Décision de production", "Production decision")}</div><h2>${c.question}</h2>
 <div class="decision">${c.answers.map((s) => `<button aria-pressed="false">${s}</button>`).join("")}</div>
 <div id="verdict" role="status"></div><div id="caseProgress">${banner()}</div></div>
 ${practicePanel(py)}
 <section class="panel gap"><div class="over">${T("Variante Cloud", "Cloud option")}</div><h2>${Toolkit.byKey(c.cloud).name}</h2><p>${c.variant}</p>
 <div class="studyLinks"><a href="#cloud/${c.cloud}">${T("Incident Cloud", "Cloud incident")} ${I("arrow", 16)}</a><a href="#films/${c.film}">${I("play", 16)} ${Films.info(c.film, EN).title}</a>${source(c.source[1], c.source[0])}</div></section>
 <div class="studyLinks"><a href="#systems">${title}</a>${cases[i + 1] ? `<a class="btn" href="#systems/${i + 1}">${cases[i + 1].title} ${I("arrow", 16)}</a>` : `<a class="btn" href="#entretiens">${T("Entretien", "Interview")} ${I("arrow", 16)}</a>`}</div>`;
    const steps = main.querySelectorAll(".chainBars button");
    const focus = exhibit(
      $(".systemFlow"),
      c.chain.map((v) => v[0]),
      (j) => inspect(j, false),
    );
    function inspect(j, updateView = true) {
      const [k, label, body] = c.chain[j],
        tool = Toolkit.byKey(k);
      steps.forEach((b, m) => b.setAttribute("aria-pressed", j === m));
      $("#handover").innerHTML =
        `<article><div class="over">${j + 1} / ${steps.length} · ${label}</div><h3>${tool.name}</h3><p>${body}</p><div class="studyLinks"><a href="#tools/${tool.id}">${T("Fiche outil", "Tool guide")} ${I("arrow", 15)}</a>${source(tool.source, T("Documentation", "Documentation"))}${j + 1 < steps.length ? `<button class="btn">${T("Étape suivante", "Next step")} ${I("chev", 15)}</button>` : ""}</div></article>`;
      const next = $("#handover button");
      if (next)
        next.onclick = () => {
          inspect(j + 1);
          steps[j + 1].focus({ preventScroll: true });
        };
      if (updateView) focus(k);
    }
    steps.forEach((b, j) => (b.onclick = () => inspect(j)));
    inspect(0, false);
    const answers = main.querySelectorAll(".checkpoint button");
    answers.forEach(
      (b, j) =>
        (b.onclick = () => {
          const ok = j === c.answer;
          answers.forEach((a, m) => a.setAttribute("aria-pressed", m === j));
          if (ok && !state.systems.includes(i)) {
            state.systems.push(i);
            save();
            $("#caseProgress").innerHTML = banner();
          }
          $("#verdict").innerHTML =
            `<div class="response ${ok ? "good" : "bad"}"><strong>${ok ? T("Module validé. ", "Module complete. ") : T("Réessaie. ", "Try again. ")}</strong>${c.why}</div>`;
        }),
    );
    setupPractice(py);
    return c.title;
  }
  function enhance(p, n) {
    if (p === "module" && course[+n]) exhibit($(".toolWalk"), course[+n].logos);
    if (p === "tools" && Toolkit.get(n))
      exhibit($(".interfaceSlot"), [Toolkit.get(n).key]);
    if (p === "cloud" && ["aws", "azure", "gcp"].includes(n))
      exhibit($(".cloudHero"), [n]);
  }
  const search = () => [
    [title, "Atlas", "systems", ""],
    ...cases.map((c, i) => [
      c.title,
      title,
      "systems/" + i,
      c.brief + " " + c.chain.map(([key]) => Toolkit.byKey(key).name).join(" "),
    ]),
  ];
  return { cases, figures, title, view, banner, enhance, search };
})();
