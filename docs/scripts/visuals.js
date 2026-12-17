// Concept maps compare ideas or follow a real sequence. Only a sequence gets arrows.
const ConceptFlow = (() => {
  const T = tr;
  const records = {
    "debutant/0": {
      kind: "or",
      icons: ["branch", "net", "target"],
      captions: T(
        ["Condition écrite", "Poids appris", "Résultat proposé"],
        ["Written condition", "Learned weights", "Proposed result"],
      ),
      essential: T(
        "Une règle applique une condition. Un modèle apprend comment combiner des indices. Les deux peuvent se tromper.",
        "A rule applies a condition. A model learns how to combine clues. Either can be wrong.",
      ),
      detail: T(
        "Un modèle peut produire un score continu. Le seuil qui transforme ce score en décision peut rester une règle choisie par une personne.",
        "A model can produce a continuous score. A human can still set the threshold that turns it into a decision.",
      ),
    },
    "debutant/1": {
      kind: "split",
      icons: ["row", "cols", "last"],
      captions: T(
        ["Une ligne", "Indices disponibles", "Valeur à prédire"],
        ["One row", "Available clues", "Target value"],
      ),
      essential: T(
        "Dans un tableau supervisé, chaque ligne relie ce qu’on sait déjà à ce qu’on cherche à prédire.",
        "In a supervised dataset, each row links what we know to what we want to predict.",
      ),
      detail: T(
        "Le label peut arriver plus tard. Une feature doit être accessible au moment de la prédiction, même si sa colonne existe déjà dans le fichier historique.",
        "A label can arrive later. A feature must be available at prediction time, even if its column already exists in historical data.",
      ),
    },
    "debutant/2": {
      kind: "then",
      icons: ["slope", "tune", "target"],
      captions: T(
        ["Ajuster", "Choisir", "Mesurer"],
        ["Fit", "Select", "Measure"],
      ),
      essential: T(
        "Les données d’entraînement règlent le modèle. La validation guide les choix. Le test estime la performance sur des données réservées.",
        "Training data fits the model. Validation guides choices. A held-out test estimates performance.",
      ),
      detail: T(
        "Deux copies du même document dans des lots différents peuvent fausser le résultat. Regroupe les copies avant le découpage.",
        "Copies of a document in different splits can distort results. Group duplicates before splitting.",
      ),
    },
    "debutant/3": {
      kind: "parallel",
      icons: ["prec", "rec", "acc"],
      captions: T(
        ["Parmi les alertes", "Parmi les urgences", "Sur tous les cas"],
        ["Of all alerts", "Of actual emergencies", "Across all cases"],
      ),
      essential: T(
        "La différence est le dénominateur. Compte d’abord les éléments du groupe qui t’intéresse.",
        "The denominator makes the difference. Start by counting the members of the group you care about.",
      ),
      detail: T(
        "Une seule alerte correcte sur dix urgences peut donner 100 % de precision et 10 % de recall si aucune autre alerte ne part. Sans alerte, la precision est indéfinie.",
        "One correct alert for ten emergencies can give 100% precision and 10% recall if no other alerts fire. With no alerts the denominator is zero, so precision requires an explicit convention.",
      ),
    },
    "debutant/4": {
      kind: "then",
      icons: ["tokens", "stack", "generate"],
      captions: T(
        ["Unité de texte", "Tokens visibles", "Token suivant"],
        ["Text unit", "Visible tokens", "Next token"],
      ),
      essential: T(
        "Le modèle attribue des probabilités aux prochains tokens. Le token sélectionné rejoint le contexte du tour suivant.",
        "The model assigns probabilities to possible next tokens. The selected token joins the context for the next step.",
      ),
      detail: T(
        "Une forte probabilité décrit la suite du texte selon le modèle. Pour vérifier une affirmation, il faut une preuve indépendante.",
        "A high probability concerns the text continuation under the model. A factual claim needs independent evidence.",
      ),
    },
    "debutant/5": {
      kind: "then",
      icons: ["lines", "json", "gate"],
      captions: T(
        ["Décrire", "Structurer", "Vérifier"],
        ["Describe", "Structure", "Check"],
      ),
      essential: T(
        "La consigne exprime le besoin. JSON organise les valeurs. Le schéma fixe les formes acceptées.",
        "The instruction describes the goal. JSON structures values. A schema defines accepted shapes.",
      ),
      detail: T(
        "Un montant négatif est un nombre valide en JSON. Pour le refuser, ajoute une contrainte de minimum et contrôle aussi les règles métier.",
        "A negative amount is a valid JSON number. Reject it with a minimum constraint and check business rules too.",
      ),
    },
    "debutant/6": {
      kind: "then",
      icons: ["search", "proof", "cite"],
      captions: T(
        ["Trouver", "Vérifier", "Attribuer"],
        ["Find", "Verify", "Attribute"],
      ),
      essential: T(
        "Une recherche propose des passages. Une preuve justifie une affirmation. La citation permet de la contrôler.",
        "Search proposes passages. Evidence supports a claim. A citation lets the reader check it.",
      ),
      detail: T(
        "Un extrait peut citer le bon produit et la mauvaise date. Vérifie le périmètre et la version avant de conclure.",
        "A passage can name the right product and the wrong date. Check scope and version before drawing a conclusion.",
      ),
    },
    "debutant/7": {
      kind: "then",
      icons: ["value", "compare", "branch"],
      captions: T(
        ["Valeur", "Vrai ou faux", "Chemin choisi"],
        ["Value", "True or false", "Selected path"],
      ),
      essential: T(
        "Python évalue la condition, puis exécute la branche correspondante.",
        "Python evaluates the condition and runs the matching branch.",
      ),
      detail: T(
        "Avec if et elif, la première condition vraie l’emporte. Avec deux if distincts, les deux blocs peuvent s’exécuter.",
        "With if and elif, the first true condition wins. With separate if statements, both blocks can run.",
      ),
    },
    "debutant/8": {
      kind: "parallel",
      icons: ["chip", "grid", "code"],
      captions: T(
        ["Piloter", "Paralléliser", "Programmer"],
        ["Coordinate", "Parallelize", "Program"],
      ),
      essential: T(
        "Le CPU coordonne le travail. Le GPU peut exécuter de nombreux calculs en parallèle. CUDA permet de programmer des GPU NVIDIA.",
        "A CPU coordinates work. A GPU can run many calculations in parallel. CUDA is a platform for programming NVIDIA GPUs.",
      ),
      detail: T(
        "Si le transfert des données prend plus de temps que le calcul économisé, le GPU peut ralentir le traitement complet.",
        "If moving the data takes longer than the computation saved, using a GPU can slow down the whole operation.",
      ),
    },
    "module/0": {
      kind: "parallel",
      icons: ["stack", "vector", "rank"],
      captions: T(
        ["Organiser", "Représenter", "Ordonner"],
        ["Organize", "Represent", "Order"],
      ),
      essential: T(
        "L’index organise les passages. Les embeddings permettent de mesurer une proximité. Le classement décide quoi examiner en premier.",
        "An index organizes passages. Embeddings support similarity comparisons. Ranking decides what to inspect first.",
      ),
      detail: T(
        "On peut calculer les embeddings avant de construire l’index vectoriel. À la requête, un reranker ne peut reclasser que les passages retrouvés.",
        "Embeddings can be computed before building the vector index. At query time a reranker can only reorder retrieved passages.",
      ),
    },
    "module/1": {
      kind: "parallel",
      icons: ["lines", "proof", "rec"],
      captions: T(
        ["Attendus", "Faits justifiés", "Faits couverts"],
        ["Expected facts", "Supported claims", "Facts covered"],
      ),
      essential: T(
        "La fidélité porte sur les affirmations produites. La couverture porte sur les informations attendues.",
        "Faithfulness checks the claims made. Coverage checks the information expected.",
      ),
      detail: T(
        "Une réponse brève peut être entièrement justifiée et omettre la moitié des faits requis. Mesure les deux dimensions séparément.",
        "A short answer may be fully supported and omit half the required facts. Measure both dimensions separately.",
      ),
    },
    "module/2": {
      kind: "then",
      icons: ["target", "tool", "loop"],
      captions: T(
        ["But à atteindre", "Action permise", "Retour observé"],
        ["Goal", "Allowed action", "Observed result"],
      ),
      essential: T(
        "Un agent choisit une action, lit son résultat et décide de continuer ou de s’arrêter.",
        "An agent chooses an action, reads the outcome and decides whether to continue or stop.",
      ),
      detail: T(
        "Après un timeout, une écriture peut déjà avoir eu lieu. Vérifie son état avant de la relancer. Une clé d’idempotence permet au service de reconnaître une même opération.",
        "After a timeout a write may already have succeeded. Check its state before retrying. An idempotency key lets the service recognize the same operation.",
      ),
    },
    "module/3": {
      kind: "then",
      icons: ["slope", "residual", "tune"],
      captions: T(
        ["Prédire", "Mesurer l’écart", "Ajuster"],
        ["Predict", "Measure error", "Update"],
      ),
      essential: T(
        "La fonction de perte mesure le coût d’une erreur. L’apprentissage cherche des paramètres qui réduisent cette perte.",
        "A loss function measures the cost of a prediction error. Training seeks parameters that reduce the loss.",
      ),
      detail: T(
        "L’erreur quadratique donne plus de poids aux grands écarts. Doubler l’écart multiplie sa contribution par quatre. Avec l’erreur absolue, elle double.",
        "Squared error emphasizes large misses. Doubling a residual quadruples its contribution. With absolute error, it doubles.",
      ),
    },
    "module/4": {
      kind: "then",
      icons: ["neuron", "net", "backward"],
      captions: T(
        ["Combiner", "Transformer", "Calculer les gradients"],
        ["Combine", "Transform", "Compute gradients"],
      ),
      essential: T(
        "Le calcul avance vers la prédiction. La rétropropagation remonte le réseau pour calculer comment la perte dépend de chaque paramètre.",
        "Computation runs forward to a prediction. Backpropagation works backward to compute how loss depends on each parameter.",
      ),
      detail: T(
        "Le gradient indique une sensibilité locale. L’optimiseur décide ensuite de la mise à jour. Un pas trop grand peut augmenter la perte.",
        "A gradient measures local sensitivity. The optimizer then computes an update. A step that is too large can increase loss.",
      ),
    },
    "module/5": {
      kind: "parallel",
      icons: ["grid", "adapter", "lowrank"],
      captions: T(
        ["Poids d’origine", "Paramètres ajoutés", "Deux petites matrices"],
        ["Original weights", "Added parameters", "Two small matrices"],
      ),
      essential: T(
        "LoRA apprend une correction de faible rang des poids d’une couche pendant que ses poids d’origine restent gelés.",
        "LoRA learns a low-rank weight update for a layer while keeping its original weights frozen.",
      ),
      detail: T(
        "Pour une matrice de taille m × n, deux facteurs de rang interne r utilisent r × (m + n) paramètres. Le gain dépend de r et des couches ciblées.",
        "For an m × n matrix, two factors of inner dimension r use r × (m + n) parameters. Savings depend on r and the layers targeted.",
      ),
    },
    "module/6": {
      kind: "then",
      icons: ["tokens", "grid", "generate"],
      captions: T(
        ["Unités du prompt", "Contexte initial", "Suite du texte"],
        ["Prompt units", "Initial context", "Continuation"],
      ),
      essential: T(
        "Le prefill traite le prompt et prépare la première prédiction. Le décodage produit la suite en réutilisant le contexte.",
        "Prefill processes the prompt and prepares the first prediction. Decoding continues the sequence using that context.",
      ),
      detail: T(
        "Le délai avant le premier token peut inclure réseau et file d’attente. Pour évaluer le décodage, mesure aussi le délai entre tokens après le premier.",
        "Time to first token can include network and queueing delays. To assess decoding, also measure gaps between tokens after the first.",
      ),
    },
    "module/7": {
      kind: "then",
      icons: ["identity", "key", "gate"],
      captions: T(
        ["Qui demande ?", "Quel droit ?", "Quelle décision ?"],
        ["Who asks?", "Which right?", "Which decision?"],
      ),
      essential: T(
        "L’identité désigne le demandeur. Une politique définit les droits. Le service vérifie l’opération sur la ressource visée.",
        "Identity tells you who is asking. A policy defines permissions. The service checks the operation against the target resource.",
      ),
      detail: T(
        "Le droit de lire un document ne donne pas celui de l’envoyer. Contrôle séparément l’action, la destination et le périmètre de l’utilisateur.",
        "Reading a document does not grant permission to send it. Check the action, destination and user scope separately.",
      ),
    },
    "module/8": {
      kind: "then",
      icons: ["plot", "trace", "proof"],
      captions: T(
        ["Détecter", "Localiser", "Vérifier la qualité"],
        ["Detect", "Locate", "Check quality"],
      ),
      essential: T(
        "Une métrique signale un changement. Une trace situe le travail effectué. Une évaluation mesure la qualité du résultat.",
        "A metric signals a change. A trace locates the work performed. An evaluation measures output quality.",
      ),
      detail: T(
        "Une réponse HTTP 200 peut contenir une affirmation fausse. Relie les évaluations à la version et à la trace en évitant les données sensibles.",
        "An HTTP 200 response may contain a false claim. Link evaluations to the version and trace without exposing sensitive data.",
      ),
    },
    "expert/0": {
      kind: "parallel",
      icons: ["arrive", "depart", "queue"],
      captions: T(
        ["Demandes reçues", "Demandes finies", "Travail en attente"],
        ["Incoming requests", "Completed requests", "Pending work"],
      ),
      essential: T(
        "Quand les arrivées dépassent durablement la capacité, le travail en attente s’accumule si aucune demande n’est rejetée ou abandonnée.",
        "When arrivals persistently exceed capacity, pending work accumulates unless requests are rejected or abandoned.",
      ),
      detail: T(
        "Sur une période, entrées moins sorties mesure la variation du nombre de demandes dans le système, y compris celles en cours. Pour isoler la file, retranche les démarrages et les abandons en file des entrées en file.",
        "Over an interval, entries minus exits gives the change in requests in the system, including active work. For the queue alone, subtract starts and queue abandonments from queue entries.",
      ),
    },
    "expert/1": {
      kind: "then",
      icons: ["tokens", "kv", "stack"],
      captions: T(
        ["Position", "Deux vecteurs par tête", "Mémoire réutilisée"],
        ["Position", "Two vectors per head", "Reusable memory"],
      ),
      essential: T(
        "À chaque couche d’attention concernée, les clés servent au calcul des poids d’attention. Les valeurs sont combinées selon ces poids. Le KV cache évite de les recalculer.",
        "In each relevant attention layer, keys help compute attention weights. Values are combined using those weights. The KV cache avoids recomputing keys and values.",
      ),
      detail: T(
        "À précision fixe et en attention complète, doubler la longueur mise en cache double les données KV. Le nombre de têtes KV peut être inférieur au nombre de têtes de requête.",
        "With fixed precision and full attention, doubling cached length doubles KV data. The number of KV heads can be smaller than the number of query heads.",
      ),
    },
    "expert/2": {
      kind: "parallel",
      icons: ["grid", "stream", "roof"],
      captions: T(
        [
          "Opérations par seconde",
          "Octets par seconde",
          "Opérations par octet",
        ],
        ["Operations per second", "Bytes per second", "Operations per byte"],
      ),
      essential: T(
        "Le modèle Roofline borne le débit de calcul par le plus petit de deux plafonds. Le premier vient du calcul, le second de la mémoire.",
        "The Roofline model bounds compute throughput by the lower of two ceilings. One comes from compute, the other from memory.",
      ),
      detail: T(
        "Débit ≤ min(pic de calcul, bande passante × intensité). Choisis le même niveau mémoire pour le trafic mesuré et la bande passante. Le plafond reste théorique.",
        "Throughput ≤ min(peak compute, bandwidth × intensity). Use the same memory level for measured traffic and bandwidth. The ceiling remains theoretical.",
      ),
    },
    "expert/3": {
      kind: "then",
      icons: ["arrive", "batch", "grid"],
      captions: T(
        ["Requêtes séparées", "Lot constitué", "Travail parallèle"],
        ["Separate requests", "Form a batch", "Parallel work"],
      ),
      essential: T(
        "Regrouper des requêtes peut améliorer le débit du GPU. Les premières attendent parfois que le lot se forme.",
        "Grouping requests can improve GPU throughput. Early arrivals may wait for a batch to form.",
      ),
      detail: T(
        "Limiter le délai de formation du lot ne borne pas la latence totale. Un GPU occupé peut ajouter de l’attente avant même l’exécution.",
        "A batching delay limit does not cap total latency. A busy GPU can add waiting time before execution.",
      ),
    },
    "expert/4": {
      kind: "parallel",
      icons: ["trace", "span", "critical"],
      captions: T(
        ["Vue globale", "Durée locale", "Chemin critique"],
        ["Whole request", "One operation", "Critical path"],
      ),
      essential: T(
        "Une trace regroupe les spans. Les dépendances déterminent quelles opérations empêchent réellement la réponse de partir.",
        "A trace groups spans. Dependencies determine which operations actually delay the response.",
      ),
      detail: T(
        "Deux branches de 20 et 50 ms démarrent ensemble. Si la suite attend les deux, elle démarre après 50 ms, hors surcoût. Accélérer la branche de 20 ms seule ne change rien.",
        "Two branches of 20 and 50 ms start together. Waiting for both takes 50 ms excluding overhead. Speeding up the 20 ms branch alone changes nothing.",
      ),
    },
    "expert/5": {
      kind: "then",
      icons: ["tokens", "align", "residual"],
      captions: T(
        ["Texte attendu", "Écarts minimaux", "Taux d’erreur"],
        ["Expected text", "Minimum edits", "Error rate"],
      ),
      essential: T(
        "Le WER rapporte le nombre minimal d’éditions de mots au nombre de mots de la référence.",
        "WER divides the minimum number of word edits by the reference word count.",
      ),
      detail: T(
        "WER = (substitutions + suppressions + insertions) / mots de référence. Les insertions peuvent porter le résultat au-delà de 100 %. Une référence vide exige une convention explicite.",
        "WER = (substitutions + deletions + insertions) / reference words. Insertions can push it above 100%. An empty reference needs an explicit convention.",
      ),
    },
    "expert/6": {
      kind: "merge",
      icons: ["lines", "split", "gate"],
      captions: T(
        ["Version stable", "Groupe exposé", "Étendre ou arrêter"],
        ["Stable version", "Exposed group", "Expand or stop"],
      ),
      essential: T(
        "Le canary expose une fraction du trafic à une nouvelle version. On compare son comportement à celui de la version stable sur une période commune.",
        "A canary exposes a share of traffic to a new version. Compare its behavior with the stable version over the same period.",
      ),
      detail: T(
        "Si les requêtes longues vont surtout au canary, un p95 plus élevé peut venir du trafic. Compare des groupes similaires et documente les critères d’arrêt à l’avance.",
        "If most long requests go to the canary, traffic mix can explain a higher p95. Compare similar groups and define stop criteria in advance.",
      ),
    },
    "expert/7": {
      kind: "parallel",
      icons: ["plot", "target", "budget"],
      captions: T(
        ["Mesure", "Objectif", "Marge d’erreur"],
        ["Measurement", "Objective", "Error allowance"],
      ),
      essential: T(
        "Le SLI mesure le service rendu. Le SLO fixe une cible sur une fenêtre. Le budget exprime la part d’échecs tolérée.",
        "An SLI measures delivered service. An SLO sets a target over a window. The budget expresses the allowed fraction of failures.",
      ),
      detail: T(
        "Sur 10 000 requêtes éligibles, un SLO de réussite de 99,9 % autorise 10 échecs. Un objectif fondé sur le temps utiliserait une autre unité.",
        "For 10,000 eligible requests, a 99.9% success SLO allows 10 failures. A time-based objective would use a different unit.",
      ),
    },
    "cloud/aws": {
      kind: "then",
      icons: ["identity", "last", "gate"],
      captions: T(
        ["Identité vérifiée", "Attribut du document", "Accès restreint"],
        ["Verified identity", "Document attribute", "Restricted access"],
      ),
      essential: T(
        "L’application déduit le tenant de l’identité vérifiée et limite la recherche aux documents que ce tenant peut consulter.",
        "The application derives the tenant from verified identity and restricts retrieval to documents that tenant may access.",
      ),
      detail: T(
        "Le filtre de métadonnées complète les contrôles d’accès. Si l’identité ou le tenant manque, refuse la recherche. Un identifiant fourni dans le prompt n’est pas une preuve.",
        "A metadata filter complements access controls. Deny retrieval if identity or tenant is missing. A tenant ID supplied in the prompt proves nothing.",
      ),
    },
    "cloud/azure": {
      kind: "merge",
      icons: ["search", "vector", "rank"],
      captions: T(
        ["Recherche lexicale", "Recherche vectorielle", "Classement fusionné"],
        ["Lexical search", "Vector search", "Fused ranking"],
      ),
      essential: T(
        "Une recherche hybride combine deux listes de résultats. L’une privilégie les mots, l’autre la proximité des vecteurs.",
        "Hybrid search combines two result lists. One favors matching terms, the other favors nearby vectors.",
      ),
      detail: T(
        "Avec RRF sans pondération, chaque liste contenant le document contribue pour 1 / (k + rang), à partir du rang 1. On additionne les contributions de rang, pas les scores bruts.",
        "With unweighted RRF, every list containing the document contributes 1 / (k + rank), starting at rank 1. Add rank contributions, not raw search scores.",
      ),
    },
    "cloud/gcp": {
      kind: "parallel",
      icons: ["gate", "loop", "wait"],
      captions: T(
        ["Signal de limite", "Nouvel essai", "Délai croissant"],
        ["Limit signal", "Another attempt", "Increasing delay"],
      ),
      essential: T(
        "Un HTTP 429 signale une limitation. Identifie la cause et vérifie le délai restant avant de décider si un nouvel essai est utile.",
        "HTTP 429 signals a limit. Identify the cause and check the remaining time before deciding whether another attempt is useful.",
      ),
      detail: T(
        "Pour une erreur transitoire, espace les tentatives avec un délai croissant plafonné et une part aléatoire. Une limite durable appelle une réduction de charge ou une révision du quota.",
        "For transient errors, space retries with capped increasing delays and jitter. A persistent limit calls for lower load or a quota review.",
      ),
    },
    "project/0": {
      kind: "then",
      icons: ["time", "gate", "split"],
      captions: T(
        ["Fixer la date", "Écarter le futur", "Séparer les lots"],
        ["Set a cutoff", "Exclude future data", "Split the data"],
      ),
      essential: T(
        "Pour évaluer une prédiction, reconstruis ce qui était connu au moment de décider et conserve un test indépendant.",
        "To evaluate a prediction, reconstruct what was knowable at decision time and keep an independent test set.",
      ),
      detail: T(
        "Ajuster une normalisation sur tout le jeu peut déjà révéler de l’information du test. Estime ses paramètres sur l’entraînement puis réutilise-les tels quels.",
        "Fitting a scaler on the whole dataset can leak test information. Estimate its parameters on training data and reuse them unchanged.",
      ),
    },
    "project/1": {
      kind: "then",
      icons: ["search", "stack", "lines"],
      captions: T(
        ["Passages retrouvés", "Passages transmis", "Affirmations produites"],
        ["Retrieved passages", "Delivered passages", "Generated claims"],
      ),
      essential: T(
        "Une preuve doit franchir la recherche et la sélection du contexte avant de pouvoir servir à la rédaction.",
        "Evidence must survive retrieval and context selection before it can support generation.",
      ),
      detail: T(
        "Compare les identifiants des passages attendus, retrouvés puis transmis. Si la preuve est présente à chaque étape, vérifie ensuite si la réponse la respecte.",
        "Compare the IDs of expected, retrieved and delivered passages. If the evidence survives every stage, check whether the answer uses it faithfully.",
      ),
    },
    "project/2": {
      kind: "then",
      icons: ["time", "rank", "gate"],
      captions: T(
        ["Mesurer", "Résumer les délais", "Appliquer les limites"],
        ["Measure", "Summarize delays", "Enforce limits"],
      ),
      essential: T(
        "Le p95 décrit la position d’un délai dans une série ordonnée. La décision de déployer dépend aussi de la qualité et de la sécurité.",
        "The p95 marks a position in an ordered set of durations. A release decision also depends on quality and safety.",
      ),
      detail: T(
        "Un p95 global peut masquer une régression sur un petit groupe. Compare les cohortes. Un accès interdit peut suffire à arrêter le déploiement même si les délais s’améliorent.",
        "An overall p95 can hide a regression in a small group. Compare cohorts. A single unauthorized access may justify stopping rollout even when latency improves.",
      ),
    },
  };
  // Diagrams use a fixed viewBox. Labels are real text and can wrap independently.
  const paths = (d, accent = false) =>
    `<path d="${d}" ${accent ? 'class="flowInk"' : ""}/>`;
  const rect = (x, y, w, h, accent = false) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" ${accent ? 'class="flowInk"' : ""}/>`;
  const dot = (x, y, accent = false, r = 4) =>
    `<circle cx="${x}" cy="${y}" r="${r}" ${accent ? 'class="flowInk"' : ""}/>`;
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const table = (sel) =>
    repeat(12, (i) =>
      rect(15 + 16 * (i % 4), 5 + 13 * Math.floor(i / 4), 12, 9, sel(i)),
    );
  const chips = (n, last = false) =>
    repeat(n, (i) =>
      rect(46 - n * 8 + i * 16, 14, 12, 16, i === n - 1 && last),
    );
  const lines = paths("M14 9H76 M14 22H58 M14 35H70");
  const net =
    paths(
      "M11 12L44 6L79 22L44 38L11 12L44 22L79 22M44 6L11 32L44 38M11 32L44 22",
    ) +
    dot(11, 12) +
    dot(11, 32) +
    dot(44, 6) +
    dot(44, 22) +
    dot(44, 38) +
    dot(79, 22, true, 5);
  const axes = paths("M13 4V38H80");
  const vector =
    axes +
    paths("M13 38L42 11M13 38L65 14M13 38L70 30") +
    dot(42, 11) +
    dot(65, 14, true) +
    dot(70, 30);
  const trace = (n) =>
    rect(7, 3, 75, 7, n === 0) +
    rect(13, 14, 21, 6, n === 1) +
    rect(39, 14, 35, 6, n === 0) +
    rect(44, 25, 24, 6, n === 0) +
    rect(44, 35, 12, 6, n === 2);
  const metric = (kind) =>
    repeat(8, (i) => {
      const x = 17 + (i % 4) * 19,
        y = i < 4 ? 12 : 32;
      return i === 1 || i === 4 || i === 6
        ? rect(
            x - 5,
            y - 5,
            10,
            10,
            kind === 0 || kind === 2 || i === 1 || i === 6,
          )
        : dot(x, y, kind === 2 || (kind === 1 && (i === 3 || i === 7)), 5);
    });
  const clock = dot(45, 22, false, 18) + paths("M45 10V22L56 28", true);
  const icons = {
    branch:
      paths("M7 22H28L40 10L52 22L40 34L28 22M52 22H60V7H78M60 22V37H78") +
      dot(80, 7, true) +
      dot(80, 37),
    net,
    target:
      dot(45, 22, false, 18) +
      dot(45, 22, false, 11) +
      dot(45, 22, true, 4) +
      paths("M45 22L67 4", true),
    row: table((i) => i >= 4 && i < 8),
    cols: table((i) => i % 4 < 3),
    last: table((i) => i % 4 === 3),
    grid: table((i) => i % 3 === 0),
    slope:
      axes +
      paths("M17 33L73 6", true) +
      dot(24, 22) +
      dot(38, 28) +
      dot(50, 13) +
      dot(65, 16),
    tune:
      paths("M12 9H78M12 22H78M12 35H78") +
      dot(25, 9, true) +
      dot(59, 22, true) +
      dot(37, 35, true),
    prec: metric(0),
    rec: metric(1),
    acc: metric(2),
    tokens: chips(4),
    stack: repeat(3, (i) => rect(15 + i * 4, 4 + 12 * i, 52, 9, i === 2)),
    generate: chips(5, true),
    lines,
    json:
      paths(
        "M25 5Q17 5 17 13V16Q17 22 9 22Q17 22 17 28V31Q17 39 25 39 M65 5Q73 5 73 13V16Q73 22 81 22Q73 22 73 28V31Q73 39 65 39",
      ) +
      paths("M30 14H40M50 14H61M30 30H40M50 30H58", true) +
      dot(45, 14, false, 1) +
      dot(45, 30, false, 1),
    gate:
      paths("M7 22H34M33 16L39 22L33 28M48 4V40M56 4V40") +
      paths("M62 22L69 29L83 12", true),
    search:
      dot(38, 18, false, 13) +
      paths("M47 28L64 40", true) +
      paths("M31 15H44M31 21H40"),
    proof:
      paths("M12 10H54M12 22H47M12 34H41") + paths("M51 26L60 35L79 11", true),
    cite: lines + rect(62, 15, 16, 12, true),
    value: rect(14, 8, 62, 28) + paths("M25 22H39M51 17H65M51 27H65", true),
    compare: dot(15, 22) + dot(75, 22, true) + paths("M51 9L35 22L51 35"),
    chip:
      rect(27, 4, 36, 36) +
      rect(36, 13, 18, 18, true) +
      repeat(4, (i) => paths(`M19 ${10 + i * 8}h8M63 ${10 + i * 8}h8`)),
    code:
      paths("M29 9L13 22L29 35M61 9L77 22L61 35") + paths("M51 5L39 39", true),
    vector,
    rank: repeat(3, (i) => rect(18, 5 + i * 13, 57 - i * 14, 8, i === 0)),
    tool:
      paths(
        "M17 37L43 14M26 40L49 20M43 14Q46 1 61 5L53 14L62 22L72 13Q75 31 54 28L49 20",
      ) + dot(24, 35, true, 2),
    loop:
      paths("M23 20A22 17 0 0 1 67 20L60 14M67 20L74 13") +
      paths("M67 25A22 17 0 0 1 23 25L30 31M23 25L16 32", true),
    residual:
      axes + paths("M20 32L75 11") + paths("M46 9V22", true) + dot(46, 8, true),
    neuron:
      paths("M10 6L46 22L10 38M10 22H78") +
      dot(10, 6) +
      dot(10, 22) +
      dot(10, 38) +
      dot(46, 22, true, 10) +
      dot(78, 22),
    backward: net + paths("M80 34H56L61 29M56 34L61 39", true),
    adapter:
      paths("M10 22H78M25 22V7H65V22") +
      rect(30, 15, 30, 14) +
      rect(36, 3, 18, 8, true),
    lowrank:
      rect(18, 4, 10, 36, true) +
      rect(44, 17, 36, 10, true) +
      paths("M33 19L39 25M39 19L33 25"),
    identity: dot(45, 12, true, 9) + paths("M26 39Q26 25 45 25Q64 25 64 39Z"),
    key:
      dot(25, 22, false, 13) +
      dot(25, 22, true, 4) +
      paths("M38 22H77M66 22V33M76 22V29"),
    plot: axes + paths("M17 29L29 25L41 28L52 9L62 19L73 13", true),
    trace: trace(-1),
    span: trace(1),
    critical: trace(0),
    arrive:
      paths("M8 22H67L60 15M67 22L60 29M76 6V38") +
      dot(12, 22) +
      dot(29, 22) +
      dot(46, 22, true),
    depart:
      paths("M14 6V38M22 22H82L75 15M82 22L75 29") +
      dot(37, 22) +
      dot(54, 22) +
      dot(71, 22, true),
    queue: chips(4, true) + paths("M82 5V39"),
    kv: repeat(8, (i) =>
      rect(13 + (i % 4) * 17, i < 4 ? 8 : 25, 13, 11, i >= 4),
    ),
    stream: repeat(3, (i) =>
      paths(`M9 ${8 + 14 * i}h70l-6 -5m6 5l-6 5`, i === 1),
    ),
    roof: axes + paths("M15 37L47 8H79", true) + paths("M47 15V20M47 25V30"),
    batch: chips(3, true) + rect(15, 6, 60, 32),
    align:
      repeat(7, (i) =>
        rect(14 + (i % 4) * 17, i < 4 ? 5 : 27, 12, 12, i === 3),
      ) + paths("M20 17V27M37 17V27M54 17V27"),
    split:
      paths("M12 22H31Q40 22 40 14T50 6H78M31 22Q40 22 40 30T50 38H78") +
      dot(12, 22) +
      dot(78, 6) +
      dot(78, 38, true),
    budget: repeat(7, (i) => rect(7 + i * 11, 12, 8, 20, i === 6)),
    time: clock,
    wait: repeat(4, (i) =>
      rect(13 + i * 17, 37 - 4 * 2 ** i, 11, 4 * 2 ** i, i === 3),
    ),
  };
  function render(route, points) {
    const { kind, icons: marks, captions } = records[route];
    const titles = {
      then: T("Étapes du processus", "Process steps"),
      or: T("Deux approches, un résultat", "Two approaches, one output"),
      merge: T("Deux entrées à combiner", "Two inputs to combine"),
      parallel: T(
        "Trois notions à distinguer",
        "Three concepts to distinguish",
      ),
      split: T("Une ligne, deux rôles", "One row, two roles"),
    };
    const link = (i) => {
      if (kind === "parallel") return "";
      const arrow = kind === "then" || (kind === "split" ? i === 0 : i === 1);
      return `<span class="conceptLink" aria-hidden="true">${arrow ? I("arrow", 18) : kind === "or" ? T("ou", "or") : "+"}</span>`;
    };
    return `<div class="conceptOverview" role="group" aria-label="${titles[kind]}"><div class="conceptNodes ${kind}">${marks.map((m, i) => `${i ? link(i - 1) : ""}<button type="button" data-concept="${i + 1}" aria-controls="concept-${i + 1}" aria-pressed="${!i}"><svg aria-hidden="true" viewBox="0 0 90 44" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[m]}</svg><span><b>${e(points[i][0])}</b><small>${e(captions[i])}</small></span></button>`).join("")}</div></div>`;
  }
  // These small readouts share a scale within a figure. A label always gives the exact value.
  function evidence(route) {
    const chart = (title, rows, note = "") =>
      `<figure class="evidence"><figcaption>${e(title)}</figcaption>${rows.map(([label, value, amount]) => `<div><span>${e(label)}</span><b>${e(value)}</b></div><progress aria-label="${e(label)}" aria-valuetext="${e(value)}" value="${amount}" max="1"></progress>`).join("")}${note ? `<small>${e(note)}</small>` : ""}</figure>`;
    switch (route) {
      case "debutant/3":
        return chart(
          T(
            "8 cas · 3 alertes, 4 urgences, 2 urgences signalées",
            "8 cases · 3 alerts, 4 emergencies, 2 emergencies flagged",
          ),
          [
            ["Precision", "2 / 3", 2 / 3],
            ["Recall", "2 / 4", 2 / 4],
            ["Accuracy", "5 / 8", 5 / 8],
          ],
          T(
            "5 décisions correctes = 2 urgences signalées + 3 cas ordinaires sans alerte.",
            "5 correct decisions = 2 emergencies flagged + 3 normal cases with no alert.",
          ),
        );
      case "module/3":
        return chart(
          T("Effet du carré sur une erreur", "How squaring changes an error"),
          [
            [T("Écart de 2", "Error of 2"), "2² = 4", 4 / 16],
            [T("Écart de 4", "Error of 4"), "4² = 16", 1],
          ],
        );
      case "module/5": {
        const { base, add } = AtlasMetrics.lora(256, 8, 1, 1);
        return chart(
          T(
            "Une projection de 256 × 256 · rang 8",
            "One 256 × 256 projection · rank 8",
          ),
          [
            [T("Poids gelés", "Frozen weights"), "65 536", 1],
            ["LoRA", "4 096", add / base],
          ],
          T(
            "Les paramètres ajoutés valent 1/16 du nombre de poids d’origine.",
            "The new parameters number 1/16 of the original weight count.",
          ),
        );
      }
      case "expert/1":
        return chart(
          T("Mémoire KV · une séquence", "KV memory · one sequence"),
          [2048, 4096, 8192].map((n) => {
            const mib = AtlasMetrics.memory(8, 16, n, 1, 0).kv * 1024;
            return [n + " tokens", mib + T(" Mio", " MiB"), mib / 1024];
          }),
          T(
            "32 couches, 8 têtes KV, 128 valeurs par vecteur, 2 octets par valeur, clés et valeurs. Hors surcoût d’allocation.",
            "32 layers, 8 KV heads, 128 values per vector, 2 bytes per value, keys and values. Excludes allocation overhead.",
          ),
        );
      case "expert/2":
        return chart(
          T(
            "Roofline · 20 Go/s × 2 opérations/octet",
            "Roofline · 20 GB/s × 2 operations/byte",
          ),
          [
            [T("Limite de calcul", "Compute ceiling"), "100 GFLOP/s", 1],
            [T("Limite mémoire", "Memory ceiling"), "40 GFLOP/s", 0.4],
          ],
          T(
            "Le plus petit plafond est ici de 40 GFLOP/s. On compte les opérations en virgule flottante.",
            "The lower ceiling here is 40 GFLOP/s. Operations are floating-point operations.",
          ),
        );
      case "expert/4":
        return chart(
          T(
            "Départ simultané · attente des deux résultats",
            "Simultaneous start · both results required",
          ),
          [
            [T("Branche A", "Branch A"), "20 ms", 0.4],
            [T("Branche B", "Branch B"), "50 ms", 1],
          ],
          T(
            "L’axe commun va de 0 à 50 ms. B détermine la fin.",
            "Both bars start at zero and use a 50 ms scale. B determines the finish.",
          ),
        );
      case "expert/5":
        return chart(
          T("Même référence de 4 mots", "Same 4-word reference"),
          [
            [T("1 substitution", "1 substitution"), "1 / 4 = 25 %", 0.25],
            [T("2 suppressions", "2 deletions"), "2 / 4 = 50 %", 0.5],
          ],
          T(
            "Deux transcriptions indépendantes, sans autre erreur.",
            "Two separate transcripts with no other errors.",
          ),
        );
      case "expert/7":
        return chart(T("Budget de 10 échecs", "Budget of 10 failures"), [
          [T("Consommé", "Used"), "7 / 10", 0.7],
          [T("Disponible", "Remaining"), "3 / 10", 0.3],
        ]);
      case "cloud/azure":
        return chart(
          T(
            "RRF · k = 60, deux listes, poids égaux",
            "RRF · k = 60, two lists, equal weight",
          ),
          [
            [
              T(
                "A · premier dans une seule liste",
                "A · first in one list only",
              ),
              "1 / 61",
              0.5,
            ],
            [
              T("B · deuxième dans les deux", "B · second in both"),
              "2 / 62",
              61 / 62,
            ],
          ],
          T(
            "B passe devant A, absent de l’autre liste. Échelle maximale ici, 2 / 61.",
            "B beats A, which is absent from the other list. The maximum here is 2 / 61.",
          ),
        );
      default:
        return "";
    }
  }

  return { get: (r) => records[r], render, evidence };
})();
