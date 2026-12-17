// Prerequisites define a directed acyclic graph. Each stage adds the mechanism behind one concept.
const Mechanisms = {
  "debutant/0": {
    requires: [],
    steps: [
      {
        id: "fastapi",
        transfer: tr("Texte validé", "Validated text"),
        label: tr("Message reçu", "Incoming message"),
        reason: tr(
          "Le serveur vérifie d’abord qu’il a reçu du texte. Une règle teste ensuite une condition écrite à l’avance. Modifier un mot dans cette condition change immédiatement le classement, sans entraînement.",
          "The server first checks that the message contains text. A rule then evaluates a condition written in advance. Editing one word in that condition changes the decision immediately without training.",
        ),
      },
      {
        id: "scikit-learn",
        transfer: tr("Classe et score", "Class and score"),
        label: tr("Score appris", "Learned score"),
        reason: tr(
          "Un classifieur linéaire associe un poids à chaque indice. Il additionne les poids des indices présents et une constante. À l’entraînement, une erreur peut déplacer ces poids et donc la frontière entre deux catégories.",
          "A linear classifier assigns a weight to each clue. It adds the weights of the clues present and an intercept. Training errors can change these weights and move the boundary between two classes.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Décision vérifiée", "Checked decision"),
        reason: tr(
          "Le seuil transforme un score en décision. Le baisser peut rattraper des urgences et multiplier les fausses alertes. Consigne les deux effets sur des messages inédits pour comparer la règle au modèle.",
          "A threshold turns a score into a decision. Lowering it can catch missed emergencies while increasing false alarms. Record both effects on unseen messages to compare the rule with the model.",
        ),
      },
    ],
  },
  "debutant/1": {
    requires: ["debutant/0"],
    steps: [
      {
        id: "pandas",
        transfer: tr("Lignes ordonnées", "Ordered rows"),
        label: tr("Une ligne par événement", "One row per event"),
        reason: tr(
          "Choisis ce que représente une ligne et à quel instant elle existe. Si la même facture revient après une jointure, elle pèse plusieurs fois dans le calcul même si son contenu est identique.",
          "Define what one row represents and when it exists. If a join duplicates an invoice, that invoice carries extra weight in the calculation even when its contents are identical.",
        ),
      },
      {
        id: "numpy",
        transfer: tr("Matrice X et cible y", "Matrix X and target y"),
        label: tr("Matrice X", "Feature matrix X"),
        reason: tr(
          "Chaque colonne encode un indice mesurable au moment de décider. Les lignes forment une matrice X. Un code postal ressemble à un nombre, mais la différence entre deux codes a rarement un sens pour le modèle.",
          "Each column encodes a clue available at decision time. Together the rows form a matrix X. A postal code may look numeric, yet the difference between two codes rarely has a useful meaning for a model.",
        ),
      },
      {
        id: "scikit-learn",
        label: tr("Cible y", "Target y"),
        reason: tr(
          "La cible y doit rester alignée sur les lignes de X. Mélanger seulement X associe chaque réponse au mauvais dossier. Une cible observée plus tard peut servir à apprendre, à condition de rester hors des entrées.",
          "The target y must stay aligned with the rows of X. Shuffling X alone pairs answers with the wrong records. An outcome observed later can teach the model as long as it stays out of the inputs.",
        ),
      },
    ],
  },
  "debutant/2": {
    requires: ["debutant/1"],
    steps: [
      {
        id: "pandas",
        transfer: tr("Partitions isolées", "Isolated splits"),
        label: tr("Séparation", "Split"),
        reason: tr(
          "Sépare les données avant d’apprendre quoi que ce soit, même une moyenne de remplacement. Si plusieurs lignes décrivent la même personne, choisis si le test doit simuler une nouvelle personne ou une date future.",
          "Split before learning anything from data, even an average used to fill missing values. If several rows describe one person, decide whether the test represents an unseen person or a future date.",
        ),
      },
      {
        id: "scikit-learn",
        transfer: tr("Réglages et scores", "Settings and scores"),
        label: tr("Choix du réglage", "Model selection"),
        reason: tr(
          "Essaie plusieurs réglages sur la validation. En choisissant le meilleur, tu exploites déjà les particularités de ce lot. Son score devient optimiste si tu multiplies les essais.",
          "Compare settings on the validation set. Selecting a winner already takes advantage of that sample’s quirks. More trials increase the risk of an optimistic score.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Mesure finale", "Final measurement"),
        reason: tr(
          "Fige le modèle, la transformation et le seuil avant d’ouvrir le test. Enregistre la version du jeu et les erreurs par groupe. Si le test te fait changer le seuil, réserve un autre lot pour confirmer.",
          "Freeze the model, preprocessing and threshold before opening the test set. Log the dataset version and errors by group. If the test changes your threshold, reserve another sample for confirmation.",
        ),
      },
    ],
  },
  "debutant/3": {
    requires: ["debutant/2"],
    steps: [
      {
        id: "pandas",
        transfer: tr("Vrais et faux positifs", "True and false positives"),
        label: tr("Alertes émises", "Issued alerts"),
        reason: tr(
          "Pour la precision, prends toutes les alertes émises. Parmi elles, combien étaient justifiées ? C’est TP / (TP + FP), avec TP pour les vrais positifs et FP pour les fausses alertes. Sans alerte, le ratio est indéfini.",
          "For precision, start with all alerts raised. How many were warranted? Divide true positives TP by TP plus false positives FP. With no alerts, that fraction has no defined value.",
        ),
      },
      {
        id: "scikit-learn",
        transfer: tr("Matrice de confusion", "Confusion matrix"),
        label: tr("Cas à détecter", "Actual cases"),
        reason: tr(
          "Pour le recall, pars de tous les cas réellement positifs. Les oublis FN restent dans le dénominateur, soit TP / (TP + FN). Il faut donc aussi examiner les cas que le système a laissés passer.",
          "Recall starts from all actual positives. Misses FN stay in the denominator, giving TP / (TP + FN). You therefore need to examine cases the system let through as well.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Coût des erreurs", "Cost of errors"),
        reason: tr(
          "L’accuracy compte les bonnes décisions parmi toutes les décisions. Si les urgences sont rares, elle peut rester élevée quand on les manque toutes. Pour choisir un seuil, compare coût par oubli × FN + coût par fausse alerte × FP.",
          "Accuracy counts correct decisions across all cases. With rare emergencies it can stay high while missing every emergency. Compare thresholds using cost per miss × FN plus cost per false alarm × FP.",
        ),
      },
    ],
  },
  "debutant/4": {
    requires: ["debutant/0"],
    steps: [
      {
        id: "hugging-face",
        transfer: tr("Identifiants de tokens", "Token IDs"),
        label: tr("Texte vers identifiants", "Text to IDs"),
        reason: tr(
          "Le tokenizer découpe le texte selon un vocabulaire et convertit chaque morceau en identifiant. Espaces, accents et langue influencent le découpage. Compte les tokens avec le tokenizer et le format de chat du modèle visé.",
          "A tokenizer splits text using a vocabulary and turns pieces into IDs. Spaces, accents and language affect the split. Count tokens using the intended model’s tokenizer and chat template.",
        ),
      },
      {
        id: "vllm",
        transfer: tr("Fragments de texte", "Text chunks"),
        label: tr("Attention au contexte", "Context attention"),
        reason: tr(
          "Pour prédire la suite, le modèle pondère les positions précédentes par un mécanisme appelé attention. La fenêtre disponible doit accueillir aussi les consignes, les outils et la place réservée à la réponse.",
          "The model uses attention to weight earlier positions when predicting what comes next. The context window must also accommodate instructions, tool descriptions and room for the reply.",
        ),
      },
      {
        id: "fastapi",
        label: tr("Réponse progressive", "Streamed reply"),
        reason: tr(
          "Le modèle produit des scores pour les suites possibles. Un choix de token modifie le contexte du choix suivant. Le serveur peut envoyer le texte par fragments, dont les frontières ne coïncident pas forcément avec les tokens.",
          "The model scores possible continuations. Each token choice changes the context for the next one. A server may stream the text in chunks whose boundaries need not match individual tokens.",
        ),
      },
    ],
  },
  "debutant/5": {
    requires: ["debutant/4"],
    steps: [
      {
        id: "langchain",
        transfer: tr("Consigne et schéma", "Instructions and schema"),
        label: tr("Contrat de tâche", "Task contract"),
        reason: tr(
          "Sépare les instructions stables des données fournies par le client. Définis la tâche, les champs autorisés et le comportement si une information manque. Délimiter les données aide à lire le prompt, sans garantir leur innocuité.",
          "Separate stable instructions from customer data. Define the task, permitted fields and what to do when information is missing. Delimiters clarify the prompt but cannot make untrusted content safe.",
        ),
      },
      {
        id: "ollama",
        transfer: tr("Objet à valider", "Object to validate"),
        label: tr("Objet JSON", "JSON object"),
        reason: tr(
          "Un objet JSON associe des clés à des valeurs typées. Le nombre 10 et la chaîne « 10 » peuvent s’afficher de façon similaire. Un calcul sur le second exige une conversion explicite ou une politique de validation.",
          "A JSON object maps keys to typed values. The number 10 and the string “10” can look similar. Computing with the latter requires explicit conversion or a validation policy.",
        ),
      },
      {
        id: "fastapi",
        label: tr("Validation métier", "Business checks"),
        reason: tr(
          "Un schéma vérifie la forme, les types et certaines contraintes. Un identifiant bien formé peut désigner le mauvais client. Le serveur doit encore contrôler son existence et les droits de la personne avant toute action.",
          "A schema checks structure, types and selected constraints. A well-formed identifier may belong to the wrong customer. The server still needs to check existence and permissions before acting.",
        ),
      },
    ],
  },
  "debutant/6": {
    requires: ["debutant/4"],
    steps: [
      {
        id: "qdrant",
        transfer: tr("Passages et sources", "Passages and sources"),
        label: tr("Passages autorisés", "Permitted passages"),
        reason: tr(
          "La recherche réduit un corpus à quelques passages candidats. Un passage proche du sujet peut traiter une autre date ou un autre produit. Filtre les droits dès la recherche et conserve les identifiants des résultats.",
          "Retrieval narrows a collection down to a few passages. A relevant passage may cover another date or product. Enforce access constraints during retrieval and retain the result IDs.",
        ),
      },
      {
        id: "langchain",
        transfer: tr("Faits et citations", "Claims and citations"),
        label: tr("Affirmations", "Claims"),
        reason: tr(
          "Découpe la réponse en affirmations vérifiables. Pour chacune, cherche la phrase qui permet de la déduire, avec ses conditions et exceptions. Si deux versions divergent, il faut résoudre la version applicable ou s’abstenir.",
          "Split the answer into verifiable claims. For each, locate the supporting sentence, including conditions and exceptions. When versions conflict, identify the applicable one or abstain.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Preuves revues", "Reviewed evidence"),
        reason: tr(
          "Une citation rend le contrôle possible si elle désigne un passage et une version. Évalue séparément la part des citations qui soutiennent leur phrase et la part des affirmations qui disposent d’une preuve.",
          "A citation is verifiable when it points to a specific passage and version. Measure separately the share of citations that support their claims and the share of claims backed by evidence.",
        ),
      },
    ],
  },
  "debutant/7": {
    requires: ["debutant/0"],
    steps: [
      {
        id: "jupyter",
        transfer: tr("Valeur de test", "Test value"),
        label: tr("Valeur et type", "Value and type"),
        reason: tr(
          "Une affectation comme n = 3 lie un nom à une valeur. Une nouvelle affectation change ce que désigne le nom. Dans un notebook, l’ordre réel d’exécution des cellules détermine la valeur courante.",
          "An assignment such as n = 3 binds a name to a value. A later assignment changes what the name refers to. In a notebook the actual order of cell execution determines its current value.",
        ),
      },
      {
        id: "fastapi",
        transfer: tr("Décision observée", "Observed decision"),
        label: tr("Seuil vérifié", "Checked threshold"),
        reason: tr(
          "Une comparaison produit True ou False pour deux nombres ordinaires. La différence entre supérieur et supérieur ou égal porte sur la frontière. Teste juste en dessous, exactement au seuil et juste au-dessus.",
          "Comparing two ordinary numbers produces True or False. The difference between greater than and greater than or equal lies at the boundary. Test just below, exactly at and just above it.",
        ),
      },
      {
        id: "opentelemetry",
        label: tr("Branche exécutée", "Executed branch"),
        reason: tr(
          "Dans une chaîne if, elif, else, seule la première branche vraie est exécutée, sinon le else éventuel. Deux if séparés peuvent tous deux agir. Enregistre le nom de la branche choisie sans journaliser les données brutes.",
          "An if, elif, else chain executes the first true branch or the optional else. Two independent if statements can both run. Record which branch ran without logging raw inputs.",
        ),
      },
    ],
  },
  "debutant/8": {
    requires: ["debutant/7"],
    steps: [
      {
        id: "numpy",
        transfer: tr("Copie des données", "Data transfer"),
        label: tr("Tableau en RAM", "Array in RAM"),
        reason: tr(
          "Le CPU prépare les entrées, organise les tâches et lance le travail sur l’accélérateur. Si le transfert entre mémoire hôte et GPU prend plus de temps que le calcul économisé, le programme peut ralentir.",
          "The CPU prepares inputs, schedules work and launches accelerator operations. When moving data between host and device costs more than the saved compute time, the program can slow down.",
        ),
      },
      {
        id: "pytorch",
        transfer: tr("Adresses et dimensions", "Addresses and dimensions"),
        label: tr("Tenseurs sur GPU", "GPU tensors"),
        reason: tr(
          "Le GPU exécute de nombreux groupes de threads. Il est efficace quand beaucoup d’éléments subissent des opérations semblables et que les lectures sont bien regroupées. Peu de travail parallèle laisse des unités inoccupées.",
          "A GPU executes many groups of threads. It works well when many elements undergo similar operations and memory reads are grouped efficiently. Too little parallel work leaves processing units idle.",
        ),
      },
      {
        id: "pytorch",
        label: tr("Kernel CUDA", "CUDA kernel"),
        reason: tr(
          "Un kernel est une fonction lancée sur le GPU. Dans une grille à une dimension, l’indice global vaut numéro du bloc × taille du bloc + indice local. Le dernier bloc doit tester la limite si la taille ne tombe pas juste.",
          "A kernel is a function launched on the GPU. In one dimension the global index is block number × block size + local index. The last block must check the boundary when the size is not an exact multiple.",
        ),
      },
    ],
  },
  "module/0": {
    requires: ["debutant/6", "debutant/4"],
    steps: [
      {
        id: "hugging-face",
        transfer: tr("Vecteur de requête", "Query vector"),
        label: tr("Découpage et index", "Chunks and index"),
        reason: tr(
          "Découpe aux frontières de sens, puis garde titre, version, droits et identifiant parent. Un index accélère la sélection en évitant de tout relire. Si une exception est séparée de sa clause, récupère aussi le passage voisin autorisé.",
          "Split at meaningful boundaries and retain the title, version, permissions and parent ID. An index speeds up selection by avoiding a full scan. If a clause loses its exception, retrieve the permitted neighboring passage too.",
        ),
      },
      {
        id: "qdrant",
        transfer: tr("Top k autorisé", "Permitted top k"),
        label: tr("Vecteurs compatibles", "Compatible vectors"),
        reason: tr(
          "Un encodeur transforme la requête et les passages en listes de nombres dans un espace commun. Le cosinus compare leur orientation par produit scalaire divisé par les deux normes. Des vecteurs de même longueur issus de modèles incompatibles restent incomparables.",
          "An encoder maps query and passages to vectors in a shared space. Cosine similarity divides the dot product by both vector lengths to compare orientation. Equal dimensions alone cannot make vectors from incompatible models comparable.",
        ),
      },
      {
        id: "langchain",
        label: tr("Sélection et contexte", "Selection and context"),
        reason: tr(
          "Un reranker relit chaque paire question et passage d’une liste courte. Il peut remonter un bon passage mal classé, mais il ne peut retrouver un absent. Mesure la présence de la preuve avant puis après ce tri et après la coupe du contexte.",
          "A reranker scores each query and passage pair on a shortlist. It can promote a poorly ranked passage but cannot recover one that never made the list. Track evidence before and after reranking and context truncation.",
        ),
      },
    ],
  },
  "module/1": {
    requires: ["module/0", "debutant/3"],
    steps: [
      {
        id: "pandas",
        transfer: tr("Faits attendus", "Expected facts"),
        label: tr("Jeu de référence", "Reference set"),
        reason: tr(
          "Fige pour chaque question la date, les faits attendus, les variantes acceptées et les documents autorisés. Ajoute des questions sans réponse. Sinon un système qui invente systématiquement une réponse peut paraître meilleur.",
          "For each question fix the date, expected facts, acceptable variants and permitted sources. Include unanswerable questions. Otherwise a system that always invents an answer can appear better.",
        ),
      },
      {
        id: "langchain",
        transfer: tr("Scores par question", "Per-question scores"),
        label: tr("Vérification des faits", "Claim checks"),
        reason: tr(
          "Compare chaque affirmation aux passages effectivement fournis au modèle. Une affirmation exacte provenant d’un autre document reste sans preuve dans ce test. Un juge automatique doit être calibré sur des désaccords relus par des humains.",
          "Compare each claim with the passages actually supplied to the model. A correct claim from another document remains unsupported in this test. Calibrate an automated judge against disagreements reviewed by people.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Comparaison appariée", "Paired evaluation"),
        reason: tr(
          "La couverture rapporte les faits attendus retrouvés à tous les faits attendus. Une réponse prudente peut être fidèle et incomplète. Compare les mêmes questions et publie séparément les refus corrects, surtout quand aucun fait n’est attendu.",
          "Coverage divides expected facts present by all expected facts. A cautious answer can be faithful yet incomplete. Compare identical questions and report correct abstentions separately, especially when no facts are expected.",
        ),
      },
    ],
  },
  "module/2": {
    requires: ["debutant/5", "debutant/6"],
    steps: [
      {
        id: "langchain",
        transfer: tr("Nom et arguments", "Name and arguments"),
        label: tr("Plan et état", "Plan and state"),
        reason: tr(
          "Un agent choisit une prochaine action d’après un objectif et un état. Un workflow fixe déjà l’ordre des opérations. Si chaque demande suit le même chemin, un workflow simplifie les tests et évite des décisions coûteuses.",
          "An agent chooses its next action from a goal and current state. A workflow can fix the order in advance. If every request takes the same path, a fixed workflow simplifies testing and saves model decisions.",
        ),
      },
      {
        id: "mcp",
        transfer: tr(
          "Ordre et identité vérifiée",
          "Action and verified identity",
        ),
        label: tr("Appel structuré", "Structured call"),
        reason: tr(
          "Le modèle propose un nom d’outil et des arguments. Le client vérifie la forme, puis le service vérifie l’identité, la ressource et les droits. Le schéma d’un outil ne suffit jamais à autoriser une opération métier.",
          "The model proposes a tool name and arguments. The client checks their shape, then the service verifies identity, resource and permissions. A tool schema alone can never authorize a business operation.",
        ),
      },
      {
        id: "fastapi",
        label: tr("Résultat et arrêt", "Outcome and stop"),
        reason: tr(
          "Le résultat revient dans l’état de l’agent. Un timeout peut cacher une écriture réussie. Consulte le statut avec un identifiant métier stable avant de recommencer. Arrête la boucle à la réussite, au refus ou à la limite prévue.",
          "The result feeds back into the agent’s state. A timeout may hide a successful write. Look up the status with a stable business ID before retrying. End the loop on success, denial or a predefined limit.",
        ),
      },
    ],
  },
  "module/3": {
    requires: ["debutant/1", "debutant/2", "debutant/3"],
    steps: [
      {
        id: "pandas",
        transfer: tr("Features et labels", "Features and labels"),
        label: tr("Exemples étiquetés", "Labeled samples"),
        reason: tr(
          "Le choix de la cible détermine ce que le modèle peut apprendre. Prédire les incidents déjà signalés peut reproduire les habitudes de signalement. Vérifie la définition du label et sa disponibilité avant de choisir l’algorithme.",
          "The target determines what a model can learn. Predicting reported incidents may reproduce reporting habits. Inspect how labels are defined and when they become available before choosing an algorithm.",
        ),
      },
      {
        id: "scikit-learn",
        transfer: tr("Modèle et métriques", "Model and metrics"),
        label: tr("Fonction de perte", "Loss function"),
        reason: tr(
          "Une loss transforme l’écart entre prédiction et cible en coût d’entraînement. Le carré de l’écart pénalise fortement les grands écarts. La métrique métier peut compter autrement, par exemple selon le coût d’un retard.",
          "A loss function turns the gap between prediction and target into a training cost. Squaring the gap penalizes large errors heavily. Business metrics may weigh errors differently, such as by the cost of a delay.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Essai contrôlé", "Controlled run"),
        reason: tr(
          "L’apprentissage ajuste les paramètres pour réduire la perte sur les données vues. Une baisse sur ces données accompagnée d’une hausse en validation suggère un surapprentissage. Compare avec une règle simple et vérifie aussi le découpage.",
          "Training adjusts parameters to reduce loss on seen data. Falling training loss alongside rising validation loss suggests overfitting. Compare with a simple rule and verify how the data was split.",
        ),
      },
    ],
  },
  "module/4": {
    requires: ["module/3"],
    steps: [
      {
        id: "numpy",
        transfer: tr("Tenseur d’entrée", "Input tensor"),
        label: tr("Somme pondérée", "Weighted sum"),
        reason: tr(
          "Un neurone calcule une somme de valeurs multipliées par leurs poids et ajoute un biais. La fonction d’activation transforme ce résultat. ReLU garde les valeurs positives et met les valeurs négatives à zéro.",
          "A neuron computes a weighted sum and adds a bias. An activation function transforms that result. ReLU keeps positive values and maps negative ones to zero.",
        ),
      },
      {
        id: "pytorch",
        transfer: tr("Perte et graphe", "Loss and graph"),
        label: tr("Graphe de calcul", "Computation graph"),
        reason: tr(
          "Une couche regroupe plusieurs transformations. Empiler uniquement des opérations affines se ramène à une seule opération affine. Les activations non linéaires permettent de représenter des frontières plus complexes.",
          "A layer groups multiple transformations. A stack of affine operations reduces to one affine operation. Nonlinear activations allow the network to represent more complex boundaries.",
        ),
      },
      {
        id: "pytorch",
        label: tr("Gradient puis mise à jour", "Gradient then update"),
        reason: tr(
          "La rétropropagation applique la règle de dérivation en chaîne pour calculer la sensibilité de la perte à chaque poids. Avec une descente simple, nouveau poids = ancien poids moins pas × gradient. Un pas trop grand peut augmenter la perte.",
          "Backpropagation applies the chain rule to find how sensitive loss is to each weight. In plain gradient descent the next weight equals the old weight minus step size × gradient. An oversized step may increase loss.",
        ),
      },
    ],
  },
  "module/5": {
    requires: ["module/4", "module/1"],
    steps: [
      {
        id: "hugging-face",
        transfer: tr("Poids de référence", "Base weights"),
        label: tr("Révision de base", "Base revision"),
        reason: tr(
          "Un checkpoint regroupe des paramètres appris. Fige aussi le tokenizer, le format des messages et la licence. Si les faits changent souvent, évalue d’abord une recherche documentaire qui permet de corriger les sources sans réentraîner.",
          "A checkpoint stores learned parameters. Pin the tokenizer, message format and license too. If facts change often, first evaluate retrieval so sources can be updated without retraining.",
        ),
      },
      {
        id: "pytorch",
        transfer: tr("Rang et perte", "Rank and loss"),
        label: tr("Poids entraînables", "Trainable weights"),
        reason: tr(
          "Un adaptateur change le comportement à partir d’une base conservée. Geler les poids de base évite leurs mises à jour, mais les activations de la passe avant et les calculs de gradient nécessaires aux adaptateurs consomment toujours de la mémoire.",
          "An adapter changes behavior while retaining a base model. Freezing base weights avoids updating them, yet forward activations and gradient computations needed by adapters still consume memory.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Rang et évaluation", "Rank and evaluation"),
        reason: tr(
          "Pour une matrice de sortie m par n, LoRA apprend une correction factorisée en m par r et r par n. Elle contient r × (m + n) coefficients au lieu de m × n. Teste le rang r sur la tâche cible et sur les aptitudes à préserver.",
          "For an m by n weight matrix, LoRA trains a correction factored into m by r and r by n matrices. That takes r × (m + n) entries instead of m × n. Evaluate rank r on the target task and on capabilities worth retaining.",
        ),
      },
    ],
  },
  "module/6": {
    requires: ["debutant/8", "debutant/4"],
    steps: [
      {
        id: "hugging-face",
        transfer: tr("Prompt tokenisé", "Tokenized prompt"),
        label: tr("Longueur du prompt", "Prompt length"),
        reason: tr(
          "La longueur utile inclut le format du chat et les descriptions d’outils. Mesure séparément les distributions de tokens entrants et sortants. Une moyenne unique peut masquer une petite population de requêtes très longues.",
          "Effective length includes chat formatting and tool descriptions. Measure incoming and outgoing token distributions separately. A single average can hide a small population of very long requests.",
        ),
      },
      {
        id: "vllm",
        transfer: tr("Temps et compteurs", "Timings and counters"),
        label: tr("Prefill et KV cache", "Prefill and KV cache"),
        reason: tr(
          "Le prefill traite les positions connues du prompt et prépare les clés et valeurs d’attention. Le temps au premier token inclut aussi le réseau et la file. Une hausse de cette durée ne suffit donc pas à incriminer le GPU.",
          "Prefill processes known prompt positions and prepares attention keys and values. Time to first token also includes transit and queueing. A higher value alone cannot identify the GPU as the cause.",
        ),
      },
      {
        id: "opentelemetry",
        label: tr("Intervalles de sortie", "Output intervals"),
        reason: tr(
          "Chaque token choisi conditionne le suivant en décodage autorégressif classique. Le serveur peut faire avancer plusieurs requêtes ensemble. Mesure l’intervalle entre tokens côté moteur et entre fragments côté client pour repérer une mise en tampon.",
          "In ordinary autoregressive decoding each chosen token conditions the next one. A server may advance many requests together. Compare engine token intervals with client chunk intervals to spot buffering.",
        ),
      },
    ],
  },
  "module/7": {
    requires: ["module/2"],
    steps: [
      {
        id: "fastapi",
        transfer: tr("Identité déléguée", "Delegated identity"),
        label: tr("Identité validée", "Verified identity"),
        reason: tr(
          "Le serveur déduit l’identité d’un justificatif vérifié. Distingue la personne, le service qui agit et l’organisation visée. Copier le champ client d’un prompt vers une politique permettrait au texte de choisir ses propres droits.",
          "The server derives identity from verified credentials. Distinguish the user, acting service and target organization. Copying a customer field from a prompt into policy would let text choose its own permissions.",
        ),
      },
      {
        id: "mcp",
        transfer: tr("Périmètre du worker", "Worker scope"),
        label: tr("Périmètre des outils", "Tool scope"),
        reason: tr(
          "Décris une permission par sujet, action, ressource et conditions. Pouvoir lister un outil ne donne aucun droit sur tous ses objets. Le service métier réévalue l’autorisation sur la ressource exacte au moment d’agir.",
          "Describe permission by subject, action, resource and conditions. Discovering a tool confers no rights to all of its objects. The business service reevaluates permission on the exact resource at execution time.",
        ),
      },
      {
        id: "kubernetes",
        label: tr("Identité du worker", "Worker identity"),
        reason: tr(
          "Le compte de service limite les opérations du worker sur l’API Kubernetes. Il ne décide pas quels dossiers sont visibles dans l’application. Teste les deux frontières séparément, avec un cas permis et un cas refusé à chacune.",
          "The service account limits worker operations against the Kubernetes API. It does not determine which customer records an app may display. Test both boundaries independently with an allowed and a denied case for each.",
        ),
      },
    ],
  },
  "module/8": {
    requires: ["debutant/3", "module/6"],
    steps: [
      {
        id: "prometheus",
        transfer: tr("Fenêtre de l’alerte", "Alert interval"),
        label: tr("Signal agrégé", "Aggregate signal"),
        reason: tr(
          "Un compteur cumule les événements. Son taux sur une fenêtre révèle les changements de rythme. Calcule la part des erreurs à partir des totaux et non de la moyenne des pourcentages de machines aux volumes différents.",
          "A counter accumulates events. Its rate over a window reveals changes in pace. Compute the error share from totals because averaging percentages across machines with different traffic gives each machine the same weight.",
        ),
      },
      {
        id: "opentelemetry",
        transfer: tr("Cas à reproduire", "Case to replay"),
        label: tr("Chronologie", "Timeline"),
        reason: tr(
          "Une trace relie les opérations d’une requête par un contexte propagé. Identifie les intervalles en série et en parallèle. Une trace échantillonnée aide au diagnostic, mais elle ne mesure pas à elle seule la proportion des clients touchés.",
          "A trace links operations within a request using propagated context. Identify sequential and parallel intervals. A sampled trace helps diagnosis but cannot by itself measure the proportion of customers affected.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Qualité à version fixe", "Versioned quality"),
        reason: tr(
          "Relie la régression à une version de modèle, de prompt et d’index. Rejoue un jeu autorisé en ne changeant qu’un élément. Les métriques de service mesurent la disponibilité et la vitesse, une évaluation distincte mesure la justesse.",
          "Tie regressions to model, prompt and index versions. Replay an approved set while changing one element at a time. Service metrics measure availability and speed while a separate evaluation measures correctness.",
        ),
      },
    ],
  },
  "expert/0": {
    requires: ["debutant/7", "module/6"],
    steps: [
      {
        id: "fastapi",
        transfer: tr("Requêtes admises", "Admitted requests"),
        label: tr("Demandes offertes", "Offered load"),
        reason: tr(
          "Distingue les demandes envoyées par seconde de celles réellement admises. Un test fermé attend une réponse avant de repartir. Quand le service ralentit, ce mécanisme réduit la charge injectée et peut masquer la saturation.",
          "Distinguish requests sent per second from requests admitted. A closed test waits for a response before sending more. A slowdown then reduces offered load and can hide saturation.",
        ),
      },
      {
        id: "vllm",
        transfer: tr("Compteurs du moteur", "Engine counters"),
        label: tr("Débit utile", "Goodput"),
        reason: tr(
          "Compte les réponses correctes rendues à temps. Des erreurs rapides peuvent gonfler le débit apparent. Compare des charges avec des distributions de longueurs similaires, car la génération de longs textes mobilise le moteur plus longtemps.",
          "Count correct replies served within the deadline. Fast errors can inflate apparent throughput. Compare workloads with similar length distributions because generating long replies ties up the engine for longer.",
        ),
      },
      {
        id: "prometheus",
        label: tr("Stock en attente", "Backlog"),
        reason: tr(
          "Sur une fenêtre, la variation du stock en attente vaut entrées dans la file moins démarrages moins abandons. En régime stable, la loi de Little relie le nombre moyen dans le système au débit effectif multiplié par le temps moyen de séjour.",
          "Over a window, queue size changes by entries minus starts minus abandonments. In stable conditions Little’s law relates the mean number in the system to effective throughput multiplied by mean time in the system.",
        ),
      },
    ],
  },
  "expert/1": {
    requires: ["module/6", "module/4"],
    steps: [
      {
        id: "hugging-face",
        transfer: tr("Longueurs et config", "Lengths and config"),
        label: tr("Tokens conservés", "Retained tokens"),
        reason: tr(
          "Additionne le prompt et la sortie déjà générée pour chaque séquence active. Avec une attention complète, une séquence plus longue ajoute des positions à conserver. Une fenêtre glissante peut modifier ce décompte.",
          "For each active sequence, add prompt length and generated tokens so far. Full attention retains more positions as the sequence grows. Sliding-window attention can change this count.",
        ),
      },
      {
        id: "pytorch",
        transfer: tr("Octets par position", "Bytes per position"),
        label: tr("Taille par token", "Bytes per token"),
        reason: tr(
          "Pour chaque couche, le vecteur de requête est comparé aux clés des positions accessibles. Les poids obtenus aident à combiner les valeurs. À précision identique, pour deux tenseurs de même taille, compte 2 × couches × têtes KV × dimension par tête × octets par élément par token.",
          "The attention query is compared with keys at visible positions. The resulting weights combine values. With common precision and equal tensor sizes, bytes per token equal 2 × layers × KV heads × head dimension × bytes per element.",
        ),
      },
      {
        id: "vllm",
        label: tr("Blocs de mémoire", "Memory blocks"),
        reason: tr(
          "Multiplie ce coût par la somme des longueurs actives. En pratique, l’allocation par blocs, les préfixes partagés et la répartition sur plusieurs GPU changent la mémoire observée. Réserve aussi de la place pour les poids et les buffers.",
          "Multiply by total active sequence length. Block allocation, shared prefixes and multi-GPU partitioning affect observed memory. Reserve headroom for weights and temporary buffers too.",
        ),
      },
    ],
  },
  "expert/2": {
    requires: ["debutant/8", "module/4"],
    steps: [
      {
        id: "pytorch",
        transfer: tr("Kernel mesuré", "Measured kernel"),
        label: tr("Opérations utiles", "Useful operations"),
        reason: tr(
          "Identifie le kernel mesuré et la précision numérique. Le plafond de calcul est le nombre maximal d’opérations par seconde pour ce chemin matériel. Le pic annoncé pour une autre précision fausse la comparaison.",
          "Identify the kernel and numeric precision. The compute ceiling is the maximum operations per second on that hardware path. Using a peak quoted for another precision distorts the comparison.",
        ),
      },
      {
        id: "pytorch",
        transfer: tr("FLOP et octets", "FLOP and bytes"),
        label: tr("Octets transférés", "Bytes transferred"),
        reason: tr(
          "Compte les octets lus et écrits au niveau mémoire étudié. Réutiliser une donnée déjà chargée peut réduire les transferts sans réduire les opérations. Ne mélange pas le débit de la mémoire GPU avec celui du lien CPU vers GPU.",
          "Count bytes read and written at the memory level under study. Reusing an already loaded value may cut transfers without reducing operations. Keep GPU memory bandwidth separate from the CPU to GPU link.",
        ),
      },
      {
        id: "jupyter",
        label: tr("Borne Roofline", "Roofline bound"),
        reason: tr(
          "L’intensité vaut opérations / octets transférés. Multiplie-la par les octets par seconde et prends le minimum avec le plafond de calcul. Cette borne laisse de côté les attentes et la synchronisation. Mesure ensuite l’écart au plafond.",
          "Intensity is operations divided by bytes moved. Multiply by bytes per second and take the smaller of this rate and peak compute. This ceiling omits waits and synchronization. Measure the gap to it.",
        ),
      },
    ],
  },
  "expert/3": {
    requires: ["expert/0", "expert/1"],
    steps: [
      {
        id: "fastapi",
        transfer: tr("Demandes en attente", "Pending requests"),
        label: tr("Horodatage", "Arrival time"),
        reason: tr(
          "Conserve l’heure d’arrivée par requête. Deux demandes du même lot finissent parfois ensemble, mais celle qui arrive en premier attend plus longtemps. Mesure cette attente séparément du calcul.",
          "Record arrival times per request. Two requests in the same batch may finish together while the earlier one waits longer. Measure that wait separately from computation.",
        ),
      },
      {
        id: "vllm",
        transfer: tr("Histogrammes de temps", "Timing histograms"),
        label: tr("Ordonnancement", "Scheduling"),
        reason: tr(
          "Un lot fixe attend une taille ou un délai. Le continuous batching peut intégrer et retirer des séquences entre des itérations de génération. Le nombre de tokens à traiter et la place dans le KV cache bornent le travail admissible.",
          "A fixed batch waits for size or timeout. Continuous batching can add and retire sequences between generation iterations. Token workload and KV cache space constrain admission.",
        ),
      },
      {
        id: "prometheus",
        label: tr("Débit et latence", "Throughput and latency"),
        reason: tr(
          "Un lot plus gros peut améliorer le débit global tout en dégradant la latence des premières arrivées. Compare la distribution du temps au premier token et des intervalles de sortie à charge offerte identique.",
          "A larger batch can raise aggregate throughput while worsening latency for early arrivals. Compare time to first token and output interval distributions under identical offered load.",
        ),
      },
    ],
  },
  "expert/4": {
    requires: ["module/8"],
    steps: [
      {
        id: "fastapi",
        transfer: tr("Contexte de trace", "Trace context"),
        label: tr("Contexte initial", "Initial context"),
        reason: tr(
          "Le service ouvre une opération racine ou rejoint un contexte reçu et accepté. Propager le contexte aux appels sortants relie les traces entre services. Un en-tête perdu peut scinder une requête en deux traces.",
          "A service starts a root operation or joins an accepted incoming context. Passing context on outbound calls ties services together. A lost header can split one request into two traces.",
        ),
      },
      {
        id: "opentelemetry",
        transfer: tr("Spans horodatés", "Timestamped spans"),
        label: tr("Intervalles des spans", "Span intervals"),
        reason: tr(
          "Un span a un début, une fin et des attributs. La durée du parent peut inclure tous ses enfants. Additionner parent et enfants compte le même temps plusieurs fois. Compare les intervalles en tenant compte des horloges.",
          "A span has a start, an end and attributes. A parent may already include every child’s duration. Adding parent and child durations double counts time. Compare intervals while accounting for clock offsets.",
        ),
      },
      {
        id: "jupyter",
        label: tr("Chemin critique", "Critical path"),
        reason: tr(
          "Identifie ce que la réponse doit attendre. Pour deux branches requises en parallèle, la dernière à finir fixe la reprise. Accélérer la branche déjà terminée peut ne rien changer. Un appel asynchrone hors réponse est à traiter à part.",
          "Identify what the response depends on. For two required parallel branches, the later finish sets the join time. Speeding up the earlier one may have no effect. Treat background work separately.",
        ),
      },
    ],
  },
  "expert/5": {
    requires: ["debutant/3"],
    steps: [
      {
        id: "pandas",
        transfer: tr("Paires de textes", "Text pairs"),
        label: tr("Corpus annoté", "Labeled corpus"),
        reason: tr(
          "La transcription de référence définit les mots à compter. Fige les règles de casse, ponctuation, nombres et hésitations avant de comparer. La même normalisation s’applique à la référence et à la sortie.",
          "The reference transcript defines the words counted. Freeze rules for case, punctuation, numbers and hesitations before comparing. Apply identical normalization to reference and hypothesis.",
        ),
      },
      {
        id: "jupyter",
        transfer: tr("S, D, I et taille", "S, D, I and length"),
        label: tr("Distance d’édition", "Edit distance"),
        reason: tr(
          "Un alignement cherche le coût minimal pour transformer la référence en hypothèse avec substitutions S, suppressions D et insertions I de coût unitaire. Plusieurs alignements peuvent atteindre le même minimum.",
          "Alignment minimizes the cost of turning the reference into the hypothesis using unit-cost substitutions S, deletions D and insertions I. Several alignments may achieve the same minimum.",
        ),
      },
      {
        id: "mlflow",
        label: tr("WER du corpus", "Corpus WER"),
        reason: tr(
          "Le WER du corpus vaut la somme de S, D et I divisée par le nombre total de mots de référence. Les insertions peuvent le faire dépasser 100 %. Si le total de référence est nul, mesure les insertions sur silence séparément.",
          "Corpus WER divides total S, D and I by the total reference word count. Insertions can push it above 100%. With zero reference words the ratio cannot be computed. Report insertions on silence separately.",
        ),
      },
    ],
  },
  "expert/6": {
    requires: ["module/8", "expert/0"],
    steps: [
      {
        id: "kubernetes",
        transfer: tr("Révision servie", "Served revision"),
        label: tr("Versions isolées", "Isolated versions"),
        reason: tr(
          "Garde une version stable en service et identifie chaque révision. La part de pods mis à jour ne garantit pas la même part de requêtes. Mesure le trafic réellement servi par chaque version.",
          "Keep a stable version serving and identify each revision. The fraction of updated pods need not match the fraction of traffic. Measure the requests each version actually served.",
        ),
      },
      {
        id: "prometheus",
        transfer: tr("Taux par version", "Rates by release"),
        label: tr("Taux par cohorte", "Cohort rates"),
        reason: tr(
          "Divise les erreurs de chaque groupe par ses propres requêtes. Vérifie que longueurs de prompt, régions et heures restent comparables. Un canary réservé aux dossiers difficiles peut paraître moins bon à modèle identique.",
          "Divide errors in each group by that group’s requests. Check that prompt lengths, regions and times remain comparable. A canary receiving difficult requests can look worse even with an identical model.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Critère de promotion", "Promotion criteria"),
        reason: tr(
          "Fixe avant l’essai les seuils de sécurité, le volume minimal et la fenêtre d’observation. Une fuite de données impose l’arrêt immédiat. Pour une petite variation de qualité, estime l’incertitude avant de généraliser.",
          "Set safety thresholds, minimum sample size and observation period beforehand. A data leak warrants an immediate stop. Estimate uncertainty before rolling out on a small quality difference.",
        ),
      },
    ],
  },
  "expert/7": {
    requires: ["module/8", "expert/6"],
    steps: [
      {
        id: "fastapi",
        transfer: tr("Bons et mauvais événements", "Good and bad events"),
        label: tr("Événement éligible", "Eligible event"),
        reason: tr(
          "Définis le dénominateur avec le métier. Pour un SLI de disponibilité, décide ce qui constitue une demande valide et une réponse utile. Si un timeout disparaît des logs serveur, mesure aussi depuis le client.",
          "Define the denominator with stakeholders. For availability, specify a valid request and a useful response. If timeouts vanish from server logs, measure from the client as well.",
        ),
      },
      {
        id: "prometheus",
        transfer: tr("Budget restant", "Remaining budget"),
        label: tr("Objectif sur la fenêtre", "Window target"),
        reason: tr(
          "L’objectif associe un seuil et une période. Pour un objectif par requête, agrège les bons événements puis divise par le total éligible. Une moyenne simple des ratios horaires donnerait autant de poids aux heures creuses.",
          "An objective combines a target and a period. For a request-based target sum good events and divide by eligible events. Averaging hourly ratios would give quiet hours equal weight.",
        ),
      },
      {
        id: "kubernetes",
        label: tr("Décision de livraison", "Release decision"),
        reason: tr(
          "Le budget théorique vaut (1 − objectif) × volume éligible de la période. Le burn rate divise la fraction d’erreurs observée par la fraction tolérée. Un taux supérieur à 1 consomme le budget trop vite s’il persiste à trafic comparable.",
          "The theoretical allowance is (1 − target) × eligible volume over the period. Burn rate divides observed error fraction by allowed error fraction. Above 1, sustained errors consume the budget too quickly at comparable traffic.",
        ),
      },
    ],
  },
  "cloud/aws": {
    requires: ["module/7", "module/0"],
    steps: [
      {
        id: "fastapi",
        transfer: tr("Filtre de tenant", "Tenant filter"),
        label: tr("Contexte de confiance", "Trusted context"),
        reason: tr(
          "Un tenant représente une organisation isolée des autres. Résous son identifiant depuis la session vérifiée côté serveur. Si plusieurs organisations sont possibles, vérifie l’appartenance à celle choisie avant la recherche.",
          "A tenant is an organization isolated from its peers. Resolve its ID from a verified server session. If the person belongs to several organizations, verify membership of the selected one before retrieval.",
        ),
      },
      {
        id: "bedrock",
        transfer: tr("Passages et attributs", "Passages and attributes"),
        label: tr("Attributs indexés", "Indexed attributes"),
        reason: tr(
          "À l’ingestion, associe à chaque document une métadonnée de tenant fiable. Vérifie sa présence, son type et sa propagation aux passages dans le stockage utilisé. Un changement de droits peut nécessiter une nouvelle synchronisation.",
          "At ingestion attach a trusted tenant attribute to each document. Verify its presence, type and propagation to chunks in the chosen store. Permission changes may require resynchronization.",
        ),
      },
      {
        id: "bedrock",
        label: tr("Résultats filtrés", "Filtered results"),
        reason: tr(
          "Pour Retrieve, le serveur construit le filtre d’égalité sur le champ indexé. Confirme que le stockage le prend en charge. Rejette tout résultat hors périmètre avant la génération et rattache chaque citation au document autorisé.",
          "For Retrieve, the server builds an equality filter on the indexed field. Confirm store support. Reject out-of-scope results before generation and tie each citation to a permitted source.",
        ),
      },
    ],
  },
  "cloud/azure": {
    requires: ["module/0"],
    steps: [
      {
        id: "azure-ai-search",
        transfer: tr("Requête commune", "Shared query"),
        label: tr("Classement lexical", "Lexical ranking"),
        reason: tr(
          "La recherche textuelle favorise les termes discriminants. L’analyseur peut découper un identifiant à ses tirets. Inspecte les tokens et réserve un champ exact pour les références qui doivent correspondre caractère par caractère.",
          "Text search rewards discriminating terms. An analyzer may split a hyphenated code. Inspect tokens and keep an exact field for identifiers that must match character for character.",
        ),
      },
      {
        id: "azure-ai-search",
        transfer: tr("Résultats et rangs", "Results and ranks"),
        label: tr("Liste vectorielle", "Vector list"),
        reason: tr(
          "La requête encodée retrouve des paraphrases mais peut rapprocher deux versions presque identiques. Utilise des encodeurs compatibles et impose le même périmètre d’accès aux deux voies de recherche.",
          "Encoded queries can find paraphrases yet place near-identical versions close together. Use compatible encoders and enforce the same access scope on both retrieval paths.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Fusion et mesure", "Fusion and measurement"),
        reason: tr(
          "RRF additionne des contributions issues des rangs. À poids égaux une présence au rang r apporte 1 / (k + r). La constante k de fusion diffère du nombre de voisins demandés. Compare les classements sur des questions fixes.",
          "RRF adds contributions from ranks. With equal weights each occurrence at rank r contributes 1 / (k + r). The fusion constant k differs from the requested neighbor count. Compare rankings on fixed queries.",
        ),
      },
    ],
  },
  "cloud/gcp": {
    requires: ["expert/0", "module/8"],
    steps: [
      {
        id: "gemini",
        transfer: tr("429 et délai conseillé", "429 and suggested wait"),
        label: tr("Refus de capacité", "Capacity rejection"),
        reason: tr(
          "Une réponse 429 peut refléter un quota ou une capacité partagée sous pression. Inspecte l’erreur, la région et le mode de capacité. Une limite durable appelle une modification de charge ou de quota.",
          "A 429 may indicate quota exhaustion or pressure on shared capacity. Inspect the error, region and capacity mode. A sustained limit calls for traffic shaping or a quota change.",
        ),
      },
      {
        id: "litellm",
        transfer: tr("Essais par demande", "Attempts per request"),
        label: tr("Politique de reprise", "Retry policy"),
        reason: tr(
          "Choisis une seule couche responsable des reprises. Trois tentatives côté application et trois côté gateway peuvent multiplier une demande en neuf appels. Mesure les appels réels par demande et borne le délai total.",
          "Choose one layer to own retries. Three attempts in the app and three at the gateway can turn one request into nine calls. Measure actual calls per request and cap end-to-end time.",
        ),
      },
      {
        id: "prometheus",
        label: tr("Pression de la file", "Queue pressure"),
        reason: tr(
          "Un backoff exponentiel allonge l’attente après chaque échec. Un aléa appelé jitter désynchronise les clients. Si le délai minimal et le temps de service attendu dépassent la marge restante, reporte un lot ou termine proprement.",
          "Exponential backoff lengthens the wait after each failure. Jitter randomizes timing across clients. If minimum wait and expected service time exceed the remaining deadline, defer a batch job or return a controlled failure.",
        ),
      },
    ],
  },
  "project/0": {
    requires: ["module/3", "debutant/2"],
    steps: [
      {
        id: "pandas",
        transfer: tr("Données disponibles à temps", "Time-valid records"),
        label: tr("Instant de référence", "Decision timestamp"),
        reason: tr(
          "Pour chaque ligne, conserve la date de décision et la date réelle de disponibilité de chaque information. Une transaction antérieure enregistrée le lendemain était encore inconnue au moment de décider.",
          "Keep both decision time and actual availability time for every feature. An earlier transaction recorded the next day was still unknown at decision time.",
        ),
      },
      {
        id: "scikit-learn",
        transfer: tr("Indices et scores par pli", "Fold indices and scores"),
        label: tr("Pipeline par pli", "Per-fold pipeline"),
        reason: tr(
          "Un transformateur ajusté sur tout le jeu peut transmettre la distribution du futur. Place-le dans un pipeline ajusté à chaque pli. Compare les performances avec et sans les variables dont la provenance reste incertaine.",
          "A transformer fitted on the full dataset can convey future distributions. Fit it inside each training fold. Compare performance with and without features of uncertain provenance.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Audit de la découpe", "Split audit"),
        reason: tr(
          "Sépare par temps pour prévoir le futur et par groupe pour tester sur des entités inédites. Si les deux conditions comptent, impose les deux explicitement. Archive les identifiants de partition et une baseline reproductible.",
          "Split by time to predict the future and by group to test on unseen entities. If both matter enforce both explicitly. Archive partition IDs and a reproducible baseline.",
        ),
      },
    ],
  },
  "project/1": {
    requires: ["module/0", "module/1"],
    steps: [
      {
        id: "qdrant",
        transfer: tr("Passages candidats", "Candidate passages"),
        label: tr("Preuve retrouvée", "Retrieved evidence"),
        reason: tr(
          "Cherche l’identifiant du passage attendu dans les premiers résultats autorisés. Une absence peut venir de l’ingestion, du découpage, des filtres ou du classement. Vérifie la présence du document dans l’index avant de retoucher le prompt.",
          "Look for the expected passage ID among permitted top results. Missing evidence can stem from ingestion, splitting, filtering or ranking. Check that the document is indexed before editing prompts.",
        ),
      },
      {
        id: "langchain",
        transfer: tr("Contexte et réponse", "Context and reply"),
        label: tr("Preuve transmise", "Delivered evidence"),
        reason: tr(
          "Compare les identifiants récupérés et ceux du contexte final après tri, déduplication et troncature. Une source peut avoir gardé son titre et perdu sa phrase décisive. Contrôle les extraits exacts dans un jeu anonymisé.",
          "Compare retrieved IDs with the final context after ranking, deduplication and truncation. A source may keep its title and lose the decisive sentence. Check exact fragments in an anonymized test set.",
        ),
      },
      {
        id: "mlflow",
        label: tr("Preuve utilisée", "Used evidence"),
        reason: tr(
          "Injecte la preuve correcte dans une seconde exécution contrôlée. Si la réponse reste fausse, examine l’ambiguïté des instructions, les passages contradictoires et le modèle. Répète sur plusieurs cas avant de conclure.",
          "Supply the correct evidence in a second controlled run. If the answer remains wrong, examine ambiguous instructions, contradictory passages and model behavior. Repeat across cases before drawing a conclusion.",
        ),
      },
    ],
  },
  "project/2": {
    requires: ["expert/6", "expert/7", "expert/4"],
    steps: [
      {
        id: "opentelemetry",
        transfer: tr("Durées par version", "Durations by release"),
        label: tr("Durée de bout en bout", "End-to-end duration"),
        reason: tr(
          "Fixe les bornes de mesure côté utilisateur. Pour un flux, distingue le premier fragment utile de la fin de réponse. Identifie les abandons et timeouts afin de ne pas limiter le bilan aux requêtes achevées.",
          "Define measurement boundaries from the user’s perspective. For a stream separate first useful output from completion. Account for cancellations and timeouts to avoid reporting only finished requests.",
        ),
      },
      {
        id: "prometheus",
        transfer: tr("Seuil de rollback", "Rollback threshold"),
        label: tr("Distribution p95", "p95 distribution"),
        reason: tr(
          "Le p95 est le seuil sous lequel se situent environ 95 % des durées. Pour agréger plusieurs instances, réunis les distributions compatibles avant de calculer le quantile. La moyenne des p95 locaux ne donne pas le p95 global.",
          "The p95 is a threshold below which roughly 95% of durations fall. Merge compatible distributions before computing the quantile across replicas. Averaging local p95 values does not yield the global p95.",
        ),
      },
      {
        id: "kubernetes",
        label: tr("Retour contrôlé", "Controlled rollback"),
        reason: tr(
          "Prépare un plan de retour avec une révision connue, des dépendances compatibles et un critère de rétablissement. Une restauration des pods ne restaure pas automatiquement l’index ni les données migrées. Vérifie le rétablissement côté client.",
          "Prepare a rollback with a known revision, compatible dependencies and an explicit recovery criterion. Restoring pods does not automatically restore the index or migrated data. Confirm recovery from the client side.",
        ),
      },
    ],
  },
};
