// One teaching architecture and one independent diagnostic exercise per catalog tool.
const Workbenches = {
  pandas: {
    base: "debutant/1",
    steps: [
      {
        id: "pandas",
        transfer: tr("Clés normalisées", "Normalized keys"),
        label: tr("Clé de jointure", "Join key"),
        reason: tr(
          "Un DataFrame organise des colonnes typées autour d’un index. La clé métier choisie dans merge détermine quelles lignes représentent le même client. Vérifie son type et ses valeurs manquantes avant de fusionner.",
          "A DataFrame holds typed columns around an index. The business key you pass to merge determines which rows represent the same customer. Check types and missing values before joining.",
        ),
      },
      {
        id: "pandas",
        transfer: tr("Lignes vérifiées", "Reconciled rows"),
        label: tr("Cardinalité", "Cardinality"),
        reason: tr(
          "Chaque correspondance produit une ligne. Pour une clé présente m fois à gauche et n fois à droite, la partie appariée contient m × n lignes. many_to_one oblige la table de droite à contenir au plus une ligne par clé.",
          "Each match emits a row. A key appearing m times on the left and n times on the right contributes m × n matches. many_to_one enforces uniqueness of the right-hand key.",
        ),
      },
      {
        id: "scikit-learn",
        label: tr("Poids des exemples", "Sample weighting"),
        reason: tr(
          "Entraîner sur des lignes multipliées donne plus de poids à certains clients. Compare nombre de lignes, nombre de factures distinctes et somme des montants avant de construire les features.",
          "Training on duplicate rows gives some customers extra weight. Reconcile row count, distinct invoices and total value before building features.",
        ),
      },
    ],
    language: "Python",
    code: 'import pandas as pd\na = pd.DataFrame({"id": ["C7"], "total": [90]})\nb = pd.DataFrame({"id": ["C7"], "tier": [2]})\nprint(a.merge(b, on="id", how="left",\n              validate="many_to_one", indicator=True))',
    correct: 0,
    quiz: tr(
      {
        question: "Deux clés vides se rejoignent. Comment l’éviter ?",
        answers: [
          "Isoler les clés manquantes avant la jointure",
          "Activer seulement indicator=True",
        ],
        feedback:
          "pandas peut apparier deux valeurs nulles, contrairement à une jointure SQL ordinaire. L’indicateur décrit la provenance après coup.",
        expected:
          "Une ligne, colonne _merge égale à both. Duplique C7 à droite pour obtenir MergeError.",
      },
      {
        question: "Two missing keys matched. How do you prevent this?",
        answers: [
          "Separate missing keys before merging",
          "Enable indicator=True alone",
        ],
        feedback:
          "pandas can match null keys, unlike an ordinary SQL equality join. The indicator describes provenance after the fact.",
        expected:
          "One row with _merge equal to both. Duplicate C7 on the right to trigger MergeError.",
      },
    ),
  },
  numpy: {
    base: "debutant/1",
    steps: [
      {
        id: "pandas",
        transfer: tr("Matrice et colonnes", "Matrix and columns"),
        label: tr("Colonnes ordonnées", "Ordered columns"),
        reason: tr(
          "Un tableau NumPy porte une forme et un type commun. En convertissant une table en tableau, conserve séparément les noms et l’ordre des colonnes. Deux colonnes inversées peuvent garder exactement la même forme.",
          "A NumPy array carries a shape and a common dtype. When converting a table, retain column names and order separately. Swapping two columns can leave the shape unchanged.",
        ),
      },
      {
        id: "numpy",
        transfer: tr("Données centrées", "Centered features"),
        label: tr("Axes et broadcasting", "Axes and broadcasting"),
        reason: tr(
          "Les dimensions sont comparées en partant de la droite. Elles doivent être égales ou l’une doit valoir 1. Une moyenne par colonne a donc la forme (d,) pour n lignes de d mesures. La répétition logique évite de copier le vecteur d’entrée.",
          "Dimensions align from the right. They must match or one must be 1. Column means therefore have shape (d,) for n rows of d features. The input vector can be reused without physically repeating it.",
        ),
      },
      {
        id: "scikit-learn",
        label: tr("Transformation stable", "Stable transform"),
        reason: tr(
          "Fige les moyennes du train puis applique-les aux données futures dans le même ordre. Un calcul sur tout le jeu introduit une fuite. Contrôle aussi la taille du résultat, qui peut dépasser largement celle des entrées.",
          "Freeze training means and reuse them in the same order on future data. Fitting on the full set leaks information. Check output size too, as it can greatly exceed input size.",
        ),
      },
    ],
    language: "Python",
    code: "import numpy as np\nx = np.array([[1., 2.], [3., 6.]])\nz = x - x.mean(axis=0)\nassert np.allclose(z.mean(axis=0), 0)\nprint(z)",
    correct: 1,
    quiz: tr(
      {
        question:
          "La matrice est carrée et le mauvais axe passe sans erreur. Que tester ?",
        answers: [
          "Uniquement le nombre de dimensions",
          "Une matrice rectangulaire et les moyennes obtenues",
        ],
        feedback:
          "Deux axes de même taille peuvent convenir au broadcasting. Une forme asymétrique et une valeur attendue révèlent l’erreur.",
        expected:
          "Deux lignes centrées, [−1, −2] et [1, 2]. Les moyennes de colonnes valent zéro.",
      },
      {
        question: "The wrong axis works on a square matrix. What test helps?",
        answers: [
          "Only the number of dimensions",
          "A rectangular matrix and the resulting means",
        ],
        feedback:
          "Equal lengths on both axes can satisfy broadcasting. An asymmetric shape and a known output expose the error.",
        expected: "Centered rows [−1, −2] and [1, 2]. Column means are zero.",
      },
    ),
  },
  "scikit-learn": {
    base: "module/3",
    steps: [
      {
        id: "pandas",
        transfer: tr("X, y et groupes", "X, y and groups"),
        label: tr("Population cible", "Target population"),
        reason: tr(
          "Un estimateur apprend avec fit et utilise son état appris avec predict ou transform. La séparation doit représenter le déploiement réel. Des lignes différentes du même patient peuvent partager des signaux presque identiques.",
          "An estimator learns via fit and uses fitted state via predict or transform. Split for the deployment population. Different records from one person can contain nearly identical signals.",
        ),
      },
      {
        id: "scikit-learn",
        transfer: tr("Scores de validation", "Validation scores"),
        label: tr("Pipeline par pli", "Fold-local pipeline"),
        reason: tr(
          "Un Pipeline enchaîne transformations et estimateur. Lors de la validation croisée, chaque copie apprend ses statistiques uniquement sur les lignes d’entraînement du pli. Le bloc de validation passe ensuite par transform.",
          "A Pipeline chains transformations and an estimator. During cross-validation each copy learns statistics on its fold’s training rows alone. Validation rows then go through transform.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Comparaison équitable", "Fair comparison"),
        reason: tr(
          "Conserve la définition des groupes, les indices de découpe et les scores par pli. Une moyenne cache la variabilité. Compare au classifieur le plus simple sur les mêmes partitions et garde un test final indépendant.",
          "Retain group definitions, split indices and fold scores. A mean hides variability. Compare with a simple baseline on identical partitions and reserve an independent final test.",
        ),
      },
    ],
    language: "Python",
    code: "from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\npipe = make_pipeline(StandardScaler(), LogisticRegression())\npipe.fit([[0], [1], [4], [5]], [0, 0, 1, 1])\nprint(pipe.predict([[1], [4]]))",
    correct: 0,
    quiz: tr(
      {
        question:
          "Le même utilisateur apparaît dans deux plis. Si la cible est un nouvel utilisateur ?",
        answers: [
          "Découper par identifiant de groupe",
          "Mélanger davantage les lignes",
        ],
        feedback:
          "Le mélange change l’ordre sans garantir la séparation des utilisateurs. Vérifie que l’intersection des identifiants est vide.",
        expected:
          "Le pipeline prédit 0 puis 1 sur deux observations synthétiques. Ce contrôle vérifie le câblage, pas la qualité.",
      },
      {
        question:
          "One user appears in two folds. How do you test unseen users?",
        answers: ["Split by group ID", "Shuffle rows more thoroughly"],
        feedback:
          "Shuffling changes order without isolating users. Verify the intersection of user IDs is empty.",
        expected:
          "The pipeline predicts 0 then 1 on synthetic inputs. This checks wiring only.",
      },
    ),
  },
  jupyter: {
    base: "debutant/7",
    steps: [
      {
        id: "jupyter",
        transfer: tr("Paramètres de lecture", "Read settings"),
        label: tr("Kernel actif", "Live kernel"),
        reason: tr(
          "Le navigateur présente des cellules. Le kernel est le processus qui exécute le code et garde ses variables. Déplacer ou supprimer une cellule ne supprime pas automatiquement une variable déjà créée.",
          "The browser presents cells. The kernel executes code and holds variables in memory. Moving or deleting a cell does not automatically delete a variable that already exists.",
        ),
      },
      {
        id: "pandas",
        transfer: tr("Statistiques de contrôle", "Control statistics"),
        label: tr("Données figées", "Frozen input"),
        reason: tr(
          "Charge un instantané identifié et contrôle le schéma à l’entrée. Une cellule qui modifie une table sur place peut créer un résultat différent à la seconde exécution. Privilégie une fonction qui produit une nouvelle sortie.",
          "Load an identified snapshot and check input schema. A cell mutating a table in place may produce a different result on the second run. Prefer functions returning new outputs.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Reproduction", "Reproduction"),
        reason: tr(
          "Redémarre le kernel, exécute de haut en bas et compare les valeurs de contrôle. Pour partager un résultat, conserve la version des dépendances, les paramètres, le code et une référence aux données autorisées.",
          "Restart the kernel, run top to bottom and compare control values. To share a result retain dependency versions, parameters, code and a reference to approved data.",
        ),
      },
    ],
    language: "Python",
    code: "def mean(xs):\n    return sum(xs) / len(xs)\ndata = [1, 3]\nassert mean(data) == mean(data) == 2\nprint(mean(data))",
    correct: 1,
    quiz: tr(
      {
        question:
          "Un graphique reste visible après redémarrage. Que prouve-t-il ?",
        answers: [
          "Les variables sont forcément restaurées",
          "Une sortie a pu être sauvegardée dans le fichier",
        ],
        feedback:
          "Le notebook peut contenir des sorties anciennes sans l’état mémoire correspondant. Relance le calcul dans un environnement propre.",
        expected:
          "La moyenne vaut 2.0 à chaque appel, la liste initiale est intacte.",
      },
      {
        question: "A plot survives a restart. What does that prove?",
        answers: [
          "Variables have necessarily been restored",
          "Output may have been saved in the file",
        ],
        feedback:
          "A notebook can store older output without its original in-memory state. Recompute from a clean environment.",
        expected:
          "The mean is 2.0 on each call and the original list is unchanged.",
      },
    ),
  },
  pytorch: {
    base: "module/4",
    steps: [
      {
        id: "numpy",
        transfer: tr("Tenseur partagé", "Shared tensor"),
        label: tr("Forme et précision", "Shape and precision"),
        reason: tr(
          "Une entrée doit respecter l’ordre des axes, le type et le périphérique attendus. Un tenseur construit avec torch.from_numpy peut partager la mémoire du tableau CPU. Une mutation de l’un peut donc modifier l’autre.",
          "Inputs must match expected axes, dtype and device. A tensor made with torch.from_numpy can share the CPU array’s storage. Mutating one can therefore change the other.",
        ),
      },
      {
        id: "pytorch",
        transfer: tr("Perte et gradient", "Loss and gradient"),
        label: tr("Autograd", "Autograd"),
        reason: tr(
          "Les opérations suivies forment un graphe dynamique. À partir d’une perte scalaire, backward applique la règle de chaîne en sens inverse et accumule les gradients dans les feuilles concernées. L’optimiseur effectue la mise à jour.",
          "Tracked operations form a dynamic graph. Starting from a scalar loss, backward applies the chain rule in reverse and accumulates gradients in relevant leaves. The optimizer performs the update.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Boucle contrôlée", "Controlled loop"),
        reason: tr(
          "Enregistre le pas, la loss de validation et la norme du gradient. Pour l’évaluation, le mode eval modifie certaines couches comme Dropout, tandis que no_grad désactive le suivi des gradients. Ces deux rôles sont distincts.",
          "Log step size, validation loss and gradient norm. During evaluation, eval changes certain layers such as Dropout while no_grad disables gradient tracking. They serve separate purposes.",
        ),
      },
    ],
    language: "Python",
    code: "import torch\nw = torch.tensor(1., requires_grad=True)\nloss = (w - 3).square()\nloss.backward()\nprint(w.grad.item(), w.item())",
    correct: 0,
    quiz: tr(
      {
        question:
          "Le gradient double sur deux passes indépendantes. Premier contrôle ?",
        answers: [
          "Examiner la remise à zéro entre les pas",
          "Doubler le learning rate",
        ],
        feedback:
          "Les gradients s’accumulent par défaut. Réinitialise-les entre les pas, sauf si l’accumulation sur plusieurs micro-lots est prévue.",
        expected:
          "La dérivée de (w − 3)² en w = 1 vaut −4. Le poids vaut toujours 1 après backward.",
      },
      {
        question:
          "A gradient doubles over two independent passes. First check?",
        answers: [
          "Look for gradient clearing between steps",
          "Double the learning rate",
        ],
        feedback:
          "Gradients accumulate by default. Clear them between optimizer steps unless accumulating across microbatches intentionally.",
        expected:
          "The derivative of (w − 3)² at w = 1 is −4. The weight remains 1 after backward.",
      },
    ),
    reference:
      "https://docs.pytorch.org/docs/stable/generated/torch.from_numpy.html",
  },
  "hugging-face": {
    base: "debutant/4",
    steps: [
      {
        id: "hugging-face",
        transfer: tr("Snapshot local", "Local snapshot"),
        label: tr("Dépôt et révision", "Repository and revision"),
        reason: tr(
          "Un dépôt du Hub versionne fichiers de configuration, tokenizer, poids et documentation selon le projet. Un nom de branche est mobile. Une révision identifiée par le hash complet du commit permet de retrouver le même instantané.",
          "A Hub repository can version configuration, tokenizer, weights and documentation. A branch name moves. A full commit hash identifies one snapshot.",
        ),
      },
      {
        id: "pytorch",
        transfer: tr("Poids validés", "Validated weights"),
        label: tr("Chargement contrôlé", "Controlled load"),
        reason: tr(
          "Vérifie architecture, dimensions, format et licence avant chargement. Les identifiants de tokens doivent correspondre à la table d’embeddings. Un code distant éventuel doit faire l’objet d’une revue indépendante.",
          "Check architecture, dimensions, format and license before loading. Token IDs must match the embedding table. Any remote code needs independent review.",
        ),
      },
      {
        id: "vllm",
        label: tr("Modèle servi", "Deployed model"),
        reason: tr(
          "Transmets au moteur la révision validée et son format de chat. Compare une séquence de référence avant de basculer le trafic. Garde le hash et l’environnement d’exécution pour revenir à une version connue.",
          "Supply the approved revision and chat template to the engine. Compare a reference sequence before shifting traffic. Retain the hash and runtime for rollback.",
        ),
      },
    ],
    language: "Python",
    code: 'import os\nfrom huggingface_hub import snapshot_download\nprint(snapshot_download(repo_id=os.environ["HF_REPO"],\n    revision=os.environ["HF_COMMIT"], local_files_only=True))',
    correct: 1,
    quiz: tr(
      {
        question:
          "Le nom est identique mais la tokenisation change. Que comparer ?",
        answers: [
          "Seulement la taille du fichier",
          "Révision, tokenizer et template",
        ],
        feedback:
          "Deux fichiers de même taille peuvent contenir des règles différentes. Compare les identifiants produits sur une entrée fixe.",
        expected:
          "Avec huggingface_hub et un instantané complet en cache, affiche le chemin. Hors cache, local_files_only provoque une erreur locale. Définis HF_REPO et HF_COMMIT au préalable.",
      },
      {
        question:
          "The name is unchanged but tokenization differs. What should you compare?",
        answers: ["Only file size", "Revision, tokenizer and template"],
        feedback:
          "Files of equal size may contain different rules. Compare token IDs for a fixed input.",
        expected:
          "With huggingface_hub and a complete cached snapshot, prints its path. A cache miss fails locally. Set HF_REPO and HF_COMMIT first.",
      },
    ),
  },
  qdrant: {
    base: "module/0",
    steps: [
      {
        id: "hugging-face",
        transfer: tr("Embedding", "Embedding"),
        label: tr("Requête encodée", "Encoded query"),
        reason: tr(
          "L’encodeur place textes et requêtes dans un espace vectoriel compatible. Fige modèle, dimension, normalisation et convention de préfixe pour chaque collection. Un changement d’encodeur impose souvent une réindexation.",
          "The encoder places texts and queries in a compatible vector space. Pin model, dimension, normalization and prefix convention per collection. A new encoder often requires rebuilding the index.",
        ),
      },
      {
        id: "qdrant",
        transfer: tr("IDs, scores et payloads", "IDs, scores and payloads"),
        label: tr("Point et payload", "Point and payload"),
        reason: tr(
          "Un point réunit un identifiant, un ou plusieurs vecteurs et des métadonnées appelées payload. Un filtre réduit le périmètre admissible. Indexer les champs souvent filtrés aide le moteur à planifier la recherche.",
          "A point combines an ID, one or more vectors and payload metadata. A filter narrows eligibility. Indexes on frequently filtered fields help the engine plan the search.",
        ),
      },
      {
        id: "langchain",
        label: tr("Sélection des preuves", "Evidence selection"),
        reason: tr(
          "L’application conserve les scores et les IDs avant le reranking. Sur un échantillon, compare la recherche approchée à une recherche exacte avec les mêmes filtres pour séparer perte d’index et problème de représentation.",
          "Keep scores and IDs before reranking. Compare approximate and exact search on a sample using identical filters to distinguish index recall loss from representation issues.",
        ),
      },
    ],
    language: "JSON",
    code: '{"query":[1,0,0],"limit":2,"with_payload":true,\n "filter":{"must":[{"key":"tenant","match":{"value":"A"}}]}}',
    correct: 0,
    quiz: tr(
      {
        question:
          "Un document étranger apparaît dans le contexte. Où intervenir ?",
        answers: [
          "Bloquer la réponse et imposer le filtre côté serveur",
          "Demander au modèle de l’ignorer",
        ],
        feedback:
          "Une fois transmis au modèle, le passage a franchi la frontière. Le serveur doit déduire le tenant de l’identité et recontrôler les résultats.",
        expected:
          "Corps pour POST /collections/documents/points/query sur une collection de test de dimension 3. Au plus deux points de l’organisation A. Une liste vide est possible.",
      },
      {
        question:
          "Another tenant’s passage appears in context. Where do you intervene?",
        answers: [
          "Stop the response and enforce a server-side filter",
          "Ask the model to ignore it",
        ],
        feedback:
          "Once sent to the model the passage has crossed the boundary. Resolve tenant from identity and recheck results.",
        expected:
          "Body for POST /collections/documents/points/query on a 3D test collection. At most two A points, possibly none.",
      },
    ),
    reference: "https://api.qdrant.tech/api-reference/search/query-points",
  },
  neo4j: {
    base: "module/0",
    steps: [
      {
        id: "pandas",
        transfer: tr("IDs et relations", "IDs and relationships"),
        label: tr("Entités distinctes", "Distinct entities"),
        reason: tr(
          "Définis ce qui identifie une clause et une version. Deux clauses de même titre peuvent appartenir à des contrats différents. Normalise les identifiants avant de charger le graphe.",
          "Define clause and version identity. Two identically named clauses can belong to different contracts. Normalize identifiers before loading the graph.",
        ),
      },
      {
        id: "neo4j",
        transfer: tr("Chemin de preuves", "Evidence path"),
        label: tr("Relations orientées", "Directed relationships"),
        reason: tr(
          "Un nœud représente une entité. Une relation typée et orientée représente un fait entre deux entités. Un motif Cypher précise le sens et les labels à suivre. Inverser le sens peut donner les prédécesseurs au lieu des successeurs.",
          "A node represents an entity. A directed typed relationship states a fact connecting two entities. A Cypher pattern specifies direction and labels. Reversing the direction can yield predecessors instead of successors.",
        ),
      },
      {
        id: "fastapi",
        label: tr("Version applicable", "Applicable version"),
        reason: tr(
          "Le service filtre les versions par droits et par date d’effet puis retourne un chemin justificatif. Le graphe représente les liens chargés. Leur existence seule ne prouve pas qu’un avenant est encore applicable.",
          "The service filters versions by permissions and effective date and returns a supporting path. The graph reflects links loaded into it. An edge alone cannot prove an amendment still applies.",
        ),
      },
    ],
    language: "Cypher",
    code: "MATCH (b:Clause)-[:REPLACES]->(a:Clause {id: 'A'})\nRETURN b.id AS successor\nORDER BY successor",
    correct: 1,
    quiz: tr(
      {
        question: "Deux avenants remplacent la même clause. Quelle réponse ?",
        answers: [
          "Prendre le premier résultat",
          "Vérifier leurs dates et périmètres",
        ],
        feedback:
          "Sans règle métier ni ordre explicite, la première ligne n’indique aucune priorité. Signale les conflits non résolus.",
        expected:
          "Sur un graphe de test où B remplace A, la requête renvoie B. Si aucun lien ne correspond, zéro ligne.",
      },
      {
        question: "Two amendments replace one clause. How should you decide?",
        answers: ["Return the first row", "Check their dates and scope"],
        feedback:
          "Without business rules and explicit ordering the first row conveys no priority. Surface unresolved conflicts.",
        expected:
          "In a test graph where B replaces A, this returns B. No matching edge means zero rows.",
      },
    ),
  },
  langchain: {
    base: "module/2",
    steps: [
      {
        id: "langchain",
        transfer: tr("Messages et outils", "Messages and tools"),
        label: tr("Boucle de décision", "Decision loop"),
        reason: tr(
          "Un agent assemble messages, modèle et fonctions typées. Le modèle peut produire une demande d’outil ou une réponse finale. L’orchestrateur garde l’état et impose une limite de tours pour maîtriser coût et délai.",
          "An agent joins messages, model and typed functions. A model may return a tool request or a final answer. The orchestrator tracks state and caps iterations to bound cost and latency.",
        ),
      },
      {
        id: "litellm",
        transfer: tr("Proposition via l’agent", "Proposal via the agent"),
        label: tr("Inférence contrôlée", "Governed inference"),
        reason: tr(
          "Un client compatible peut envoyer les messages au proxy avec un alias de modèle. Vérifie le support du tool calling et des schémas sur chaque cible. Le proxy route les appels au modèle, l’application conserve le workflow.",
          "A compatible client may send messages to the proxy using a model alias. Check tool calling and schema support on every target. The proxy routes inference while the application owns the workflow.",
        ),
      },
      {
        id: "mcp",
        label: tr("Exécution autorisée", "Authorized execution"),
        reason: tr(
          "Un adaptateur MCP présente les opérations disponibles à l’agent. Vérifie les arguments et les permissions, limite la taille du résultat et marque sa provenance. Un texte retourné par un outil reste une donnée externe.",
          "An MCP adapter exposes available operations to the agent. Verify arguments and permissions, cap output size and preserve provenance. Text from a tool remains external data.",
        ),
      },
    ],
    language: "Python",
    code: 'from langchain_core.tools import tool\n@tool\ndef double(n: int) -> int:\n    """Double an integer."""\n    return 2 * n\nprint(double.invoke({"n": 3}))',
    correct: 0,
    quiz: tr(
      {
        question:
          "L’agent relance la même recherche à l’infini. Quel garde-fou ?",
        answers: [
          "Limiter les tours et détecter les états répétés",
          "Allonger le prompt à chaque tour",
        ],
        feedback:
          "Le budget borne la dépense. Un contrôle sur le nom, les arguments et le résultat détecte une boucle sans progrès.",
        expected:
          "Avec langchain-core, l’appel local renvoie 6. Aucun modèle distant. L’annotation int et la docstring décrivent l’outil.",
      },
      {
        question:
          "An agent keeps running the same search. Which safeguard helps?",
        answers: [
          "Bound turns and detect repeated states",
          "Grow the prompt each turn",
        ],
        feedback:
          "The cap limits spending. Comparing tool name, arguments and result detects a loop making no progress.",
        expected:
          "With langchain-core, this returns 6 locally. No remote model. The type hint and docstring describe the tool.",
      },
    ),
    reference: "https://docs.langchain.com/oss/python/langchain/tools",
  },
  mcp: {
    base: "module/2",
    steps: [
      {
        id: "langchain",
        transfer: tr("tools/call", "tools/call"),
        label: tr("Hôte et client", "Host and client"),
        reason: tr(
          "Dans cette architecture l’hôte gère la conversation et possède un client MCP par connexion. L’initialisation négocie une version et des capacités. La découverte des outils vient après cette négociation.",
          "Here the host owns the conversation and manages a client per MCP connection. Initialization negotiates a version and capabilities. Tool discovery follows negotiation.",
        ),
      },
      {
        id: "mcp",
        transfer: tr("Requête métier", "Business request"),
        label: tr("Contrat JSON-RPC", "JSON-RPC contract"),
        reason: tr(
          "tools/list décrit les noms et schémas disponibles. tools/call transporte le nom et les arguments. L’id JSON-RPC corrèle requête et réponse. Les ressources et prompts sont d’autres capacités, avec leurs propres méthodes.",
          "tools/list describes names and schemas. tools/call carries a name and arguments. The JSON-RPC ID correlates request and response. Resources and prompts are separate capabilities with their own methods.",
        ),
      },
      {
        id: "fastapi",
        label: tr("Service métier", "Business service"),
        reason: tr(
          "Le serveur MCP appelle ici une API métier sous une identité limitée. Distingue erreur de protocole et échec fonctionnel indiqué dans le résultat de l’outil. Pour une écriture, prévois une clé d’idempotence métier distincte.",
          "This MCP server calls a business API under a scoped identity. Distinguish protocol errors from a tool result indicating execution failure. Use a separate business idempotency key for writes.",
        ),
      },
    ],
    language: "JSON",
    code: '{"jsonrpc":"2.0","id":7,"method":"tools/list","params":{}}',
    correct: 1,
    quiz: tr(
      {
        question:
          "La liste est incomplète. Que faire si nextCursor est fourni ?",
        answers: [
          "Rappeler tous les outils",
          "Redemander tools/list avec ce curseur",
        ],
        feedback:
          "Le curseur pagine la découverte. Exécuter un outil n’aide pas à énumérer les pages suivantes.",
        expected:
          "Après initialisation, un serveur prenant en charge les outils renvoie un résultat contenant tools et éventuellement nextCursor. Le transport doit déjà être établi.",
      },
      {
        question: "The list is incomplete. What if nextCursor is present?",
        answers: ["Execute every tool", "Call tools/list with that cursor"],
        feedback:
          "The cursor paginates discovery. Tool execution cannot enumerate the next page.",
        expected:
          "After initialization a tool-capable server returns a result containing tools and possibly nextCursor. The transport must already be established.",
      },
    ),
  },
  fastapi: {
    base: "debutant/5",
    steps: [
      {
        id: "fastapi",
        transfer: tr("Messages validés", "Validated messages"),
        label: tr("Corps HTTP", "HTTP body"),
        reason: tr(
          "FastAPI associe une route et une méthode à une fonction Python. Un modèle Pydantic décrit le corps JSON et valide ses champs avant l’appel. L’authentification et l’autorisation restent des contrôles distincts.",
          "FastAPI maps a path and HTTP method to a Python function. A Pydantic model describes and validates JSON fields before invocation. Authentication and authorization remain separate checks.",
        ),
      },
      {
        id: "litellm",
        transfer: tr("Traces d’inférence", "Inference traces"),
        label: tr("Appel sortant", "Outbound call"),
        reason: tr(
          "Une route async peut attendre le réseau sans monopoliser la boucle si le client est asynchrone. Définis un délai borné et limite les appels concurrents. Une fonction bloquante exécutée directement bloque aussi les autres tâches de la boucle.",
          "An async route can wait for network I/O without monopolizing the loop when using an async client. Bound timeouts and concurrency. Directly running a blocking function holds up the other tasks on the loop.",
        ),
      },
      {
        id: "opentelemetry",
        label: tr("Diagnostic par requête", "Per-request diagnosis"),
        reason: tr(
          "Mesure séparément validation, attente de connexion, inférence et sérialisation. Utilise le modèle de route comme attribut. Évite les prompts et les identifiants personnels dans les traces.",
          "Measure validation, connection wait, inference and serialization separately. Use the route template as an attribute. Keep prompts and personal identifiers out of traces.",
        ),
      },
    ],
    language: "Python",
    code: 'from fastapi import FastAPI\nfrom fastapi.testclient import TestClient\nfrom pydantic import BaseModel\nclass Query(BaseModel):\n    text: str\napp = FastAPI()\n@app.post("/size")\nasync def size(q: Query):\n    return {"size": len(q.text)}\nclient = TestClient(app)\nfor body in [{"text": "ABC"}, {}]:\n    print(client.post("/size", json=body).status_code)',
    correct: 0,
    quiz: tr(
      {
        question:
          "Une demande sans champ obligatoire échoue avant l’inférence. Quel contrôle ?",
        answers: [
          "Examiner le détail de validation",
          "Augmenter le quota fournisseur",
        ],
        feedback:
          "Le comportement de validation par défaut peut renvoyer 422 avant tout appel distant. Vérifie le contrat OpenAPI.",
        expected:
          "Avec FastAPI et son TestClient installé, le premier appel affiche 200 et le second 422. Aucun serveur externe.",
      },
      {
        question:
          "A required field is missing and inference never starts. First check?",
        answers: ["Inspect validation details", "Raise the provider quota"],
        feedback:
          "Default validation may return 422 before any upstream call. Check the OpenAPI contract.",
        expected:
          "With FastAPI and TestClient dependencies installed, this prints 200 then 422. No external server.",
      },
    ),
    reference: "https://fastapi.tiangolo.com/tutorial/testing/",
  },
  mlflow: {
    base: "module/1",
    steps: [
      {
        id: "jupyter",
        transfer: tr("ID du run", "Run ID"),
        label: tr("Hypothèse", "Hypothesis"),
        reason: tr(
          "Une expérience regroupe des essais comparables appelés runs. Fixe un corpus et une hypothèse avant d’essayer plusieurs prompts. Chaque run doit préciser ce qui change et ce qui reste constant.",
          "An experiment groups comparable trials called runs. Fix a corpus and hypothesis before testing prompts. Each run should state what changed and what stayed fixed.",
        ),
      },
      {
        id: "mlflow",
        transfer: tr("Mesures exportées", "Exported metrics"),
        label: tr("Trace de l’essai", "Run record"),
        reason: tr(
          "Un paramètre décrit un réglage, une métrique une mesure numérique éventuellement suivie par pas, un artifact un fichier. Le tracking server expose les runs. Le stockage des métadonnées et celui des fichiers peuvent être séparés.",
          "A parameter records a setting, a metric records a numeric observation optionally over steps, and an artifact is a file. The tracking server exposes runs. Metadata and artifacts can live in separate stores.",
        ),
      },
      {
        id: "pandas",
        label: tr("Décision de promotion", "Promotion decision"),
        reason: tr(
          "Relie chaque score global à un tableau par question. Compare les régressions sur les cas critiques, le prix et la latence. L’enregistrement d’une version dans un registre ne déploie pas à lui seul un service.",
          "Tie aggregate scores to a per-question table. Review critical regressions, price and latency. Registering a version alone does not deploy a service.",
        ),
      },
    ],
    language: "Python",
    code: 'import mlflow\nmlflow.set_tracking_uri("sqlite:///trial.db")\nmlflow.set_experiment("atlas")\nwith mlflow.start_run() as run:\n    mlflow.log_param("top_k", 4)\n    mlflow.log_metric("recall", 0.8)\nr = mlflow.get_run(run.info.run_id)\nprint(r.data.metrics["recall"])',
    correct: 1,
    quiz: tr(
      {
        question:
          "Un run est visible mais ses fichiers sont inaccessibles. Où chercher ?",
        answers: [
          "Modifier le seuil du modèle",
          "Vérifier URI et accès aux artifacts",
        ],
        feedback:
          "La lecture des métadonnées peut réussir alors que les droits, le chemin ou le proxy des artifacts sont incorrects.",
        expected:
          "Avec MLflow et SQLite dans un répertoire de test vide, le script crée un run local et affiche 0.8. Supprime ensuite le répertoire de test si inutile.",
      },
      {
        question:
          "A run is visible but its files are unavailable. Where do you look?",
        answers: [
          "Change the model threshold",
          "Check artifact URI and permissions",
        ],
        feedback:
          "Metadata access may work while artifact permissions, path or proxy settings fail.",
        expected:
          "With MLflow and SQLite in an empty test directory this creates one local run and prints 0.8. Remove the test directory when done.",
      },
    ),
    reference: "https://mlflow.org/docs/latest/ml/tracking/backend-stores/",
  },
  opentelemetry: {
    base: "expert/4",
    steps: [
      {
        id: "fastapi",
        transfer: tr("traceparent", "traceparent"),
        label: tr("Contexte entrant", "Inbound context"),
        reason: tr(
          "L’instrumentation ouvre un span serveur autour de la requête. Le trace ID regroupe les opérations, le span ID distingue chacune. Une relation parent-enfant décrit une filiation qui peut traverser les services.",
          "Instrumentation opens a server span around a request. A trace ID groups operations and a span ID distinguishes each. Parent relationships can cross process boundaries.",
        ),
      },
      {
        id: "opentelemetry",
        transfer: tr("Métriques exportées", "Exported metrics"),
        label: tr("Propagation et export", "Propagation and export"),
        reason: tr(
          "Injecter le contexte dans les métadonnées sortantes puis l’extraire à destination prolonge la trace. L’export des spans est un transport distinct. Un Collector peut les recevoir, les traiter par lots et les transmettre à un backend.",
          "Injecting context into outgoing metadata and extracting it downstream continues a trace. Span export is a separate transport. A Collector can receive, batch and forward spans to a backend.",
        ),
      },
      {
        id: "prometheus",
        label: tr("Signal agrégé", "Aggregate signal"),
        reason: tr(
          "Un pipeline de métriques peut exposer des histogrammes de durée à Prometheus. Un exemplar peut renvoyer vers une trace si la chaîne le prend en charge. Évite de mettre les identifiants de trace en labels.",
          "A metrics pipeline can expose latency histograms to Prometheus. Exemplars may point to a trace if the stack supports them. Avoid trace IDs as metric labels.",
        ),
      },
    ],
    language: "Python",
    code: 'from opentelemetry.sdk.trace import TracerProvider\nfrom opentelemetry.sdk.trace.sampling import ALWAYS_ON\ntracer = TracerProvider(sampler=ALWAYS_ON).get_tracer("atlas")\nwith tracer.start_as_current_span("api") as parent:\n    with tracer.start_as_current_span("model") as child:\n        print(child.parent.span_id == parent.get_span_context().span_id)',
    correct: 0,
    quiz: tr(
      {
        question:
          "Deux services ont chacun une trace indépendante. Premier geste ?",
        answers: [
          "Contrôler injection et extraction de traceparent",
          "Augmenter la rétention",
        ],
        feedback:
          "Une rétention plus longue ne répare pas une filiation perdue. Contrôle aussi les décisions d’échantillonnage.",
        expected:
          "Avec opentelemetry-sdk, affiche True pour la filiation locale. Le test force l’échantillonnage local. Aucun exporteur requis.",
      },
      {
        question: "Two services each start their own trace. First check?",
        answers: [
          "Inspect traceparent injection and extraction",
          "Increase retention",
        ],
        feedback:
          "Longer retention cannot restore lost ancestry. Also inspect sampling decisions.",
        expected:
          "With opentelemetry-sdk this prints True for local ancestry. This test forces local sampling. No exporter required.",
      },
    ),
    reference:
      "https://opentelemetry.io/docs/languages/python/instrumentation/",
  },
  prometheus: {
    base: "module/8",
    steps: [
      {
        id: "fastapi",
        transfer: tr("Compteurs HTTP", "HTTP counters"),
        label: tr("Métrique exposée", "Exposed metric"),
        reason: tr(
          "L’application expose un compteur cumulatif par route et statut. Chaque combinaison de labels crée une série distincte. Un identifiant de requête crée une cardinalité qui croît avec le trafic.",
          "The app exposes a cumulative counter by route and status. Each label combination creates a distinct time series. A request identifier causes cardinality to grow with traffic.",
        ),
      },
      {
        id: "prometheus",
        transfer: tr("Alerte à examiner", "Alert to investigate"),
        label: tr("Taux par série", "Per-series rate"),
        reason: tr(
          "Le serveur collecte des échantillons à intervalles réguliers. rate estime la hausse moyenne par seconde sur une plage et tient compte des remises à zéro. Applique rate à chaque compteur avant d’additionner les instances.",
          "The server scrapes samples periodically. rate estimates average growth per second over a range and accounts for resets. Apply rate to each counter before summing across instances.",
        ),
      },
      {
        id: "kubernetes",
        label: tr("Diagnostic opérationnel", "Operational diagnosis"),
        reason: tr(
          "Compare les taux aux déploiements récents et au nombre de pods prêts. Une alerte sur les erreurs doit distinguer absence de trafic, collecte interrompue et service réellement sain. Vérifie le volume avant toute décision.",
          "Compare rates with recent rollouts and ready pod counts. An error alert must distinguish missing traffic, a broken scrape and healthy service. Check volume before acting.",
        ),
      },
    ],
    language: "PromQL",
    code: "sum by (route) (rate(atlas_requests_total[5m]))",
    correct: 1,
    quiz: tr(
      {
        question: "Les séries explosent après une livraison. Que retirer ?",
        answers: [
          "La mesure des erreurs",
          "Les identifiants uniques des labels",
        ],
        feedback:
          "Un label à forte cardinalité multiplie les séries. Réserve les détails de requête aux traces protégées.",
        expected:
          "Dans Prometheus, si le compteur illustratif existe avec assez d’échantillons, la requête donne un débit par route. Une série absente ne vaut pas zéro.",
      },
      {
        question:
          "Series count explodes after a rollout. What should you remove?",
        answers: ["Error measurement", "Unique IDs from labels"],
        feedback:
          "High cardinality multiplies series. Keep request-level details in protected traces.",
        expected:
          "In Prometheus, given the illustrative counter and enough samples, this returns a rate per route. An absent series is not zero.",
      },
    ),
    reference:
      "https://prometheus.io/docs/prometheus/latest/querying/functions/",
  },
  kubernetes: {
    base: "module/7",
    steps: [
      {
        id: "kubernetes",
        transfer: tr("Identité du Pod", "Pod identity"),
        label: tr("Compte de service", "Service account"),
        reason: tr(
          "Un Pod s’exécute sous un ServiceAccount. Son identité auprès de l’API Kubernetes est distincte de celle d’un utilisateur final. Si aucun appel n’est requis, évite le montage automatique du jeton de compte.",
          "A Pod runs under a ServiceAccount. Its Kubernetes API identity differs from the end user’s identity. Avoid mounting a service account token when the workload does not need API access.",
        ),
      },
      {
        id: "kubernetes",
        transfer: tr("Droits effectifs", "Effective permissions"),
        label: tr("Règles RBAC", "RBAC rules"),
        reason: tr(
          "Un Role décrit des verbes sur des ressources dans un namespace. Un RoleBinding les attribue à des sujets et peut aussi référencer un ClusterRole. Les autorisations se cumulent. Une autre liaison peut donc donner un accès inattendu.",
          "A Role describes verbs on resources in a namespace. A RoleBinding grants them to subjects and may reference a ClusterRole. Grants are additive, so another binding can confer unexpected access.",
        ),
      },
      {
        id: "vllm",
        label: tr("Isolation du service", "Service isolation"),
        reason: tr(
          "Le serveur d’inférence derrière un Service a aussi besoin de contrôles réseau et applicatifs. RBAC ne filtre pas les appels HTTP au modèle. Vérifie les dépendances, les probes et le comportement pendant un retrait de pod.",
          "An inference engine behind a Service also needs network and application controls. RBAC does not filter model HTTP calls. Check dependencies, probes and draining behavior during pod removal.",
        ),
      },
    ],
    language: "Shell",
    code: "kubectl config current-context\nkubectl auth can-i get pods --namespace=atlas-test",
    correct: 0,
    quiz: tr(
      {
        question: "Un pod devient lent au chargement du modèle. Que séparer ?",
        answers: [
          "Démarrage, aptitude à servir et vivacité",
          "Toutes les sondes sur un appel de génération payant",
        ],
        feedback:
          "Une startup probe tolère le chargement. La readiness retire le pod du trafic courant. Une liveness mal choisie peut provoquer une boucle de redémarrage.",
        expected:
          "Lecture sur un contexte de test autorisé. La deuxième commande donne yes ou no pour l’identité courante. Vérifie le contexte avant de la lancer.",
      },
      {
        question: "A pod loads model weights slowly. What should you separate?",
        answers: [
          "Startup, readiness and liveness",
          "Point every probe at paid inference",
        ],
        feedback:
          "A startup probe allows time for loading. Readiness removes the pod from ordinary traffic. A poorly chosen liveness check can cause restart loops.",
        expected:
          "Read-only in an approved test context. The second command reports yes or no for the current identity. Check the context first.",
      },
    ),
    reference:
      "https://kubernetes.io/docs/reference/kubectl/generated/kubectl_auth/kubectl_auth_can-i/",
  },
  vllm: {
    base: "expert/1",
    steps: [
      {
        id: "hugging-face",
        transfer: tr("Modèle épinglé", "Pinned model"),
        label: tr("Poids et tokenizer", "Weights and tokenizer"),
        reason: tr(
          "Le serveur charge une architecture compatible et sa révision. La taille des poids dépend du nombre de paramètres, de la précision et du partage entre GPU. Ajoute au budget les buffers, les activations et le cache.",
          "A server loads a compatible architecture and revision. Weight size depends on parameter count, precision and partitioning across GPUs. Add temporary buffers, activations and cache to the budget.",
        ),
      },
      {
        id: "vllm",
        transfer: tr("Métriques du moteur", "Engine metrics"),
        label: tr("PagedAttention", "PagedAttention"),
        reason: tr(
          "Le KV cache est découpé en blocs physiques reliés aux positions logiques. La mémoire d’une séquence peut ainsi grandir sans réserver d’emblée un segment contigu à sa longueur maximale. Une forte concurrence peut encore saturer les blocs.",
          "The KV cache uses physical blocks mapped to logical positions. A sequence can grow without reserving one contiguous maximum-length region up front. High concurrency can still exhaust blocks.",
        ),
      },
      {
        id: "prometheus",
        label: tr("Mesures du moteur", "Engine metrics"),
        reason: tr(
          "Compare file, tokens traités et préemptions au temps au premier token. Une préemption libère des ressources pour d’autres demandes au prix d’un travail reporté. Évalue les réglages avec des longueurs et arrivées représentatives.",
          "Compare queue length, token throughput and preemptions with time to first token. Preemption frees resources by deferring work. Benchmark representative lengths and arrival patterns.",
        ),
      },
    ],
    language: "Shell",
    code: "curl -fsS --max-time 5 http://127.0.0.1:8000/v1/models",
    correct: 1,
    quiz: tr(
      {
        question:
          "Les réponses démarrent tard sous charge. Quelle première expérience ?",
        answers: [
          "Changer simultanément modèle, GPU et batch",
          "Réduire la concurrence à longueur fixe",
        ],
        feedback:
          "Un seul changement permet d’isoler la pression exercée sur la file et le cache. Mesure aussi le débit.",
        expected:
          "Avec un serveur de test vLLM local déjà démarré sans authentification, la liste JSON contient les IDs servis. Une erreur de connexion indique que le port est à vérifier.",
      },
      {
        question: "Replies start late under load. First experiment?",
        answers: [
          "Change model, GPU and batch together",
          "Reduce concurrency at fixed length",
        ],
        feedback:
          "One change isolates queue and cache pressure. Measure throughput as well.",
        expected:
          "With a local test server already running without authentication, the JSON list contains served IDs. Check the port if the connection fails.",
      },
    ),
    reference: "https://docs.vllm.ai/en/stable/design/paged_attention/",
  },
  ollama: {
    base: "debutant/4",
    steps: [
      {
        id: "jupyter",
        transfer: tr("POST /api/generate", "POST /api/generate"),
        label: tr("Requête reproductible", "Reproducible request"),
        reason: tr(
          "Le client envoie un nom de modèle, un prompt et des options au service local. Consigne la version réelle du modèle, la longueur et les paramètres. Une balise peut désigner des poids différents après une mise à jour.",
          "A client sends a model name, prompt and options to the local service. Record actual model version, length and parameters. A tag may resolve to different weights after an update.",
        ),
      },
      {
        id: "ollama",
        transfer: tr("Flux relayé par le client", "Client-relayed stream"),
        label: tr("Flux de génération", "Generation stream"),
        reason: tr(
          "Sur /api/generate, le mode streaming renvoie des objets JSON successifs délimités par des retours à la ligne. Le client accumule les fragments jusqu’au signal de fin. Avec stream à false il reçoit un objet final unique.",
          "Streaming on /api/generate yields successive newline-delimited JSON objects. The client accumulates chunks until completion. Setting stream to false returns a single final object.",
        ),
      },
      {
        id: "fastapi",
        label: tr("Contrat applicatif", "App contract"),
        reason: tr(
          "Une API peut valider la sortie et masquer au client les différences de format. Sépare la durée de chargement à froid de celle de génération. Vérifie la destination réelle des requêtes avant d’utiliser des données confidentielles.",
          "An API can validate output and hide protocol differences. Separate cold loading time from generation time. Verify the actual destination of requests before using sensitive data.",
        ),
      },
    ],
    language: "Shell",
    code: "curl -fsS --max-time 5 http://127.0.0.1:11434/api/tags",
    correct: 0,
    quiz: tr(
      {
        question: "Le parseur échoue au deuxième objet. Que faire ?",
        answers: [
          "Lire le flux ligne par ligne",
          "Concaténer tous les objets avant un unique décodage",
        ],
        feedback:
          "Plusieurs objets JSON successifs ne forment pas un document JSON unique. Un fragment réseau peut contenir une partie de ligne.",
        expected:
          "Sur une instance locale en cours d’exécution, affiche les modèles installés sous models. Une liste vide signifie qu’aucun modèle local n’est répertorié.",
      },
      {
        question: "Parsing fails on the second object. What should change?",
        answers: [
          "Read the stream line by line",
          "Concatenate all objects for one JSON parse",
        ],
        feedback:
          "Multiple JSON objects do not form one JSON document. A network chunk may contain part of a line.",
        expected:
          "On a running local instance this lists installed models under models. An empty list means no local models are listed.",
      },
    ),
    reference: "https://docs.ollama.com/api/tags",
  },
  bedrock: {
    base: "cloud/aws",
    steps: [
      {
        id: "fastapi",
        transfer: tr("Filtre et requête", "Filter and query"),
        label: tr("Périmètre autorisé", "Access scope"),
        reason: tr(
          "Le backend authentifie le demandeur, résout son tenant puis construit une requête Retrieve. L’identité AWS permet d’appeler le service. Les droits métier sur les documents sont une seconde décision.",
          "Authenticate the caller, resolve the tenant and construct a Retrieve request on the backend. AWS identity permits the service call. Document-level business permissions are a separate decision.",
        ),
      },
      {
        id: "bedrock",
        transfer: tr("Résultats anonymisés", "De-identified results"),
        label: tr("Knowledge Base", "Knowledge Base"),
        reason: tr(
          "Une Knowledge Base s’appuie sur des données ingérées et un mécanisme de recherche. Retrieve renvoie des passages et des métadonnées. Séparer cette opération de la génération permet de contrôler exactement les preuves transmises.",
          "A Knowledge Base uses ingested data and a retrieval mechanism. Retrieve returns passages and metadata. Keeping retrieval separate from generation gives the application control over evidence handed to the model.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Test d’isolation", "Isolation test"),
        reason: tr(
          "Prépare deux documents synthétiques presque identiques, chacun avec un identifiant unique. Effectue une recherche par tenant et vérifie aussi les références retournées. Journalise des compteurs plutôt que des contenus privés.",
          "Create two nearly identical synthetic documents with unique IDs. Search as each tenant and check returned references too. Log counters instead of private content.",
        ),
      },
    ],
    language: "JSON",
    code: '{"retrievalQuery":{"text":"refund policy"},\n "retrievalConfiguration":{"vectorSearchConfiguration":{\n   "numberOfResults":3,\n   "filter":{"equals":{"key":"tenant","value":"A"}}\n }}}',
    correct: 1,
    quiz: tr(
      {
        question: "Un passage n’a pas de tenant. Quelle décision ?",
        answers: [
          "L’interpréter comme public",
          "Le bloquer et corriger l’ingestion",
        ],
        feedback:
          "Une information absente ne constitue pas un accord de partage. Teste aussi les changements de droits.",
        expected:
          "Corps Retrieve illustratif pour une base de test compatible avec ce filtre. L’identifiant de base se passe séparément. Vérifie tenant = A sur chaque résultat. Un appel réel peut être facturé.",
      },
      {
        question: "A passage has no tenant. What should happen?",
        answers: ["Treat it as public", "Block it and correct ingestion"],
        feedback:
          "Missing metadata is not a sharing grant. Test permission changes as well.",
        expected:
          "Sample Retrieve body for a compatible test knowledge base. Pass its ID separately. Check tenant = A on every result. Live calls may incur charges.",
      },
    ),
  },
  "azure-ai-search": {
    base: "cloud/azure",
    steps: [
      {
        id: "fastapi",
        transfer: tr("Mots et vecteur", "Terms and vector"),
        label: tr("Texte et filtre", "Query and filter"),
        reason: tr(
          "Le service envoie la recherche et les contraintes déduites de l’identité. Le champ de filtre doit être filterable et la liste des champs renvoyés doit rester minimale. Contrôle les droits sur chaque document exposé.",
          "Send the query and identity-derived restrictions from the service. Filter fields must be filterable and returned fields should be minimal. Verify access for each exposed document.",
        ),
      },
      {
        id: "azure-ai-search",
        transfer: tr("Rangs par méthode", "Ranks by method"),
        label: tr("Recherche hybride", "Hybrid search"),
        reason: tr(
          "Les recherches textuelle et vectorielle produisent des rangs distincts. RRF additionne des contributions issues des positions, plutôt que les scores bruts aux échelles différentes. Un reranker sémantique optionnel peut ensuite revoir les premiers candidats.",
          "Text and vector search yield separate rankings. RRF adds rank contributions since raw scores live on different scales. An optional semantic reranker can then revisit the leading candidates.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Mesure par segment", "Segment evaluation"),
        reason: tr(
          "Crée deux segments de test, références exactes et questions reformulées. À droits constants, compare les résultats de chaque voie, le classement fusionné puis le reranking. Surveille coût et latence par étape.",
          "Create exact-code and paraphrase test slices. Hold permissions constant and compare each retrieval path, fused ranking and subsequent reranking. Track cost and latency per stage.",
        ),
      },
    ],
    language: "JSON",
    code: '{"search":"CR-42","filter":"tenant eq \'A\'",\n "select":"id","top":3,"vectorFilterMode":"preFilter",\n "vectorQueries":[{"kind":"vector","fields":"vector",\n "vector":[1,0,0],"k":5}]}',
    correct: 0,
    quiz: tr(
      {
        question: "Un code rare est déformé. Que vérifier en premier ?",
        answers: [
          "La tokenisation et le champ exact",
          "Le nombre de tokens générés",
        ],
        feedback:
          "Le défaut est déjà visible dans les candidats. Isoler la recherche textuelle évite de modifier le générateur sans preuve.",
        expected:
          "Corps pour Search Documents avec champ tenant filtrable, champ id récupérable et champ vector de dimension 3. Utilise une version d’API compatible. Un appel réel peut être facturé.",
      },
      {
        question: "A rare code is distorted. What should you check first?",
        answers: [
          "Tokenization and the exact-match field",
          "Generated token count",
        ],
        feedback:
          "The fault is already visible in retrieval. Isolate lexical search before changing the generator.",
        expected:
          "Search Documents body for filterable tenant, retrievable id and a 3D vector field named vector. Use a compatible API version. A live call can incur charges.",
      },
    ),
    reference:
      "https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-query",
  },
  gemini: {
    base: "cloud/gcp",
    steps: [
      {
        id: "fastapi",
        transfer: tr("Lot et échéance", "Batch and deadline"),
        label: tr("Admission des lots", "Batch admission"),
        reason: tr(
          "Sépare les travaux asynchrones des requêtes interactives avant l’appel à Gemini sur Vertex AI. Attribue à chaque classe un plafond de concurrence et un délai. Une seule file laisse un lot retarder tous les utilisateurs.",
          "Separate asynchronous work from interactive requests before calling Gemini on Vertex AI. Give each class a concurrency ceiling and deadline. A single queue lets a batch delay interactive users.",
        ),
      },
      {
        id: "litellm",
        transfer: tr("Requête Vertex AI", "Vertex AI request"),
        label: tr("Contrat de reprise", "Retry contract"),
        reason: tr(
          "Si la gateway gère les reprises, désactive les reprises redondantes côté client. Inspecte les erreurs de capacité et la marge restante avant un nouvel essai. Un appel déjà accepté peut entraîner un coût même en cas de timeout local.",
          "If the gateway handles retries, disable redundant client retries. Inspect capacity responses and remaining time first. An accepted call can still incur cost after a local timeout.",
        ),
      },
      {
        id: "gemini",
        label: tr("Capacité disponible", "Available capacity"),
        reason: tr(
          "La capacité dépend du modèle, de la région et du mode souscrit. Une saturation temporaire et un plafond durable appellent des réponses différentes. Compare le débit réellement servi et les réponses 429 par classe de trafic.",
          "Capacity depends on model, region and serving arrangement. Temporary saturation and a sustained cap call for different responses. Compare actual throughput and 429s by traffic class.",
        ),
      },
    ],
    language: "Python",
    code: 'remaining, wait, service = 300, 410, 100\nprint("retry" if wait + service <= remaining else "defer")',
    correct: 1,
    quiz: tr(
      {
        question:
          "Il reste 300 ms et le délai minimal vaut 410 ms. Que faire ?",
        answers: ["Réessayer immédiatement", "Reporter le lot rejouable"],
        feedback:
          "L’attente seule dépasse la marge disponible. Pour une demande interactive, rends une erreur contrôlée plutôt qu’un succès fictif.",
        expected:
          "Le calcul local affiche defer, sans requête Google Cloud. Réserve aussi une marge de calcul pour toute nouvelle tentative.",
      },
      {
        question:
          "There are 300 ms left and the minimum delay is 410 ms. What now?",
        answers: ["Retry immediately", "Defer replayable batch work"],
        feedback:
          "Waiting alone exceeds the deadline. For an interactive request return a controlled failure rather than a false success.",
        expected:
          "The local calculation prints defer without a Google Cloud call. Include a service-time reserve for retries.",
      },
    ),
  },
  litellm: {
    base: "module/6",
    steps: [
      {
        id: "fastapi",
        transfer: tr("Alias et virtual key", "Alias and virtual key"),
        label: tr("Client applicatif", "Application client"),
        reason: tr(
          "Le backend transmet les messages et demande un nom logique comme support. Il présente une virtual key propre au service. Il conserve les règles métier, les droits documentaires et la décision d’exécuter une action.",
          "The backend submits messages using a logical name such as support. It presents a service-specific virtual key. It owns business rules, document access and the decision to execute actions.",
        ),
      },
      {
        id: "litellm",
        transfer: tr("Requête adaptée", "Adapted request"),
        label: tr("AI Gateway", "AI Gateway"),
        reason: tr(
          "Le proxy contrôle la clé et les limites configurées. Le Router choisit une cible éligible dans le groupe. L’adaptateur traduit les paramètres pour le fournisseur, puis normalise la réponse et les informations d’usage disponibles.",
          "The proxy checks the key and configured limits. The Router selects an eligible target from the group. An adapter translates parameters for the provider and normalizes its response and available usage data.",
        ),
      },
      {
        id: "vllm",
        label: tr("Inférence et retour", "Inference and return"),
        reason: tr(
          "Dans cette variante privée, un moteur vLLM compatible reçoit la requête et renvoie une réponse ou un flux. Le modèle hébergé doit accepter le format de chat et les outils demandés. Vérifie la fin du flux avant de déclarer le succès.",
          "In this private setup a compatible vLLM server receives the request and returns a reply or stream. The hosted model must accept the requested chat format and tools. Check stream completion before declaring success.",
        ),
      },
    ],
    language: "YAML",
    code: 'model_list:\n  - model_name: support\n    litellm_params:\n      model: azure/support-a\n      api_base: os.environ/AZURE_API_BASE\n      api_key: os.environ/AZURE_API_KEY\n      api_version: os.environ/AZURE_API_VERSION\n  - model_name: support-backup\n    litellm_params:\n      model: azure/support-b\n      api_base: os.environ/AZURE_BACKUP_BASE\n      api_key: os.environ/AZURE_BACKUP_KEY\n      api_version: os.environ/AZURE_API_VERSION\nrouter_settings:\n  num_retries: 1\n  timeout: 10\n  fallbacks: [{"support": ["support-backup"]}]\ngeneral_settings:\n  master_key: os.environ/LITELLM_MASTER_KEY\n  database_url: os.environ/DATABASE_URL',
    correct: 0,
    quiz: tr(
      {
        question:
          "Un utilisateur a déjà reçu le début de la réponse quand le moteur tombe. Quel comportement ?",
        answers: [
          "Signaler le flux incomplet et proposer une reprise explicite",
          "Concaténer la sortie du second modèle",
        ],
        feedback:
          "Une seconde génération peut répéter ou contredire le début reçu. Une reprise sûre suppose un contrat explicite de reprise et une vérification des actions déjà engagées.",
        expected:
          "Extrait config.yaml pour deux déploiements Azure de test existants. Adapte les noms, fournis les variables au processus et conserve la master key côté administration. Les virtual keys persistantes nécessitent la base. Les appels réels peuvent être facturés.",
      },
      {
        question:
          "The engine fails after the user sees the first chunk. How should the client react?",
        answers: [
          "Flag the incomplete stream and offer an explicit restart",
          "Append a second model’s output",
        ],
        feedback:
          "A second generation can repeat or contradict earlier text. Safe recovery requires an explicit resume contract and checking actions already started.",
        expected:
          "Sample config.yaml for two existing Azure test deployments. Adjust names, supply environment variables and keep the master key for administration. Persistent virtual keys require the database. Live calls can incur charges.",
      },
    ),
    reference: "https://docs.litellm.ai/docs/providers/azure",
  },
};
