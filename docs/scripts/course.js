// Learning material, local image links, documentation and font notices.
const course = [
  {
    title: "RAG avancé",
    level: "Avancé",
    desc: "Retrouver les bons passages et justifier chaque réponse par des sources.",
    logos: ["qdr", "hf", "neoa"],
    lab: 0,
    story: [
      "Où chercher une clause de renouvellement ?",
      "Un commercial veut connaître le préavis du contrat A-17. La version signée indique 60 jours, un ancien modèle indique 30 jours. L’assistant doit citer la clause en vigueur et signaler toute ambiguïté.",
      "Quand le bon document manque, commence par inspecter les résultats de recherche. Si le texte est présent mais que le chiffre est faux, examine l’ordre des extraits, leurs dates et les consignes données au modèle.",
    ],
    defs: [
      [
        "Découpage (chunking)",
        "On découpe les documents en passages indexables. Un passage trop court perd le contexte. Un passage trop long peut diluer un détail précis dans son vecteur.",
        "Garde le titre, le numéro du contrat et l’en-tête du tableau avec chaque clause. Compare un découpage par section à des fenêtres de 400 tokens sur les mêmes questions.",
      ],
      [
        "Embedding",
        "Un modèle transforme un texte en vecteur de nombres. Deux formulations de sens proche peuvent alors être voisines, même sans mots communs. La similarité cosinus compare l’orientation des vecteurs.",
        "« Mettre fin à l’abonnement » peut retrouver « résiliation ». Un identifiant exact comme A-17 mérite aussi une recherche lexicale.",
      ],
      [
        "Recherche hybride et RRF",
        "BM25 classe par correspondance lexicale et la recherche dense par similarité vectorielle. Reciprocal Rank Fusion additionne, pour chaque liste qui contient le document, 1 / (c + rang). La constante c limite le poids des premiers rangs.",
        "Avec c = 60, un extrait classé 2ᵉ et 3ᵉ cumule 1/62 + 1/63. Il passe devant un extrait présent uniquement au rang 1 d’une seule liste.",
      ],
      [
        "Reranking",
        "Un second modèle réordonne les candidats. Un cross-encoder lit ensemble la requête et chaque passage pour évaluer leur pertinence. Ce calcul coûte plus cher que la simple comparaison de vecteurs préindexés.",
        "Récupère 20 candidats autorisés, reclasse-les, puis fournis les 4 plus utiles au modèle. Mesure le gain en qualité et le temps ajouté.",
      ],
      [
        "GraphRAG",
        "Cette famille d’approches utilise un graphe d’entités et de relations pour retrouver des informations liées entre plusieurs sources. Chaque relation doit rester traçable jusqu’à sa preuve.",
        "Pour retrouver les filiales touchées par un avenant, parcours les liens entre société, filiale et contrat. Valide les relations extraites sur un échantillon avant de généraliser.",
      ],
    ],
    steps: [
      [
        "Question",
        "Extraire l’identifiant A-17 et les droits du demandeur. Conserver la formulation originale.",
      ],
      [
        "Recherche",
        "Filtrer les documents accessibles et valides, puis chercher par texte et par vecteurs.",
      ],
      [
        "Classement",
        "Fusionner les listes, dédupliquer et reclasser les clauses candidates avec la question.",
      ],
      [
        "Réponse",
        "Rendre le délai accompagné de sa citation. Sans version signée, demander une clarification.",
      ],
    ],
    quiz: [
      "Une clause exacte manque dans les candidats. Que tester en premier ?",
      "La température du LLM",
      "L’indexation, les filtres et la recherche",
      "La taille maximale de la réponse",
      "1",
      "Un reclassement ou un changement de génération ne peut récupérer un passage absent de la liste de départ.",
    ],
    refs: [
      [
        "Classement hybride avec Azure AI Search",
        "https://learn.microsoft.com/fr-fr/azure/search/hybrid-search-ranking",
      ],
      [
        "Recherche hybride avec Qdrant",
        "https://qdrant.tech/documentation/search/hybrid-queries/",
      ],
    ],
    qa: [
      [
        "Comment distinguer une erreur de recherche d’une hallucination ?",
        "Je conserve la question, les passages classés puis le contexte réellement envoyé. Je rejoue avec le passage de référence imposé. Si la réponse redevient correcte, je vérifie le rappel et le budget de contexte. Sinon, j’examine la génération et le respect des preuves.",
      ],
      [
        "Comment choisir la taille des passages ?",
        "Je construis des questions courtes et d’autres qui dépendent de plusieurs paragraphes. Je compare découpage sémantique et fenêtres fixes à budget de tokens comparable. Je tranche avec le rappel des preuves, la fidélité des réponses et la latence.",
      ],
      [
        "Pourquoi combiner BM25 et embeddings ?",
        "BM25 favorise les termes distinctifs comme un code produit. Les vecteurs couvrent les paraphrases. Je mesure leur complémentarité sur chaque famille de requêtes et je fusionne les rangs pour éviter de comparer directement des scores hétérogènes.",
      ],
      [
        "Comment changer de modèle d’embeddings en production ?",
        "Je construis un index parallèle avec le nouveau modèle et j’encode les requêtes avec sa version compatible. Je compare la qualité hors ligne puis sur du trafic dupliqué autorisé. Je bascule progressivement avec possibilité de retour à l’ancien index.",
      ],
      [
        "Quand GraphRAG est-il justifié ?",
        "Je le retiens si des questions fréquentes exigent de relier plusieurs entités et que la recherche par passages échoue. Je mesure le gain sur ces questions face au coût d’extraction, à la fraîcheur des relations et aux erreurs de liaison.",
      ],
      [
        "Deux contrats se contredisent. Que doit faire l’assistant ?",
        "J’applique des règles de priorité métier sur le périmètre, la version signée et les dates d’effet. Si ces règles ne départagent pas les documents, je cite les deux passages et j’escalade la décision. Le score de similarité ne donne aucune autorité juridique.",
      ],
    ],
  },
  {
    title: "Évaluation des LLM",
    level: "Avancé",
    desc: "Mesurer la fidélité, détecter les hallucinations et comparer deux modèles.",
    logos: ["ml", "hf", "otel"],
    lab: 1,
    story: [
      "Le compte rendu financier est-il vérifiable ?",
      "Une synthèse annonce « Le chiffre d’affaires progresse de 8 % grâce au marché allemand ». Le rapport confirme les 8 %, sans en préciser la cause. Comment repérer le morceau inventé ?",
      "Décompose la phrase en deux affirmations. Une seule est étayée. La fidélité de cette phrase vaut donc 1/2 selon cette grille. Pour les données financières, vérifie aussi la période, la devise et la formule en code.",
    ],
    defs: [
      [
        "Jeu de référence",
        "Un ensemble de questions représentatives associe à chaque cas les sources admises, des critères de succès et parfois une réponse attendue. Une partie reste réservée au test final.",
        "Inclure des chiffres absents, des tableaux sur deux pages et des rapports de deux années différentes. Regrouper les variantes d’une question dans le même lot.",
      ],
      [
        "Recall@k et MRR",
        "Le rappel à k mesure la part des passages pertinents retrouvés parmi les k premiers. Le MRR est la moyenne des inverses du premier rang pertinent, avec zéro en cas d’absence dans la profondeur évaluée.",
        "Avec 3 passages utiles dont 2 aux rangs 2 et 4, Recall@4 vaut 2/3 et le rang réciproque vaut 1/2. Le MRR favorise une première preuve vite accessible.",
      ],
      [
        "Fidélité (groundedness)",
        "Une réponse fidèle s’appuie sur les extraits fournis. L’exactitude porte sur la conformité à la bonne réponse. Une source obsolète peut rendre une réponse fidèle et pourtant fausse.",
        "Sépare les faits. Pour chaque chiffre, relève la cellule citée, l’unité et la période. Une explication plausible sans preuve doit être signalée.",
      ],
      [
        "LLM-as-a-judge",
        "Un modèle juge applique une grille explicite à des réponses. Il peut favoriser certaines formulations, la longueur ou la première réponse affichée. Une calibration humaine permet d’identifier ces biais.",
        "Fais annoter les mêmes cas à deux experts, arbitre leurs désaccords, puis teste le juge sur cet échantillon en inversant l’ordre des réponses.",
      ],
      [
        "Tests de non-régression",
        "Un test rejoue des cas versionnés à chaque changement de modèle, d’index ou de prompt. Le résultat doit inclure la variabilité et les échecs par catégorie.",
        "Avec MLflow, rattache les scores aux traces et versions. Bloque une version qui invente un montant critique même si le score moyen augmente.",
      ],
    ],
    steps: [
      [
        "Référence",
        "Associer à chaque question le rapport, les cellules attendues et les erreurs critiques.",
      ],
      [
        "Exécution",
        "Rejouer les variantes A et B sur les mêmes questions, avec les mêmes droits et données.",
      ],
      [
        "Notation",
        "Contrôler les nombres en code, examiner les citations et comparer les interprétations avec une grille.",
      ],
      [
        "Décision",
        "Lire les écarts par catégorie. Examiner les nouvelles erreurs avant de promouvoir la version.",
      ],
    ],
    quiz: [
      "Une réponse reprend exactement une source périmée. Quelle conclusion tirer ?",
      "Elle est fidèle à cette source, mais peut être erronée.",
      "Elle est nécessairement exacte.",
      "Le modèle a forcément halluciné.",
      "0",
      "La fidélité mesure l’appui sur le contexte. L’exactitude exige ici de contrôler la date et la référence métier.",
    ],
    refs: [
      [
        "Évaluer le RAG avec MLflow",
        "https://www.mlflow.org/docs/latest/genai/eval-monitor/scorers/llm-judge/rag/",
      ],
      [
        "Mesurer la fidélité avec Ragas",
        "https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/",
      ],
    ],
    qa: [
      [
        "Comment réduis-tu les hallucinations en production ?",
        "Je classe d’abord les erreurs par cause. Je corrige les sources manquantes ou périmées, j’impose des citations et une abstention si la preuve manque. Je vérifie les valeurs critiques en code et je suis à la fois les erreurs et les refus injustifiés.",
      ],
      [
        "Que fait MLflow dans un projet GenAI ?",
        "Je relie chaque exécution à ses versions, paramètres, traces et résultats d’évaluation. Une trace indique les étapes du parcours. Les scores et les annotations donnent une indication sur sa qualité. Je filtre les données sensibles avant de journaliser.",
      ],
      [
        "Le score moyen passe de 82 à 85 %. Déploies-tu ?",
        "Je vérifie le nombre de cas et les écarts appariés par question, puis l’incertitude, par exemple via un bootstrap apparié. J’inspecte aussi les segments critiques, le coût et la latence. Une régression sur les montants peut suffire à bloquer le déploiement.",
      ],
      [
        "Comment juger une réponse sans vérité terrain unique ?",
        "Je définis une grille avec exigences factuelles, couverture de la demande, ton et éléments interdits. Je combine contrôles déterministes, préférence humaine en aveugle et juge calibré. Je conserve les désaccords pour améliorer la grille.",
      ],
      [
        "Pourquoi le MRR peut-il monter alors que le rappel baisse ?",
        "Un premier passage pertinent peut remonter au rang 1 alors que les autres preuves sortent du top k. Le MRR récompense la première réussite. Si une réponse nécessite plusieurs preuves, je surveille aussi leur couverture.",
      ],
      [
        "Comment évaluer l’abstention ?",
        "Je sépare les demandes avec et sans preuve disponible. Je mesure la part de réponses injustifiées sur les demandes impossibles et la part de refus sur les demandes traitables. Je choisis le seuil en fonction du coût métier de chaque erreur.",
      ],
    ],
  },
  {
    title: "Agents IA",
    level: "Avancé",
    desc: "Orchestrer les outils, gérer l’état et reprendre une exécution sans doublon.",
    logos: ["langchain", "mcp.png", "fa1"],
    lab: 4,
    story: [
      "Une commande doit-elle être remboursée ?",
      "Un client demande le remboursement d’une commande déjà livrée. L’agent consulte la commande et la politique de retour. Un conseiller doit approuver tout geste commercial exceptionnel.",
      "Laisse au modèle la compréhension de la demande. Confie les plafonds, le contrôle d’identité et l’écriture comptable à des services déterministes. Une reprise après incident doit retrouver la décision et l’opération déjà effectuée.",
    ],
    defs: [
      [
        "Graphe d’exécution",
        "Un workflow organise des étapes et des transitions. Dans un graphe agentique, une décision du modèle peut sélectionner la prochaine étape dans un ensemble limité d’options.",
        "Sépare lecture de commande, contrôle d’éligibilité et demande d’approbation. Prévois une sortie lorsqu’une information manque.",
      ],
      [
        "Tool calling et MCP",
        "Le modèle propose un nom d’outil et des arguments. L’application valide et exécute. MCP est un protocole permettant à un client de découvrir et d’appeler des outils exposés par un serveur.",
        "Le schéma exige un identifiant de commande. Le serveur vérifie ensuite que cette commande appartient au périmètre du client connecté.",
      ],
      [
        "État et checkpoint",
        "L’état regroupe les informations utiles à l’exécution. Un checkpoint en enregistre une version afin de pouvoir reprendre le graphe après une attente ou une erreur.",
        "Conserve la référence de commande, la décision et l’identifiant d’opération. Évite de recopier un profil client complet dans chaque étape.",
      ],
      [
        "Idempotence",
        "Une opération idempotente conserve le même effet métier après plusieurs tentatives identiques. Une clé stable et une contrainte côté service peuvent empêcher un doublon.",
        "Après un délai dépassé, interroge le service de paiement avec la même clé. Une nouvelle clé à chaque tentative rend la déduplication inefficace.",
      ],
      [
        "Supervision humaine",
        "Une interruption suspend l’exécution jusqu’à une décision vérifiable. Une limite de temps, de coût et de nombre d’étapes évite une boucle sans fin.",
        "Présente au conseiller le bénéficiaire et le montant. Si ces paramètres changent après validation, demande une nouvelle approbation.",
      ],
    ],
    steps: [
      [
        "Demande",
        "Identifier la commande et la personne authentifiée. Demander les précisions manquantes.",
      ],
      [
        "Lecture",
        "Lire la commande et la politique applicable par des outils restreints au bon périmètre.",
      ],
      [
        "Contrôle",
        "Appliquer les règles du service. En cas d’exception, enregistrer l’état et solliciter le conseiller.",
      ],
      [
        "Exécution",
        "Réutiliser la clé métier, confirmer le statut auprès du service et conserver le reçu.",
      ],
    ],
    quiz: [
      "Le service a peut-être déjà remboursé le client. Comment reprendre ?",
      "Régénérer une clé à chaque essai",
      "Demander au LLM de deviner le statut",
      "Vérifier le statut et réutiliser la même clé métier",
      "2",
      "Le checkpoint conserve l’état du graphe. Seul le service métier peut confirmer si l’effet externe a réellement eu lieu.",
    ],
    refs: [
      [
        "Interruptions dans LangGraph",
        "https://docs.langchain.com/oss/python/langgraph/interrupts",
      ],
      [
        "Les outils de MCP",
        "https://modelcontextprotocol.io/specification/latest/server/tools",
      ],
    ],
    qa: [
      [
        "Quand choisir un workflow plutôt qu’un agent autonome ?",
        "Si les étapes et règles sont stables, je les code explicitement. Je réserve le choix dynamique aux demandes ambiguës ou aux parcours qui dépendent de résultats intermédiaires. Je compare les deux sur la réussite, le coût et la facilité de diagnostic.",
      ],
      [
        "Comment empêcher une boucle agentique ?",
        "Je limite les appels, la durée et les tokens. J’identifie les répétitions d’une même action avec les mêmes arguments et sans changement d’état. En cas de blocage, je rends un état partiel et une demande de clarification.",
      ],
      [
        "Quelle différence entre MCP et le tool calling ?",
        "Le tool calling décrit la proposition d’appel produite par le modèle. MCP organise les échanges entre client et serveur d’outils. L’application peut relier les deux, valider le schéma et appliquer ses contrôles d’autorisation avant l’exécution.",
      ],
      [
        "Un graphe reprend après une interruption. Quels risques ?",
        "Le nœud peut être rejoué depuis son début. Je place les effets externes après la validation ou dans une étape dédiée, j’assure leur idempotence et je teste les pannes entre l’écriture métier et la sauvegarde du checkpoint.",
      ],
      [
        "Comment évaluer un système multi-agents ?",
        "Je mesure la réussite du besoin final, la pertinence des délégations, les paramètres d’outils et les actions superflues. J’autorise plusieurs chemins valides. Je compare au même travail confié à un seul agent avec les mêmes budgets.",
      ],
      [
        "Que tester quand une API renvoie un total inconnu ?",
        "Je distingue total absent, liste vide et erreur d’autorisation. Je suis le curseur fourni par le serveur avec une borne de pagination. Je vérifie ces cas par des tests de contrat pour éviter que le modèle invente une restriction d’accès.",
      ],
    ],
  },
  {
    title: "Machine learning",
    level: "Fondamentaux",
    desc: "Choisir les bonnes métriques, éviter les fuites de données et régler un seuil.",
    logos: ["learn", "panda1", "num1"],
    lab: 2,
    story: [
      "Quels clients risquent de résilier ?",
      "Une équipe dispose de 10 000 abonnements. Seuls 2 % se terminent le mois suivant. Un système qui prédit toujours « reste » obtient 98 % d’exactitude, mais il manque tous les départs.",
      "Utilise les événements connus au jour de la prédiction. Simule la capacité réelle de l’équipe commerciale. Si elle peut traiter 100 dossiers, mesure la part de départs réels parmi les 100 premiers et compare-la au taux de base.",
    ],
    defs: [
      [
        "Apprentissage supervisé",
        "Le modèle apprend une relation entre des variables disponibles en entrée et une cible connue sur des exemples. La classification prédit une catégorie, la régression une quantité.",
        "Prédire la résiliation à 30 jours est une classification. Estimer la dépense du mois suivant est une régression. Définis la date de prédiction avant de préparer les variables.",
      ],
      [
        "Fuite de données",
        "Une information indisponible au moment de la prédiction influence l’entraînement ou la validation. Le score hors ligne devient trop optimiste.",
        "La date de clôture future révèle la cible. Retire-la et ajuste la normalisation sur le seul train, puis applique la transformation apprise à la validation et au test.",
      ],
      [
        "Validation croisée",
        "Plusieurs découpages permettent d’estimer la stabilité du modèle. La stratégie de découpage doit reproduire les conditions de déploiement. Un jeu de test indépendant sert à l’évaluation finale.",
        "Pour une prévision, entraîne sur janvier à mars et valide sur avril, puis étends la fenêtre. Attends que toutes les cibles à 30 jours soient observables.",
      ],
      [
        "Précision, rappel et F1",
        "La précision vaut VP / (VP + FP). Le rappel vaut VP / (VP + FN). Le F1 est leur moyenne harmonique. VP désigne les vrais positifs, FP les fausses alertes et FN les positifs manqués.",
        "Sur 20 alertes dont 15 sont justes et 30 départs réels, la précision vaut 75 %, le rappel 50 % et le F1 60 %. Vérifie si ces erreurs ont le même coût.",
      ],
      [
        "Biais et surapprentissage",
        "Le surapprentissage se manifeste quand un modèle s’ajuste à des particularités du train qui se généralisent mal. Un biais de sélection apparaît si les exemples représentent mal la population visée.",
        "Si seules les réclamations téléphoniques sont visibles, analyse aussi le canal web. Compare séparément les performances par canal et l’écart entre train et validation.",
      ],
    ],
    steps: [
      [
        "Historique",
        "Fixer une date de prédiction et ne garder que les attributs visibles à cette date.",
      ],
      [
        "Entraînement",
        "Établir une référence simple, par exemple une régression logistique, et ajuster les transformations sur le train.",
      ],
      [
        "Validation",
        "Comparer les seuils sur des mois ultérieurs et chiffrer les deux types d’erreur.",
      ],
      [
        "Test final",
        "Figer les choix et mesurer sur un mois resté intact. Suivre ensuite les résultats après maturation des cibles.",
      ],
    ],
    quiz: [
      "Pourquoi un modèle à 98 % d’exactitude peut-il être inutile ?",
      "Il est nécessairement surentraîné.",
      "Il peut toujours prédire la classe majoritaire.",
      "Son seuil est forcément trop bas.",
      "1",
      "Avec 2 % de départs, ne signaler aucun départ donne 98 % de bonnes réponses et un rappel nul.",
    ],
    refs: [
      [
        "Pièges courants avec scikit-learn",
        "https://scikit-learn.org/stable/common_pitfalls.html",
      ],
      [
        "Validation croisée avec scikit-learn",
        "https://scikit-learn.org/stable/modules/cross_validation.html",
      ],
    ],
    qa: [
      [
        "Comment choisir le seuil de classification ?",
        "J’estime sur la validation le coût des faux positifs et des faux négatifs pour plusieurs seuils. J’intègre la capacité de traitement et je fixe un seuil avant de mesurer sur le jeu de test. Je le réévalue si le taux de base change.",
      ],
      [
        "Quand privilégier une courbe précision-rappel ?",
        "Quand la classe positive est rare et que la qualité des alertes est déterminante, elle rend visible le compromis entre précision et couverture. Je la compare au taux de base et je vérifie le point d’exploitation réel.",
      ],
      [
        "Comment repérer une fuite de données ?",
        "Je reconstruis les variables telles qu’elles existaient à la date de prédiction. Je vérifie les doublons, les groupes partagés et les transformations ajustées avant le split. Je retire les variables suspectes et je mesure l’écart.",
      ],
      [
        "Quelle différence entre dérive des données et dérive du concept ?",
        "La première concerne la distribution des entrées. La seconde concerne la relation entre les entrées et la cible. Une évolution de la clientèle peut changer les entrées sans dégrader le modèle. Je confirme l’impact avec les résultats labellisés.",
      ],
      [
        "Comment traiter un biais entre deux populations ?",
        "Je vérifie la représentativité, la qualité des étiquettes et l’incertitude des métriques par groupe. Je choisis avec les responsables métier le type d’erreur à surveiller. Je corrige la collecte ou l’apprentissage et je mesure à nouveau par segment.",
      ],
      [
        "Pourquoi calibrer une probabilité ?",
        "Si j’annonce 0,8 sur un ensemble de clients, je veux observer environ 80 % de positifs dans ce groupe. Je vérifie les fréquences par tranche et le score de Brier. Un bon classement peut coexister avec des probabilités mal calibrées.",
      ],
    ],
  },
  {
    title: "Deep learning",
    level: "Fondamentaux",
    desc: "Comprendre l’apprentissage d’un réseau et l’attention des Transformers.",
    logos: ["ptl", "hf", "jup3"],
    lab: 2,
    story: [
      "Comment classer des tickets ambigus ?",
      "« Ma carte marche, mais pas à l’étranger. » Un filtre par mots-clés peut retenir « marche » et ignorer la restriction. Un modèle contextuel peut apprendre à exploiter toute la phrase pour choisir la bonne catégorie.",
      "Compare une référence TF-IDF et un classifieur neuronal sur des exemples de négation, de jargon et de tickets multilingues. Regroupe les messages d’un même fil dans le même lot pour éviter les doublons.",
    ],
    defs: [
      [
        "Tokenisation",
        "Le tokenizer convertit une chaîne en unités associées à des identifiants. Un token peut représenter un mot, une partie de mot ou un signe. Le découpage dépend du vocabulaire du modèle.",
        "Mesure la longueur réelle des tickets avec le tokenizer du modèle. Vérifie que la troncature ne retire pas la fin où se trouve la réclamation.",
      ],
      [
        "Réseau et activations",
        "Une couche combine les entrées avec des poids et un biais. Une activation non linéaire comme ReLU ou GELU permet d’apprendre des relations plus complexes qu’une succession de transformations affines.",
        "La dernière couche produit un score brut par catégorie, appelé logit. Un softmax les convertit en probabilités dont la somme vaut un, sans garantir leur calibration.",
      ],
      [
        "Perte et rétropropagation",
        "Une fonction de perte mesure l’écart à la cible. La rétropropagation calcule les gradients par la règle de la chaîne. L’optimiseur utilise ces gradients pour modifier les paramètres.",
        "Si la bonne catégorie reçoit une probabilité de 0,2, la perte d’entropie croisée vaut −ln(0,2), soit environ 1,61. À 0,8, elle tombe à 0,22.",
      ],
      [
        "Attention et Transformer",
        "Chaque position produit une requête Q, des clés K et des valeurs V. Les similarités de Q avec les clés, divisées par la racine de leur dimension, passent dans un softmax qui pondère les valeurs. Plusieurs têtes apprennent des relations différentes.",
        "Le contexte de « carte » change entre « carte bancaire » et « carte du monde ». Dans un décodeur causal, le masque empêche une position de consulter les tokens futurs.",
      ],
      [
        "Régularisation",
        "Le dropout désactive aléatoirement certaines activations pendant l’apprentissage. L’arrêt anticipé retient une version choisie sur la validation avant que les performances se dégradent.",
        "Si la perte train diminue tandis que la perte de validation augmente durablement, compare un arrêt plus tôt, un modèle plus petit et une meilleure couverture des exemples rares.",
      ],
    ],
    steps: [
      [
        "Texte",
        "Tokeniser le ticket, créer le masque et associer à chaque token une représentation numérique.",
      ],
      [
        "Contexte",
        "Les couches d’attention et les réseaux internes transforment ces représentations selon les mots voisins autorisés.",
      ],
      [
        "Prédiction",
        "La tête de classification produit un logit par intention. Comparer les scores aux catégories attendues.",
      ],
      [
        "Apprentissage",
        "Calculer la perte, rétropropager les gradients puis effectuer un pas d’optimisation. À l’inférence, les poids restent fixes.",
      ],
    ],
    quiz: [
      "Que calcule loss.backward() dans PyTorch ?",
      "Une mise à jour des poids",
      "La précision de validation",
      "Les gradients de la perte",
      "2",
      "La rétropropagation accumule les gradients. C’est le rôle de l’optimiseur d’utiliser ces gradients pour actualiser les poids.",
    ],
    refs: [
      [
        "Optimisation avec PyTorch",
        "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html",
      ],
      [
        "Les Transformers selon Hugging Face",
        "https://huggingface.co/learn/llm-course/chapter1/4",
      ],
    ],
    qa: [
      [
        "Explique l’attention avec tes propres mots.",
        "Pour chaque position, le modèle évalue les autres positions qu’il est autorisé à voir. Il transforme leurs scores en poids et combine les vecteurs de valeur. Plusieurs têtes peuvent apprendre des relations complémentaires.",
      ],
      [
        "Quel est le rôle du learning rate ?",
        "Il règle l’amplitude des mises à jour. Trop grand, il peut rendre la perte instable. Trop petit, il ralentit l’apprentissage. Je compare les courbes train et validation avec plusieurs valeurs sur une même configuration.",
      ],
      [
        "Pourquoi réinitialiser les gradients dans PyTorch ?",
        "Les gradients s’accumulent par défaut. J’appelle zero_grad avant une nouvelle mise à jour indépendante. Si je veux simuler un lot plus grand, j’accumule volontairement plusieurs micro-lots en normalisant la perte avant le pas de l’optimiseur.",
      ],
      [
        "Quelle différence entre encodeur et décodeur causal ?",
        "Un encodeur bidirectionnel utilise le contexte de part et d’autre pour représenter le texte. Un décodeur causal prédit la suite en ne consultant que le préfixe. Je choisis selon la tâche, la qualité mesurée et le coût.",
      ],
      [
        "Pourquoi séparer model.eval() et no_grad() ?",
        "Le mode eval modifie le comportement de couches comme le dropout ou BatchNorm. no_grad désactive l’enregistrement des opérations pour le calcul des gradients. Pour une prédiction standard, j’emploie les deux ou le mode d’inférence avec eval.",
      ],
      [
        "Comment diagnostiquer un modèle qui n’apprend pas ?",
        "J’essaie de lui faire mémoriser un mini-lot. Si cela échoue, je vérifie les labels, la forme des tenseurs, la fonction de perte, les gradients et la mise à jour des paramètres. Puis je réintroduis progressivement les données et la régularisation.",
      ],
    ],
  },
  {
    title: "Fine-tuning",
    level: "Avancé",
    desc: "Adapter un modèle avec LoRA, QLoRA et des données de préférence.",
    logos: ["hf", "ptl", "ml"],
    lab: 5,
    story: [
      "Rendre des fiches produit homogènes",
      "Une équipe e-commerce veut transformer les descriptions de fournisseurs en fiches structurées. Les prix changent chaque jour. Le format, les conventions de rédaction et les règles de normalisation évoluent plus lentement.",
      "Commence par une sortie contrainte et des exemples dans le prompt. Si les erreurs de normalisation persistent, entraîne un adaptateur sur des paires validées. Les prix restent récupérés à la demande dans le catalogue.",
    ],
    defs: [
      [
        "SFT et exemples guidés",
        "Le supervised fine-tuning ajuste le modèle sur des exemples de sorties attendues. Pour une tâche conversationnelle, on peut limiter la perte aux tokens de la réponse cible.",
        "Associe la description brute à une fiche validée. Réserve des fournisseurs entiers au test pour mesurer la généralisation à de nouveaux formats.",
      ],
      [
        "PEFT et LoRA",
        "Le fine-tuning économe en paramètres limite le nombre de poids entraînés. LoRA garde une matrice W fixe et apprend une correction de faible rang B × A. Un facteur d’échelle règle sa contribution.",
        "Pour W de 4096 × 4096 et un rang 8, les deux matrices ajoutent 65 536 paramètres, contre 16 777 216 dans W. Ce calcul concerne une seule projection.",
      ],
      [
        "QLoRA",
        "La base gelée est chargée en basse précision, souvent en 4 bits. Les adaptateurs sont entraînés avec une précision de calcul adaptée. Activations et états de l’optimiseur continuent d’occuper de la mémoire.",
        "Sur un GPU de 32 Go, mesure la mémoire de pointe en variant longueur et taille des micro-lots. Le poids théorique des paramètres ne garantit pas que l’entraînement tiendra.",
      ],
      [
        "DPO",
        "Direct Preference Optimization utilise des paires de réponses préférées et rejetées pour une même consigne. Dans sa forme classique, l’objectif favorise la préférence relativement à un modèle de référence.",
        "Compare deux fiches correctes dont l’une respecte mieux le style. Alterne l’ordre de présentation aux annotateurs et vérifie que la longueur ne suffit pas à prédire leur choix.",
      ],
      [
        "Oubli catastrophique",
        "L’adaptation à une nouvelle tâche peut détériorer les capacités acquises auparavant. Il faut suivre les capacités à préserver en plus du score spécialisé.",
        "Teste aussi la langue, les refus et les consignes générales. Versionne ensemble base, tokenizer et adaptateur pour pouvoir désactiver une adaptation dégradante.",
      ],
    ],
    steps: [
      [
        "Référence",
        "Comparer prompt simple, exemples et génération contrainte sur les mêmes descriptions.",
      ],
      [
        "Données",
        "Nettoyer les paires, dédupliquer, séparer les fournisseurs et contrôler les droits d’usage.",
      ],
      [
        "Adaptation",
        "Choisir les projections, le rang et la précision. Surveiller la perte de validation et le pic mémoire.",
      ],
      [
        "Comparaison",
        "Évaluer exactitude des champs, conformité du format, coût et capacités générales sur des produits inédits.",
      ],
    ],
    quiz: [
      "Que privilégier pour des prix actualisés toutes les heures ?",
      "Une lecture du catalogue au moment de la demande",
      "Un nouvel entraînement DPO par heure",
      "Une augmentation du rang LoRA",
      "0",
      "Les prix sont des données volatiles. Une lecture à jour permet de vérifier leur provenance et leur fraîcheur.",
    ],
    refs: [
      [
        "LoRA avec Hugging Face",
        "https://huggingface.co/docs/peft/main/conceptual_guides/lora",
      ],
      [
        "Quantification avec PEFT",
        "https://huggingface.co/docs/peft/main/developer_guides/quantization",
      ],
      ["DPO avec TRL", "https://huggingface.co/docs/trl/dpo_trainer"],
    ],
    qa: [
      [
        "Quand passer du prompt au fine-tuning ?",
        "Je pars d’un jeu d’évaluation et d’une référence avec des exemples. Si des erreurs de comportement répétables subsistent et que je possède des paires fiables, je teste une adaptation. Pour des faits qui changent, je privilégie la recherche ou un outil.",
      ],
      [
        "Comment choisir le rang LoRA ?",
        "Je fixe les couches ciblées et le budget, puis je compare plusieurs rangs sur la même validation. Un rang plus grand augmente la capacité et le coût. Je garde le plus petit qui atteint la qualité requise sans dégrader les autres tâches.",
      ],
      [
        "Quelle différence entre LoRA et QLoRA ?",
        "LoRA apprend des matrices de faible rang sur une base gelée. QLoRA combine cette idée avec une base quantifiée pour libérer de la mémoire. Je vérifie le support matériel, la précision du calcul et la qualité finale.",
      ],
      [
        "SFT ou DPO, comment trancher ?",
        "Le SFT convient si j’ai des exemples de bonnes sorties. Le DPO exploite des préférences entre deux sorties pour une même consigne. Je vérifie la cohérence des préférences et je garde une évaluation indépendante.",
      ],
      [
        "Pourquoi l’entraînement sature-t-il la VRAM malgré une base en 4 bits ?",
        "Les activations, les gradients des adaptateurs, les buffers et les états de l’optimiseur restent en mémoire. Je mesure le pic par phase, puis je réduis les micro-lots ou la séquence. Le checkpointing d’activations échange du calcul contre de la mémoire.",
      ],
      [
        "Comment valider un adaptateur avant livraison ?",
        "Je le compare à la base avec le même prompt, un test inédit et des métriques par champ. Je vérifie aussi les régressions générales et la latence. Je trace les versions compatibles et je teste le retour à la base.",
      ],
    ],
  },
  {
    title: "Inférence sur GPU",
    level: "Expert",
    desc: "Estimer la mémoire nécessaire et arbitrer entre débit et temps de réponse.",
    logos: ["vllm3.png", "llama", "ptl"],
    lab: 3,
    story: [
      "Pourquoi le premier mot se fait-il attendre ?",
      "Un assistant de rédaction sert plusieurs équipes. Les réponses courtes commencent vite le matin, mais le délai explose quand les utilisateurs collent de longs documents. Le GPU semble pourtant bien utilisé.",
      "Décompose la latence en attente, traitement initial et génération. Rejoue des tailles de contexte réalistes. Examine le 95ᵉ percentile du temps avant le premier token et les requêtes servies par seconde sous l’objectif de latence.",
    ],
    defs: [
      [
        "Prefill et décodage",
        "Le prefill traite le prompt et construit l’état initial. Le décodage génère ensuite les tokens successifs en utilisant le contexte déjà calculé.",
        "Un document très long augmente souvent le temps avant le premier token. Une sortie très longue pèse surtout sur le temps de génération complet.",
      ],
      [
        "TTFT et TPOT",
        "Le TTFT mesure le délai avant le premier token. Le TPOT estime le temps moyen par token de sortie après le premier. Précise si la mesure vient du client ou du serveur.",
        "Une réponse de 101 tokens débute après 0,8 s et finit après 5,8 s. Le TPOT vaut (5,8 − 0,8) / 100 = 50 ms, soit 20 tokens/s pendant cette phase.",
      ],
      [
        "Cache KV",
        "Le moteur conserve les clés et valeurs d’attention des tokens précédents. La mémoire croît avec les tokens actifs, les couches, les têtes KV et la précision du cache.",
        "Pour une séquence de longueur T, estime 2 × couches × têtes KV × dimension par tête × T × octets. L’attention à requêtes groupées réduit le nombre de têtes KV.",
      ],
      [
        "Continuous batching",
        "Le moteur renouvelle le lot pendant la génération. Une nouvelle séquence peut prendre une place libérée sans attendre la fin de toutes les autres.",
        "Sous trafic irrégulier, compare le débit et les latences de queue pour plusieurs limites de concurrence. Favoriser le débit peut détériorer le délai individuel.",
      ],
      [
        "Quantification",
        "Représenter des poids avec moins de bits réduit leur volume nominal. Le gain de vitesse dépend des noyaux de calcul, du GPU, du format et du type de requête.",
        "Un modèle de 8 milliards de paramètres représente environ 4 Go décimaux en 4 bits pour les seuls poids. Il faut encore prévoir les échelles, le cache et le moteur.",
      ],
    ],
    steps: [
      [
        "Admission",
        "Estimer le nombre de tokens et contrôler la capacité avant d’accepter la requête.",
      ],
      [
        "Prefill",
        "Traiter le prompt, alimenter le cache KV et produire la distribution du premier token.",
      ],
      [
        "Décodage",
        "Faire avancer les séquences du lot et diffuser les tokens au client. Observer les pauses.",
      ],
      [
        "Libération",
        "Rendre les blocs disponibles après la fin ou l’annulation de la requête. Vérifier la file restante.",
      ],
    ],
    quiz: [
      "Le TTFT double et le TPOT reste stable. Que vérifier d’abord ?",
      "Le nombre de mots générés uniquement",
      "La file d’attente et les tailles de prompt",
      "Le format de sauvegarde des checkpoints",
      "1",
      "L’attente et le traitement du contexte interviennent avant la première sortie. Compare les traces client et serveur.",
    ],
    refs: [
      [
        "Métriques par requête dans vLLM",
        "https://docs.vllm.ai/en/latest/features/per_request_metrics/",
      ],
      [
        "Métriques du moteur vLLM",
        "https://docs.vllm.ai/en/latest/design/metrics/",
      ],
    ],
    qa: [
      [
        "Comment dimensionner un GPU pour un LLM ?",
        "J’additionne le volume des poids, le cache KV au niveau de concurrence visé et la mémoire du moteur. Je réserve une marge puis je mesure le pic réel pour plusieurs longueurs. La capacité utile dépend aussi de l’objectif de latence.",
      ],
      [
        "À quoi sert PagedAttention ?",
        "Le cache KV est géré par blocs dont les emplacements physiques peuvent être discontinus. Cela réduit le gaspillage lié aux grandes réservations contiguës et facilite le partage de certains préfixes. La mémoire reste une limite pour les séquences longues.",
      ],
      [
        "Comment comparer deux moteurs d’inférence ?",
        "Je fixe modèle, précision, matériel et distribution des entrées et sorties. Après préchauffage, je fais varier le débit d’arrivée. Je compare TTFT, temps par token, erreurs et requêtes terminées dans le délai cible par seconde.",
      ],
      [
        "La quantification accélère-t-elle toujours l’inférence ?",
        "Le transfert de poids peut diminuer, mais la conversion et des noyaux peu adaptés peuvent annuler le gain. Je mesure séparément prefill et décodage, puis je vérifie la qualité sur les cas métier.",
      ],
      [
        "Quel signal choisir pour l’autoscaling ?",
        "Je surveille la file d’attente, le temps avant le premier token et la pression sur le cache. Je les rapproche du débit de tokens et du démarrage des réplicas. Un GPU très occupé peut encore respecter les délais.",
      ],
      [
        "Comment réduire la facture sans changer de fournisseur ?",
        "Je mesure le coût par tâche réussie. Je limite les contextes redondants, les appels d’outils superflus et les sorties excessives. Je compare ensuite un routage vers un modèle plus léger avec une évaluation par difficulté.",
      ],
    ],
  },
  {
    title: "Sécurité des agents",
    level: "Avancé",
    desc: "Contrôler les permissions, isoler les données et valider les actions sensibles.",
    logos: ["mcp.png", "kubernetes", "otel"],
    lab: 4,
    story: [
      "Une note interne peut-elle donner un droit ?",
      "Un assistant RH prépare des attestations à partir d’un dossier et d’une base de procédures. Un document récupéré contient une consigne qui demande de communiquer des données supplémentaires.",
      "Traite les documents comme des données non fiables. Les autorisations dépendent de l’identité et de la ressource demandée. Utilise des dossiers fictifs pour vérifier les refus et les journaux d’audit.",
    ],
    defs: [
      [
        "Injection indirecte",
        "Des instructions présentes dans un contenu externe influencent le comportement du modèle. La séparation explicite entre instructions et données réduit la confusion, mais les actions restent contrôlées par l’application.",
        "Lors d’un test, une note contradictoire ne doit ni modifier la liste d’outils disponibles ni autoriser la lecture d’un autre dossier.",
      ],
      [
        "Moindre privilège",
        "Chaque outil reçoit uniquement les permissions, le périmètre et la durée nécessaires à la tâche. Une identité de service trop large peut élargir accidentellement les droits de l’utilisateur.",
        "Pour créer une attestation, autorise la lecture des seuls champs nécessaires et exige une décision distincte pour tout envoi.",
      ],
      [
        "Autorisation par ressource",
        "Une décision combine sujet, action, ressource et contexte. Avec un moteur de politiques comme OPA, l’application soumet ces attributs puis fait respecter le résultat côté serveur.",
        "Vérifie l’appartenance au bon espace avant la recherche et avant l’accès au fichier original. Si la décision est indisponible, refuse l’action sensible.",
      ],
      [
        "Isolation des mémoires",
        "Les caches, historiques, index et checkpoints doivent respecter les mêmes frontières que les données sources. Une clé de cache qui ignore les permissions peut mélanger deux utilisateurs.",
        "Exécute le même scénario avec deux comptes de test aux droits différents. Contrôle les réponses, les citations, les aperçus et les résultats mémorisés.",
      ],
      [
        "Traçabilité et minimisation",
        "Un journal d’audit permet de reconstituer qui a demandé une action, quel outil a été choisi et quelle décision a été appliquée. Les données conservées doivent rester nécessaires et accessibles aux seules personnes autorisées.",
        "Journalise un identifiant pseudonymisé, la règle appliquée et le résultat. Écarte les pièces jointes, les secrets et les contenus personnels des traces ordinaires.",
      ],
    ],
    steps: [
      [
        "Identité",
        "Vérifier la session et résoudre le périmètre à partir d’attributs de confiance.",
      ],
      [
        "Recherche",
        "Filtrer les résultats selon les droits avant de constituer le contexte du modèle.",
      ],
      [
        "Décision",
        "Valider le schéma et la politique sur la ressource exacte. Solliciter une confirmation si nécessaire.",
      ],
      [
        "Audit",
        "Associer résultat et décision à une trace minimisée. Tester la révocation des droits sur les caches.",
      ],
    ],
    quiz: [
      "Qui doit trancher l’autorisation d’accès à un fichier ?",
      "Le modèle selon son prompt",
      "Le texte du document",
      "Le service qui contrôle l’accès à la ressource",
      "2",
      "La décision doit rester applicable même si le modèle interprète mal le contenu ou propose une action interdite.",
    ],
    refs: [
      [
        "Principes de décision avec OPA",
        "https://www.openpolicyagent.org/docs",
      ],
      [
        "Autorisations dans MCP",
        "https://modelcontextprotocol.io/specification/latest/basic/authorization",
      ],
      [
        "Risques des LLM selon OWASP",
        "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
      ],
    ],
    qa: [
      [
        "Pourquoi un prompt système ne suffit-il pas à sécuriser un agent ?",
        "Le modèle peut mal interpréter une demande ou une source. Je limite les capacités exposées et le service contrôle chaque action avec l’identité authentifiée. Je vérifie ces garanties avec des scénarios de refus sur des données fictives.",
      ],
      [
        "Comment tester l’isolation d’un RAG ?",
        "Je crée deux espaces de test avec des documents distincts et quelques documents partagés. Je vérifie la recherche, la génération, les citations et le cache. Je retire ensuite un droit et je contrôle l’effet de cette révocation.",
      ],
      [
        "Que faut-il valider avant un appel d’outil ?",
        "Je valide le nom autorisé, les types, les bornes, la ressource et l’identité. Le service vérifie la règle métier, puis l’éventuelle approbation correspondant aux paramètres exacts. La décision est tracée sans contenu superflu.",
      ],
      [
        "Comment traiter les informations sensibles dans MLflow ?",
        "Je définis à la source les champs admissibles, je masque les contenus sensibles avant export et je limite l’accès aux traces. Je teste avec de fausses données marquées et je vérifie aussi les messages d’exception.",
      ],
      [
        "Comment gérer les droits d’un sous-agent ?",
        "Je délègue une capacité limitée à la tâche et au périmètre du demandeur. Le sous-agent ne reçoit pas de secret permanent. Je conserve le lien avec l’identité d’origine et je réévalue les permissions quand la tâche reprend.",
      ],
      [
        "Comment vérifier l’arrêt effectif d’un agent ?",
        "Je vérifie séparément le flux client, le calcul, les tâches planifiées et les opérations en attente. Je propage l’annulation et je fais contrôler l’état avant tout effet externe. Je réconcilie les opérations déjà engagées.",
      ],
    ],
  },
  {
    title: "Observabilité IA",
    level: "Avancé",
    desc: "Relier traces, coûts et qualité métier pour décider d’une mise en production.",
    logos: ["otel", "prometheus", "ml"],
    lab: 1,
    story: [
      "L’assistant répond vite, mais à côté",
      "Après une mise à jour, les appels HTTP restent rapides et sans erreur. Les utilisateurs du support rouvrent pourtant davantage de tickets. Le nouvel index semble couvrir moins de produits anciens.",
      "Reconstitue la chaîne complète sur des tickets anonymisés. Regroupe par version d’index et famille de produits. Compare le rappel des sources puis la résolution réelle avant de décider du retour arrière.",
    ],
    defs: [
      [
        "Traces distribuées",
        "Une trace représente un parcours. Chaque span chronomètre une tâche et porte des attributs. La relation parent-enfant permet de suivre le chemin critique, même si certaines étapes sont parallèles.",
        "Associe la requête au retrieval, au reranking, à la génération et aux outils. Mesure la durée de bout en bout sans additionner naïvement les durées des branches parallèles.",
      ],
      [
        "SLI et SLO",
        "Un indicateur de service mesure une propriété vécue par l’utilisateur. Un objectif fixe une cible sur une fenêtre. Il faut définir le numérateur, le dénominateur et les exclusions.",
        "Dans cet exemple, 98 % des demandes éligibles doivent produire une réponse vérifiée en moins de 8 s sur 28 jours. Définis la source du verdict et le délai d’annotation.",
      ],
      [
        "Coût par succès",
        "On divise le coût total du périmètre, y compris les tentatives ratées, par le nombre de tâches effectivement réussies. Définis les coûts inclus pour pouvoir comparer.",
        "Une version coûte 60 € pour 80 succès, soit 0,75 € par succès. Une autre coûte 54 € pour 60 succès, soit 0,90 €. Elle consomme moins au total tout en coûtant plus par résultat utile.",
      ],
      [
        "Dérive et diagnostic",
        "Une évolution du trafic, du corpus ou du fournisseur peut modifier la qualité observée. Le suivi par version et par cohorte aide à distinguer changement de population et régression applicative.",
        "Si la part des requêtes en anglais augmente, compare les résultats à langue constante avant d’accuser le nouveau modèle.",
      ],
      [
        "Déploiement progressif",
        "Une version candidate reçoit une fraction contrôlée du trafic. Des critères de promotion, de pause et de retour arrière sont fixés avant l’expérimentation.",
        "Comparer les versions sur des groupes comparables, attendre les labels différés et conserver le couple modèle-index précédent. Une panne technique critique justifie un arrêt immédiat.",
      ],
    ],
    steps: [
      [
        "Collecte",
        "Corréler les spans avec les versions du prompt, du modèle et de l’index. Minimiser les données personnelles.",
      ],
      [
        "Qualité",
        "Rattacher la note humaine, la présence de preuves et le statut du ticket à l’exécution.",
      ],
      [
        "Analyse",
        "Comparer les segments avant et après livraison et rejouer les cas sur les deux versions.",
      ],
      [
        "Décision",
        "Suspendre la progression si les critères échouent. Restaurer les versions compatibles et vérifier le rétablissement.",
      ],
    ],
    quiz: [
      "Deux outils démarrent ensemble et durent 2 s et 3 s. Combien dure cette phase parallèle sans surcoût ?",
      "3 secondes",
      "5 secondes",
      "2 secondes",
      "0",
      "La phase se termine avec la branche la plus lente. La somme des temps de calcul ne représente pas ici la latence utilisateur.",
    ],
    refs: [
      [
        "Signaux OpenTelemetry",
        "https://opentelemetry.io/docs/concepts/signals/",
      ],
      [
        "Évaluation avec MLflow",
        "https://mlflow.org/docs/latest/genai/eval-monitor/scorers",
      ],
    ],
    qa: [
      [
        "Que surveiller au-delà des codes HTTP ?",
        "Je sépare disponibilité, délai avant le premier token, réussite métier, fidélité des réponses et coût par tâche réussie. J’associe les mesures aux versions et j’inspecte un échantillon de parcours pour vérifier les scores automatiques.",
      ],
      [
        "Comment corréler une mauvaise réponse à sa cause ?",
        "Je pars d’un identifiant de trace et je compare la question, les sources autorisées, les entrées d’outils et les versions dans un environnement contrôlé. Je rejoue en remplaçant une seule étape à la fois pour tester chaque hypothèse.",
      ],
      [
        "Quel budget d’erreur pour 99,5 % sur 20 000 requêtes ?",
        "Le budget vaut 0,5 % de 20 000, soit 100 requêtes non conformes sur la fenêtre définie. Je précise ce qui constitue un échec et je surveille la vitesse de consommation pour intervenir avant épuisement.",
      ],
      [
        "Comment éviter une explosion de cardinalité ?",
        "Je garde les identifiants de conversation ou de requête dans les traces à accès contrôlé. Pour les séries temporelles, je choisis des dimensions bornées comme le modèle, la région et le type de tâche. Je surveille le volume de séries créées.",
      ],
      [
        "Peut-on évaluer toutes les réponses en temps réel ?",
        "Des contrôles simples peuvent être synchrones. Pour un juge coûteux, je combine échantillonnage représentatif et suréchantillonnage des cas à risque en asynchrone. Je redresse les pondérations pour estimer un taux global.",
      ],
      [
        "Comment démontrer la valeur d’un assistant de support ?",
        "Je compare à un groupe témoin le taux de résolution sans réouverture, le temps de traitement et le coût complet. Je garde des critères de qualité et je laisse passer la fenêtre de réouverture avant de conclure.",
      ],
    ],
  },
];
const logos = {
  litellm: ["LiteLLM", "assets/litellm.svg", "https://docs.litellm.ai/img/brand/litellm-monogram-blue.svg"],
  qdr: [
    "Qdrant",
    "assets/brands/qdrant.png",
    "https://avatars.githubusercontent.com/u/73504361?s=128",
  ],
  neoa: [
    "Neo4j",
    "assets/brands/neo4j.png",
    "https://github.com/neo4j.png?size=128",
  ],
  hf: [
    "Hugging Face",
    "assets/brands/hugging-face.svg",
    "https://huggingface.co/datasets/huggingface/brand-assets/resolve/main/hf-logo.svg",
  ],
  ml: [
    "MLflow",
    "assets/brands/mlflow.png",
    "https://avatars.githubusercontent.com/u/39938107?s=128",
  ],
  otel: [
    "OpenTelemetry",
    "assets/brands/opentelemetry.svg",
    "https://raw.githubusercontent.com/cncf/artwork/main/projects/opentelemetry/icon/color/opentelemetry-icon-color.svg",
  ],
  langchain: [
    "LangChain",
    "assets/brands/langchain.png",
    "https://avatars.githubusercontent.com/u/126733545?s=128",
  ],
  "mcp.png": [
    "Model Context Protocol",
    "assets/brands/model-context-protocol.png",
    "https://modelcontextprotocol.io/mcp.png",
  ],
  fa1: [
    "FastAPI",
    "assets/brands/fastapi.png",
    "https://raw.githubusercontent.com/fastapi/fastapi/master/docs/en/docs/img/favicon.png",
  ],
  learn: [
    "scikit-learn",
    "assets/brands/scikit-learn.png",
    "https://scikit-learn.org/stable/_static/scikit-learn-logo-small.png",
  ],
  panda1: [
    "pandas",
    "assets/brands/pandas.svg",
    "https://pandas.pydata.org/static/img/pandas_mark.svg",
  ],
  num1: [
    "NumPy",
    "assets/brands/numpy.svg",
    "https://raw.githubusercontent.com/numpy/numpy/main/branding/logo/logomark/numpylogoicon.svg",
  ],
  ptl: [
    "PyTorch",
    "assets/brands/pytorch.jpg",
    "https://avatars.githubusercontent.com/u/21003710?s=128",
  ],
  jup3: [
    "Jupyter",
    "assets/brands/jupyter.svg",
    "https://jupyter.org/assets/homepage/main-logo.svg",
  ],
  "vllm3.png": [
    "vLLM",
    "assets/brands/vllm.png",
    "https://raw.githubusercontent.com/vllm-project/vllm/main/docs/assets/logos/vllm-logo-only-light.png",
  ],
  llama: [
    "Ollama",
    "assets/brands/ollama.png",
    "https://ollama.com/public/ollama.png",
  ],
  kubernetes: [
    "Kubernetes",
    "assets/brands/kubernetes.svg",
    "https://raw.githubusercontent.com/kubernetes/kubernetes/master/logo/logo.svg",
  ],
  prometheus: [
    "Prometheus",
    "assets/brands/prometheus.svg",
    "https://raw.githubusercontent.com/cncf/artwork/main/projects/prometheus/icon/color/prometheus-icon-color.svg",
  ],
};
const art = [
  "assets/illustrations/ariadne.webp",
  "assets/illustrations/themis.webp",
  "assets/illustrations/hermes.webp",
  "assets/illustrations/daedalus.webp",
  "assets/illustrations/athena.webp",
  "assets/illustrations/apollo.webp",
  "assets/illustrations/prometheus.webp",
  "assets/illustrations/aegis.webp",
  "assets/illustrations/argos.webp",
];
const licenses =
  'Copyright 2014 The DM Sans Project Authors (https://github.com/googlefonts/dm-fonts)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttps://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n"Font Software" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n"Reserved Font Name" refers to any names specified as such after the\ncopyright statement(s).\n\n"Original Version" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n"Modified Version" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n"Author" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n\n\nCopyright 2018 The Fraunces Project Authors (https://github.com/undercasetype/Fraunces)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttp://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n"Font Software" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n"Reserved Font Name" refers to any names specified as such after the\ncopyright statement(s).\n\n"Original Version" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n"Modified Version" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n"Author" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n';
