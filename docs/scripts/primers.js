// One plain-language introduction per route. Each check has the same truth value in both languages.
const Primers = {
  "debutant/0": {
    truth: false,
    ...tr(
      {
        lead: "Pour classer un message, un programme doit décider dans quelle catégorie le ranger. On peut lui donner une règle ou lui apprendre à décider à partir de messages déjà classés.",
        question: "Qui choisit la façon de classer ?",
        points: [
          [
            "Règle",
            "Une personne précise la condition à vérifier et ce qu’il faut faire si elle est remplie. Le programme suit cette consigne à chaque fois.",
          ],
          [
            "Modèle",
            "On montre au programme des messages avec leur catégorie. Pendant l’apprentissage, il ajuste des nombres qui donnent plus ou moins de poids aux indices du texte.",
          ],
          [
            "Prédiction",
            "Sur un nouveau message, le modèle utilise les indices appris pour proposer une catégorie. On doit encore vérifier que cette proposition convient.",
          ],
        ],
        statement:
          "Un modèle doit déjà avoir vu le message exact pour pouvoir le classer.",
        why: "Il cherche des indices dans un nouveau texte. Sa capacité à réussir sur des messages inédits s’appelle la généralisation.",
      },
      {
        lead: "To classify a message, a program must decide which category it belongs to. You can give it a rule or let it learn from messages people have already sorted.",
        question: "Who decides how to classify a message?",
        points: [
          [
            "Rule",
            "A person specifies a condition to check and what to do when it holds. The program follows that instruction each time.",
          ],
          [
            "Model",
            "Give the program messages paired with their categories. During training it adjusts numbers that give different amounts of weight to clues in the text.",
          ],
          [
            "Prediction",
            "For a new message, the model uses the clues it learned to suggest a category. Someone still needs to check whether the choice makes sense.",
          ],
        ],
        statement:
          "A model needs to have seen the exact message before it can classify it.",
        why: "It looks for familiar patterns in new text. Its ability to get unseen messages right is called generalization.",
      },
    ),
  },
  "debutant/1": {
    truth: true,
    ...tr(
      {
        lead: "Un dataset est un ensemble de données réunies pour répondre à une question. Dans un tableau, chaque ligne décrit un cas et chaque colonne apporte une information sur ce cas.",
        question: "Comment distinguer les indices de la réponse ?",
        points: [
          [
            "Observation",
            "Commence par nommer ce que représente une ligne. Pour apprendre à prévoir une livraison, on doit savoir si la ligne décrit un colis ou une étape de son trajet.",
          ],
          [
            "Feature",
            "C’est un indice que le modèle peut utiliser. Demande-toi si tu connaîtras cette information au moment précis où il faudra décider.",
          ],
          [
            "Label",
            "C’est la réponse de référence associée à un cas pour apprendre ou vérifier une prédiction. Elle peut n’être connue que bien après la décision.",
          ],
        ],
        statement:
          "Une ligne peut contenir tous les indices utiles alors que sa réponse reste inconnue.",
        why: "La date à laquelle on prédit et celle à laquelle on connaît le résultat peuvent être différentes. Garde cette distinction quand tu prépares les données.",
      },
      {
        lead: "A dataset is a collection of data gathered to answer a question. In a table, each row describes one case and each column gives one piece of information about it.",
        question: "How do you tell clues from answers?",
        points: [
          [
            "Observation",
            "First name what one row represents. To learn about deliveries you need to know whether a row describes a parcel or a step along its route.",
          ],
          [
            "Feature",
            "A clue the model can use. Ask whether you will actually know this information at the precise time you need to decide.",
          ],
          [
            "Label",
            "The reference answer attached to a case for learning or checking a prediction. It may become available long after the decision.",
          ],
        ],
        statement:
          "A row can have all the useful clues while its answer is still unknown.",
        why: "The time when you predict and the time when you learn the outcome can differ. Keep those moments separate when preparing data.",
      },
    ),
  },
  "debutant/2": {
    truth: false,
    ...tr(
      {
        lead: "Apprendre, c’est trouver des régularités qui serviront aussi sur des cas inconnus. Pour distinguer cet apprentissage de la mémorisation, on sépare les données selon leur rôle.",
        question: "Pourquoi garder des données de côté ?",
        points: [
          [
            "Entraînement",
            "Le modèle fait des essais, compare ses réponses aux réponses connues et ajuste ses réglages internes. C’est le lot sur lequel il apprend.",
          ],
          [
            "Validation",
            "On compare plusieurs versions sur d’autres données. Le résultat aide à choisir une version. Ces décisions font de ce lot une partie du travail de réglage.",
          ],
          [
            "Test",
            "Une fois les choix arrêtés, un dernier lot resté à l’écart sert à estimer les performances sur de nouveaux cas. Une copie d’un cas connu fausserait cette mesure.",
          ],
        ],
        statement:
          "On peut choisir la meilleure version sur le test final et utiliser le même score comme estimation indépendante.",
        why: "Ce score a servi au choix. On risque de retenir une version qui réussit particulièrement bien sur ce lot par hasard. Il faut un test indépendant.",
      },
      {
        lead: "Learning means finding patterns that also work on unfamiliar cases. To distinguish learning from memorization, give different data different jobs.",
        question: "Why set some data aside?",
        points: [
          [
            "Training",
            "The model makes predictions, checks them against known answers and adjusts its internal settings. This is the data it learns from.",
          ],
          [
            "Validation",
            "Compare versions on separate data. The result helps you choose a version, which makes these data part of the tuning process.",
          ],
          [
            "Testing",
            "Once you have made your choices, use an untouched set to estimate performance on new cases. A copy of a familiar case could distort that estimate.",
          ],
        ],
        statement:
          "You can choose a version on the final test and use the same score as an independent estimate.",
        why: "The score influenced the choice. You might have selected a version that got lucky on this set. You need an independent test.",
      },
    ),
  },
  "debutant/3": {
    truth: true,
    ...tr(
      {
        lead: "Pour évaluer un système d’alerte, on compare les alertes envoyées aux urgences réelles. Deux erreurs sont possibles, déranger quelqu’un pour rien ou passer à côté d’une urgence.",
        question: "Quel groupe faut-il regarder ?",
        points: [
          [
            "Precision",
            "Pars de toutes les alertes envoyées. Quelle part correspond à une vraie urgence ? Cette mesure indique à quel point on peut se fier à une alerte.",
          ],
          [
            "Recall",
            "Pars de toutes les urgences réelles, même celles passées inaperçues. Quelle part a déclenché une alerte ? C’est le rappel, ou recall.",
          ],
          [
            "Accuracy",
            "Pars de tous les dossiers. Compte les alertes justifiées et les dossiers ordinaires laissés tranquilles. Si les urgences sont rares, les dossiers ordinaires dominent cette mesure.",
          ],
        ],
        statement:
          "On peut avoir très peu de fausses alertes tout en laissant passer beaucoup d’urgences.",
        why: "En n’alertant que dans les cas les plus évidents, on peut obtenir une bonne precision et un recall faible. Ces mesures répondent à deux questions différentes.",
      },
      {
        lead: "To assess an alert system, compare alerts sent with real emergencies. It can go wrong in two ways, by interrupting someone unnecessarily or by missing an emergency.",
        question: "Which group should you look at?",
        points: [
          [
            "Precision",
            "Start with all the alerts sent. What share correspond to real emergencies? This tells you how much to trust an alert.",
          ],
          [
            "Recall",
            "Start with all the real emergencies, including the ones nobody noticed. What share triggered an alert? That is recall.",
          ],
          [
            "Accuracy",
            "Start with all cases. Count justified alerts and routine cases correctly left alone. If emergencies are rare, routine cases dominate this measure.",
          ],
        ],
        statement:
          "You can have very few false alarms while missing many emergencies.",
        why: "By raising alerts only for obvious cases you may get high precision and low recall. They answer different questions.",
      },
    ),
  },
  "debutant/4": {
    truth: false,
    ...tr(
      {
        lead: "Un grand modèle de langage, ou LLM, est un programme entraîné à estimer quelles suites de texte sont plausibles. Pour écrire une réponse, il répète cette prédiction un petit morceau à la fois.",
        question: "Comment une phrase prend-elle forme ?",
        points: [
          [
            "Token",
            "C’est un morceau de texte que le modèle traite comme une unité. Un mot peut occuper plusieurs tokens. Le programme qui fait ce découpage s’appelle le tokenizer.",
          ],
          [
            "Contexte",
            "Ce sont les tokens que le modèle peut prendre en compte à cet instant. La fenêtre de contexte fixe une limite à la quantité de texte qu’il peut traiter ensemble.",
          ],
          [
            "Génération",
            "Le modèle attribue une probabilité à chaque prochain token possible. Un mécanisme de sélection en retient un, l’ajoute au contexte et recommence jusqu’à une condition d’arrêt.",
          ],
        ],
        statement: "La suite la plus probable est forcément vraie.",
        why: "La probabilité porte sur la suite du texte. Pour vérifier une affirmation, il faut la comparer à une source fiable.",
      },
      {
        lead: "A large language model, or LLM, is a program trained to estimate plausible continuations of text. To write an answer it repeats this prediction one small piece at a time.",
        question: "How does a sentence take shape?",
        points: [
          [
            "Token",
            "A piece of text the model processes as a unit. One word can take several tokens. The program that splits the text is called a tokenizer.",
          ],
          [
            "Context",
            "The tokens the model can consider right now. Its context window limits how much text it can process together.",
          ],
          [
            "Generation",
            "The model assigns probabilities to possible next tokens. A selection method picks one, adds it to the context and repeats until a stopping condition is met.",
          ],
        ],
        statement: "The most likely continuation must be true.",
        why: "The probability is about what text comes next. To verify a claim, check it against a reliable source.",
      },
    ),
  },
  "debutant/5": {
    truth: false,
    ...tr(
      {
        lead: "Un prompt est le texte qui guide la réponse du modèle. Quand un autre programme doit utiliser cette réponse, il a besoin de savoir où trouver chaque information et comment la lire.",
        question: "Comment rendre une réponse exploitable ?",
        points: [
          [
            "Consigne",
            "Décris ce qu’il faut extraire, la source à consulter et ce qu’il faut signaler si l’information manque. Le modèle a ainsi une façon explicite de dire qu’il ne sait pas.",
          ],
          [
            "JSON",
            "C’est une façon d’écrire des données que les programmes savent lire. Dans un objet JSON, chaque champ a un nom et une valeur. Une valeur peut être du texte ou un nombre.",
          ],
          [
            "Schéma",
            "C’est le contrat qui indique les champs attendus et les types acceptés. Un programme peut vérifier le respect du contrat, puis comparer les valeurs au document d’origine.",
          ],
        ],
        statement:
          "Un montant qui respecte le schéma est forcément celui du document.",
        why: "Le schéma peut vérifier qu’il s’agit d’un nombre. Seule la comparaison avec la bonne ligne du document permet de vérifier le montant.",
      },
      {
        lead: "A prompt is the text that guides the model’s answer. When another program needs to use that answer, it must know where to find each piece of information and how to read it.",
        question: "What makes an answer usable by software?",
        points: [
          [
            "Instruction",
            "Specify what to extract, which source to read and what to report if data are missing. This gives the model an explicit way to say it does not know.",
          ],
          [
            "JSON",
            "A way to write data that programs can read. In a JSON object each field has a name and a value. A value can be text or a number.",
          ],
          [
            "Schema",
            "A contract specifying expected fields and allowed types. Software can check the contract and then compare the values with the original document.",
          ],
        ],
        statement:
          "An amount that passes the schema check must match the document.",
        why: "The schema can verify that the amount is a number. Only checking the correct line of the document can verify the amount.",
      },
    ),
  },
  "debutant/6": {
    truth: true,
    ...tr(
      {
        lead: "Le RAG est une méthode qui permet à une IA de consulter des documents avant de répondre. Le nom anglais, Retrieval-Augmented Generation, décrit les deux actions essentielles, chercher puis rédiger.",
        question: "Comment savoir si le texte prouve la réponse ?",
        points: [
          [
            "Recherche",
            "Le programme cherche des passages en rapport avec la question parmi les documents que la personne a le droit de lire.",
          ],
          [
            "Preuve",
            "Un passage devient utile quand il contient le fait demandé et s’applique à la situation. Un texte peut parler du bon sujet sans donner la réponse.",
          ],
          [
            "Citation",
            "C’est le lien entre une affirmation et son passage d’origine. En remontant à la source, on peut vérifier ce que l’IA a écrit et repérer ce qu’elle a ajouté.",
          ],
        ],
        statement:
          "Une réponse peut citer le bon document sans justifier tout ce qu’elle affirme.",
        why: "Il faut vérifier chaque affirmation. Une même source peut en confirmer certaines et laisser les autres sans réponse.",
      },
      {
        lead: "Retrieval-Augmented Generation, or RAG, lets an AI system consult documents before answering. The two essential actions are finding information and writing an answer with it.",
        question: "How can you tell whether a text supports an answer?",
        points: [
          [
            "Retrieval",
            "Software looks for passages related to the question among documents the reader may access.",
          ],
          [
            "Evidence",
            "A passage helps when it states the requested fact and applies to the situation. Text can discuss the right topic without giving the answer.",
          ],
          [
            "Citation",
            "A link between a claim and its source passage. Following it lets you check what the AI wrote and see what it added.",
          ],
        ],
        statement:
          "An answer can cite the right document without supporting every claim.",
        why: "Check each claim separately. One source might confirm some claims and leave others unanswered.",
      },
    ),
  },
  "debutant/7": {
    truth: true,
    ...tr(
      {
        lead: "Une condition permet à un programme de choisir quoi faire. En Python, on pose une question dont la réponse est vraie ou fausse. Le programme suit alors la branche correspondante.",
        question: "Comment lire une décision en Python ?",
        points: [
          [
            "Variable",
            "C’est un nom qui désigne une valeur. Pour suivre un programme, commence par repérer quelle valeur est associée au nom à cet instant.",
          ],
          [
            "Comparaison",
            "On vérifie une relation entre des valeurs. Le résultat est un booléen. En Python, True signifie vrai et False signifie faux.",
          ],
          [
            "Branche",
            "Le mot if ouvre la partie exécutée si le test réussit. Le mot else introduit l’autre possibilité. Le décalage des lignes vers la droite indique ce qui appartient à chaque partie.",
          ],
        ],
        statement:
          "Si le test est faux et qu’il existe un bloc else, ce bloc est exécuté.",
        why: "Python choisit l’une des deux branches. Il poursuit ensuite à la première ligne située après le bloc, si l’exécution continue.",
      },
      {
        lead: "A condition lets a program decide what to do. In Python you ask a question that can be true or false. The program then follows the corresponding branch.",
        question: "How do you read a decision in Python?",
        points: [
          [
            "Variable",
            "A name that refers to a value. To follow a program, first identify the value bound to that name at this point.",
          ],
          [
            "Comparison",
            "A check of how two values relate. The result here is a Boolean. Python spells the two possibilities True and False.",
          ],
          [
            "Branch",
            "The keyword if starts the part that runs when the test succeeds. The keyword else introduces the other possibility. Indentation shows which lines belong to each part.",
          ],
        ],
        statement:
          "If the test is false and there is an else block, that block runs.",
        why: "Python chooses one of the two branches. If execution continues it then moves to the first line after the block.",
      },
    ),
  },
  "debutant/8": {
    truth: false,
    ...tr(
      {
        lead: "Un processeur est un composant qui exécute des instructions. Le CPU et le GPU sont deux types de processeurs. Ils se distinguent surtout par la façon dont ils répartissent le travail.",
        question: "Comment se partagent-ils le travail ?",
        points: [
          [
            "CPU",
            "Le CPU (Central Processing Unit) est le processeur central. Il pilote le programme. Il sait enchaîner des tâches variées et prendre des décisions dont chacune peut dépendre de la précédente.",
          ],
          [
            "GPU",
            "Le GPU (Graphics Processing Unit) est le processeur graphique. Il possède de nombreuses unités de calcul. Il est efficace quand on peut appliquer des opérations semblables à beaucoup de données en parallèle.",
          ],
          [
            "CUDA",
            "C’est la plateforme de programmation de NVIDIA. On peut lancer sur le GPU une fonction appelée kernel. Chaque exécution individuelle de cette fonction est confiée à un thread.",
          ],
        ],
        statement:
          "Le GPU accélère forcément un programme dès qu’on lui confie du travail.",
        why: "Préparer le calcul et déplacer les données prennent du temps. Si les tâches dépendent toutes les unes des autres, le GPU aura peu de travail à mener en parallèle.",
      },
      {
        lead: "A processor is a component that runs instructions. CPUs and GPUs are two kinds of processors. A key difference is how they divide up work.",
        question: "How do they share the work?",
        points: [
          [
            "CPU",
            "The central processing unit directs the program. It can handle varied tasks and make decisions that depend on the preceding steps.",
          ],
          [
            "GPU",
            "The graphics processing unit has many computing units. It is effective when you can perform similar operations on many data items in parallel.",
          ],
          [
            "CUDA",
            "NVIDIA’s programming platform. It lets you launch a function called a kernel on the GPU. Each individual execution of that function runs in a thread.",
          ],
        ],
        statement: "Moving work to a GPU always speeds up a program.",
        why: "Preparing work and moving data take time. If each task depends on the previous one, the GPU has little work it can do in parallel.",
      },
    ),
  },
  "module/0": {
    review: "debutant/6",
    truth: false,
    ...tr(
      {
        lead: "Le RAG, pour Retrieval-Augmented Generation, permet à un modèle de langage de s’appuyer sur des documents au moment de répondre. La difficulté consiste à lui fournir le passage qui répond vraiment à la question.",
        question: "Comment le moteur retrouve-t-il un passage ?",
        points: [
          [
            "Index",
            "C’est une structure qui aide à retrouver un texte rapidement. On découpe les documents en passages et on conserve pour chacun sa source, sa version et ses droits d’accès.",
          ],
          [
            "Embedding",
            "C’est une liste de nombres, appelée vecteur, qui représente un texte. Un modèle apprend à placer des textes de sens proche dans des directions ou des positions voisines. On peut alors comparer la question aux passages.",
          ],
          [
            "Classement",
            "Le moteur ordonne les passages autorisés selon leur pertinence estimée. Un second modèle peut relire les meilleurs candidats pour affiner leur ordre. Les passages retenus rejoignent la question pour guider la réponse.",
          ],
        ],
        statement:
          "Le premier résultat de recherche est la preuve que la réponse est juste.",
        why: "Le rang mesure une pertinence estimée. Il reste à vérifier que le passage s’applique à la demande et qu’il contient le fait annoncé.",
      },
      {
        lead: "Retrieval-Augmented Generation, or RAG, lets a language model use documents at answer time. The challenge is to supply the passage that actually answers the question.",
        question: "How does the search engine find a passage?",
        points: [
          [
            "Index",
            "A structure for finding text quickly. Split documents into passages and keep the source, version and access permissions of each one.",
          ],
          [
            "Embedding",
            "A list of numbers called a vector that represents text. A model learns to place similar meanings in nearby positions or directions. This lets you compare the question with passages.",
          ],
          [
            "Ranking",
            "The engine orders permitted passages by estimated relevance. A second model can read the leading candidates again and refine their order. Selected passages join the question to guide the answer.",
          ],
        ],
        statement: "The first search result proves the answer is right.",
        why: "Rank estimates relevance. You still need to check that the passage applies to the question and states the claimed fact.",
      },
    ),
  },
  "module/1": {
    review: "debutant/4",
    truth: true,
    ...tr(
      {
        lead: "Un LLM est un grand modèle de langage qui génère du texte. L’évaluer, c’est définir ce qu’une bonne réponse doit accomplir puis vérifier ses réponses avec les mêmes critères à chaque essai.",
        question: "Comment juger deux réponses formulées différemment ?",
        points: [
          [
            "Référence",
            "C’est le point de comparaison préparé avant le test. On peut indiquer les faits indispensables et les sources admises sans imposer une phrase exacte.",
          ],
          [
            "Fidélité",
            "On part des affirmations écrites par le modèle. Pour chacune, on cherche si les documents fournis permettent réellement de la soutenir.",
          ],
          [
            "Couverture",
            "On repart de la liste des faits attendus. On vérifie lesquels apparaissent correctement dans la réponse. Cette seconde lecture fait ressortir les omissions.",
          ],
        ],
        statement:
          "Deux formulations différentes peuvent mériter la même évaluation.",
        why: "Si les critères portent sur les faits et leurs preuves, on peut accepter plusieurs formulations. Un format imposé se vérifie séparément.",
      },
      {
        lead: "A large language model, or LLM, generates text. To evaluate it, define what a good answer must accomplish and check responses against the same criteria each time.",
        question: "How do you judge two differently worded answers?",
        points: [
          [
            "Reference",
            "The comparison standard prepared before testing. You can list the required facts and accepted sources without prescribing exact wording.",
          ],
          [
            "Faithfulness",
            "Start from the claims the model wrote. For each one, check whether the supplied documents support it.",
          ],
          [
            "Coverage",
            "Return to the list of expected facts. Check which ones appear correctly in the answer. This second reading reveals omissions.",
          ],
        ],
        statement: "Different wordings can earn the same evaluation.",
        why: "When the criteria concern facts and evidence, several wordings can qualify. Check any required output format separately.",
      },
    ),
  },
  "module/2": {
    review: "debutant/5",
    truth: false,
    ...tr(
      {
        lead: "Un agent IA est un programme qui utilise un modèle pour choisir la prochaine action en fonction d’un objectif. Il regarde ce qui s’est passé, puis décide s’il doit continuer, demander de l’aide ou s’arrêter.",
        question: "Comment passe-t-on d’une intention à une action ?",
        points: [
          [
            "Objectif",
            "Il précise le résultat attendu et les limites à respecter. Une condition de fin indique au programme quand le travail est terminé ou quand il doit passer la main.",
          ],
          [
            "Outil",
            "C’est une fonction que le programme met à disposition. Le modèle propose le nom de la fonction et les informations à lui fournir. Le programme contrôle les droits avant tout appel.",
          ],
          [
            "Observation",
            "C’est le résultat renvoyé par l’outil, y compris une erreur éventuelle. Le programme le conserve dans l’état de la tâche pour que le modèle puisse choisir la suite.",
          ],
        ],
        statement:
          "Si le modèle dit qu’il a effectué une action, l’action a forcément eu lieu.",
        why: "Le texte du modèle peut décrire une intention. Pour confirmer l’action, il faut un résultat vérifiable du service responsable.",
      },
      {
        lead: "An AI agent is a program that uses a model to choose its next action in pursuit of a goal. It observes what happened and decides whether to continue, ask for help or stop.",
        question: "How does an intention turn into an action?",
        points: [
          [
            "Goal",
            "The outcome to reach and the boundaries to respect. A stopping condition tells the program when the work is finished or when to hand it over.",
          ],
          [
            "Tool",
            "A function made available by the program. The model suggests the function name and the information to send. The program checks permissions before making a call.",
          ],
          [
            "Observation",
            "The result returned by the tool, including possible errors. The program keeps it in the task state so the model can decide what to do next.",
          ],
        ],
        statement:
          "If a model says it took an action, that action must have happened.",
        why: "The model’s text can describe an intention. Confirm the outcome with a verifiable result from the responsible service.",
      },
    ),
  },
  "module/3": {
    review: "debutant/0",
    truth: true,
    ...tr(
      {
        lead: "Le Machine Learning permet à un programme d’apprendre des relations à partir de données. En apprentissage supervisé, on lui montre des cas dont on connaît déjà la réponse pour qu’il apprenne à prévoir celle de nouveaux cas.",
        question: "Que change le programme quand il apprend ?",
        points: [
          [
            "Modèle",
            "C’est une fonction qui transforme les informations disponibles en une prédiction. Des nombres internes, appelés paramètres, déterminent la façon dont ces informations influencent sa réponse.",
          ],
          [
            "Erreur",
            "Pendant l’entraînement, on compare la prédiction au résultat connu. Une fonction de perte transforme l’écart en une valeur qui sert à guider le prochain ajustement.",
          ],
          [
            "Apprentissage",
            "Un algorithme ajuste les paramètres pour réduire la perte. Pour savoir si le modèle a appris une relation utile, on vérifie ensuite ses prédictions sur des cas qu’il n’a jamais vus.",
          ],
        ],
        statement:
          "Un modèle peut très bien réussir sur les données qui ont servi à l’entraîner et échouer ensuite.",
        why: "Il peut avoir mémorisé des détails propres à ces données. Quand ces détails ne se retrouvent pas ailleurs, on parle de surapprentissage.",
      },
      {
        lead: "Machine learning lets a program learn relationships from data. In supervised learning, it sees cases with known answers so it can learn to predict answers for new cases.",
        question: "What changes when the program learns?",
        points: [
          [
            "Model",
            "A function that turns available information into a prediction. Internal numbers called parameters determine how that information influences its answer.",
          ],
          [
            "Error",
            "During training, compare the prediction with the known outcome. A loss function turns the discrepancy into a number that guides the next adjustment.",
          ],
          [
            "Learning",
            "An algorithm adjusts parameters to reduce loss. Check the model on previously unseen cases to find out whether it learned a useful relationship.",
          ],
        ],
        statement:
          "A model can do very well on its training data and then perform poorly.",
        why: "It may have memorized details specific to that data. When those details fail to transfer, this is called overfitting.",
      },
    ),
  },
  "module/4": {
    review: "module/3",
    truth: false,
    ...tr(
      {
        lead: "Le Deep Learning, ou apprentissage profond, permet à un programme d’apprendre en faisant passer les données à travers plusieurs couches de calcul. Cet ensemble s’appelle un réseau de neurones. Chaque couche apprend à transformer ce que la précédente lui transmet.",
        question: "Comment une erreur fait-elle évoluer le réseau ?",
        points: [
          [
            "Neurone",
            "C’est une petite opération de calcul. Elle combine des valeurs en donnant à chacune une importance, appelée poids. Une fonction d’activation transforme ensuite le résultat.",
          ],
          [
            "Couche",
            "Plusieurs neurones travaillent sur les mêmes entrées et produisent de nouvelles valeurs. En reliant les couches, le réseau peut apprendre des combinaisons de plus en plus élaborées.",
          ],
          [
            "Rétropropagation",
            "Une fois l’erreur mesurée en sortie, on remonte le réseau pour calculer comment chaque poids influence cette erreur. Ces informations forment le gradient. Un algorithme de mise à jour s’en sert pour ajuster les poids.",
          ],
        ],
        statement:
          "La rétropropagation choisit à elle seule les nouveaux poids.",
        why: "Elle calcule les gradients. C’est l’optimiseur qui utilise ces gradients et une taille de pas pour modifier les poids.",
      },
      {
        lead: "Deep learning is a form of machine learning that passes data through several layers of computation. Together they form a neural network. Each layer learns to transform what the previous one passes along.",
        question: "How does an error change a network?",
        points: [
          [
            "Neuron",
            "A small computation. It combines input values, giving each an importance called a weight. An activation function then transforms the result.",
          ],
          [
            "Layer",
            "Several neurons work on the same inputs to produce new values. Connecting layers lets a network learn increasingly elaborate combinations.",
          ],
          [
            "Backpropagation",
            "After measuring the error at the output, work backward through the network to calculate how each weight affects that error. Together these derivatives form the gradient. An update algorithm uses it to adjust the weights.",
          ],
        ],
        statement: "Backpropagation alone chooses the new weights.",
        why: "It computes gradients. The optimizer uses those gradients and a step size to change the weights.",
      },
    ),
  },
  "module/5": {
    review: "module/4",
    truth: true,
    ...tr(
      {
        lead: "Le fine-tuning consiste à reprendre un modèle déjà entraîné pour lui faire apprendre une tâche plus précise. On cherche à modifier durablement sa façon de répondre en poursuivant son entraînement sur des données choisies.",
        question: "Quelle partie du modèle faut-il modifier ?",
        points: [
          [
            "Modèle de base",
            "Les connaissances acquises pendant le premier entraînement sont encodées dans des nombres appelés poids. Partir de ces poids évite de recommencer l’apprentissage depuis zéro.",
          ],
          [
            "Adaptateur",
            "C’est un petit ensemble de paramètres supplémentaires que l’on peut entraîner en gardant les poids de départ fixes. On dit alors que les poids de base sont gelés.",
          ],
          [
            "LoRA",
            "Cette méthode apprend une correction à l’aide de deux petits tableaux de nombres, appelés matrices. Leur dimension commune, le rang choisi, limite la complexité de cette correction et le nombre de valeurs à entraîner.",
          ],
        ],
        statement:
          "On peut modifier le comportement du modèle tout en gardant ses poids d’origine fixes.",
        why: "Les paramètres de l’adaptateur changent le résultat du calcul. On peut comparer le modèle avec et sans cet adaptateur sur les mêmes demandes.",
      },
      {
        lead: "Fine-tuning continues the training of an existing model to teach a more specific task. The goal is to make a lasting change to how it responds by training on selected data.",
        question: "Which part of the model needs to change?",
        points: [
          [
            "Base model",
            "Knowledge acquired in initial training is encoded in numbers called weights. Starting from those weights avoids learning everything from scratch.",
          ],
          [
            "Adapter",
            "A small set of extra parameters that can be trained while keeping the original weights fixed. Those base weights are said to be frozen.",
          ],
          [
            "LoRA",
            "This method learns an update using two small tables of numbers called matrices. Their shared dimension, the chosen rank, limits the complexity of the update and the number of values to train.",
          ],
        ],
        statement:
          "You can change a model’s behavior while keeping its original weights fixed.",
        why: "Adapter parameters change the result of the computation. Compare the model on the same requests with and without the adapter.",
      },
    ),
  },
  "module/6": {
    review: "debutant/8",
    truth: false,
    ...tr(
      {
        lead: "L’inférence, c’est le moment où un modèle déjà entraîné utilise ce qu’il a appris pour produire une réponse. Le GPU est un processeur qui peut effectuer beaucoup de calculs semblables en parallèle.",
        question:
          "Pourquoi le début et la suite de la réponse ont-ils des rythmes différents ?",
        points: [
          [
            "Token",
            "Le modèle traite le texte par morceaux appelés tokens. Un token peut représenter un mot, une partie de mot ou un signe.",
          ],
          [
            "Prefill",
            "Le modèle traite les tokens de la demande, prépare les informations à réutiliser et calcule les possibilités pour le premier token de réponse. Une partie de ce travail peut se faire en parallèle.",
          ],
          [
            "Décodage",
            "Pour poursuivre la réponse, le modèle s’appuie sur ce qu’il vient de produire. Dans la génération classique, il ajoute un token à la fois. Chaque choix influence donc le suivant.",
          ],
        ],
        statement:
          "Dès que le premier token est affiché, tous les suivants sont déjà calculés.",
        why: "Dans ce mode de génération, les choix restants dépendent des tokens qui viennent d’être produits. C’est pourquoi on mesure séparément le délai initial et le rythme de la suite.",
      },
      {
        lead: "Inference is when a trained model uses what it has learned to produce an answer. A GPU is a processor that can perform many similar computations in parallel.",
        question:
          "Why can the start of an answer feel different from the rest?",
        points: [
          [
            "Token",
            "The model processes text in pieces called tokens. A token can represent a word, part of a word or punctuation.",
          ],
          [
            "Prefill",
            "The model processes the request tokens, prepares information for reuse and computes possibilities for the first output token. It can do some of this work in parallel.",
          ],
          [
            "Decoding",
            "The model uses what it has just generated to continue. In standard generation it adds one token at a time, so each choice influences the next.",
          ],
        ],
        statement:
          "Once the first token appears, all later tokens have already been calculated.",
        why: "In this generation mode the remaining choices depend on tokens just produced. That is why we measure initial delay separately from the pace of the rest.",
      },
    ),
  },
  "module/7": {
    review: "module/2",
    truth: false,
    ...tr(
      {
        lead: "Un agent IA choisit des actions pour atteindre un objectif. Le programme qui les exécute dispose de droits d’accès. Le sécuriser consiste à limiter ce qu’il peut lire ou modifier pour le compte de la personne qui l’utilise.",
        question: "Qui a le dernier mot sur une autorisation ?",
        points: [
          [
            "Identité",
            "L’authentification permet de vérifier qui fait la demande. Le service technique et la personne pour laquelle il agit peuvent avoir des droits différents.",
          ],
          [
            "Permission",
            "Une permission associe une action à une ressource précise. Lire un document, le modifier et le transmettre sont des actions distinctes qui demandent des vérifications séparées.",
          ],
          [
            "Contrôle",
            "Le service qui détient la ressource vérifie les permissions en vigueur avant d’agir. Le texte lu par le modèle peut influencer sa proposition, mais seul un contrôle de confiance peut autoriser l’action.",
          ],
        ],
        statement:
          "Une personne identifiée peut utiliser tous les outils accessibles au programme.",
        why: "L’identité indique qui demande. L’autorisation détermine quelles actions cette personne peut accomplir sur la ressource visée.",
      },
      {
        lead: "An AI agent can propose actions to a program with real access rights. Securing it means limiting what it can read or change on behalf of the person using it.",
        question: "Who has the final say on access?",
        points: [
          [
            "Identity",
            "Authentication verifies who is asking. A technical service and the person it acts for may have different rights.",
          ],
          [
            "Permission",
            "A permission connects an action to a specific resource. Reading, editing and sharing a document are separate actions requiring separate checks.",
          ],
          [
            "Enforcement",
            "The service that owns the resource checks current permissions before acting. Text the model reads can influence its proposal, but only a trusted check can authorize the action.",
          ],
        ],
        statement:
          "An identified user may use every tool available to the program.",
        why: "Identity tells you who is asking. Authorization determines which actions this person may take on the target resource.",
      },
    ),
  },
  "module/8": {
    review: "debutant/3",
    truth: true,
    ...tr(
      {
        lead: "L’observabilité est la capacité à comprendre ce qui se passe à l’intérieur d’un service à partir des informations qu’il produit. Pour une IA, on veut aussi savoir si la réponse a réellement aidé la personne.",
        question: "Comment passer d’un symptôme à une cause possible ?",
        points: [
          [
            "Métrique",
            "C’est une mesure numérique suivie dans le temps. Elle indique l’ampleur d’un changement et les groupes touchés. Elle permet de repérer le moment où le service se dégrade.",
          ],
          [
            "Trace",
            "C’est le parcours d’une demande à travers les composants. Chaque opération enregistrée, appelée span, porte un début et une fin. La trace montre où le temps a été passé.",
          ],
          [
            "Évaluation",
            "Elle vérifie une qualité attendue de la réponse. Relier son résultat à la trace permet de retrouver les étapes communes aux réponses décevantes et de tester une hypothèse.",
          ],
        ],
        statement:
          "Un service peut répondre rapidement et pourtant rendre de moins bons résultats.",
        why: "Le temps de réponse décrit la vitesse. Pour suivre l’utilité, il faut aussi vérifier le contenu selon des critères définis avec les utilisateurs.",
      },
      {
        lead: "Observability is the ability to understand a service’s internal behavior from the signals it produces. For AI we also want to know whether the answer actually helped the user.",
        question: "How do you get from a symptom to a possible cause?",
        points: [
          [
            "Metric",
            "A numerical measure tracked over time. It shows the scale of a change and the groups affected. It helps identify when service began to degrade.",
          ],
          [
            "Trace",
            "The path of one request through the components. Each recorded operation, called a span, has a start and end. The trace shows where time was spent.",
          ],
          [
            "Evaluation",
            "A check of an expected quality of the answer. Connecting the result to a trace helps find steps shared by disappointing answers and test a hypothesis.",
          ],
        ],
        statement: "A fast service can deliver increasingly poor results.",
        why: "Response time measures speed. To track usefulness, also check the content against criteria agreed with users.",
      },
    ),
  },
  "expert/0": {
    review: "debutant/7",
    truth: false,
    ...tr(
      {
        lead: "La charge est la quantité de travail demandée à un service au fil du temps. Un test de charge reproduit ces demandes pour comprendre à partir de quel rythme les utilisateurs commencent à attendre.",
        question: "Pourquoi le service peut-il ralentir sans s’arrêter ?",
        points: [
          [
            "Arrivées",
            "C’est le rythme des nouvelles demandes. Un test ouvert programme les arrivées indépendamment des réponses. Dans un test fermé, chaque utilisateur attend avant de recommencer.",
          ],
          [
            "Débit",
            "C’est le nombre de demandes terminées par unité de temps. La capacité est le débit que le service peut soutenir pour le type de travail étudié.",
          ],
          [
            "File d’attente",
            "Quand les demandes arrivent plus vite que le service ne peut les traiter, le travail en attente s’accumule si rien n’est rejeté ou abandonné. Les nouvelles demandes doivent attendre leur tour.",
          ],
        ],
        statement:
          "Un débit de sortie stable signifie que le temps d’attente reste stable.",
        why: "Le débit peut rester au maximum pendant que la file continue de grossir. Il faut suivre les arrivées, les sorties et le temps passé dans la file.",
      },
      {
        lead: "Load is the work a service receives over time. A load test recreates requests to find out when users start to wait.",
        question: "Why can a service slow down without stopping?",
        points: [
          [
            "Arrivals",
            "The rate of new requests. An open test schedules arrivals independently of responses. In a closed test each user waits before starting again.",
          ],
          [
            "Throughput",
            "The number of requests completed per unit of time. Capacity is the rate the service can sustain for the workload being studied.",
          ],
          [
            "Queue",
            "If requests arrive faster than the service can complete them, outstanding work grows unless requests are rejected or abandoned. New arrivals have to wait their turn.",
          ],
        ],
        statement: "Steady output means waiting time is steady.",
        why: "Output can stay at capacity while the queue grows. Track arrivals, completions and time spent waiting.",
      },
    ),
  },
  "expert/1": {
    review: "module/6",
    truth: true,
    ...tr(
      {
        lead: "Le KV cache est une mémoire de travail temporaire. Quand un modèle écrit une réponse, il y conserve une partie des calculs déjà faits sur le texte pour pouvoir les réutiliser à la suite.",
        question: "Que garde le modèle en mémoire ?",
        points: [
          [
            "Token",
            "Le texte est découpé en petits morceaux appelés tokens. Pour produire le prochain morceau, le modèle doit déterminer quelles informations des morceaux précédents lui seront utiles.",
          ],
          [
            "Clé et valeur",
            "Pour chaque token, le modèle calcule des nombres appelés clés (Key) et valeurs (Value). Les clés servent à déterminer où porter son attention. Les valeurs fournissent les informations à combiner selon cette attention.",
          ],
          [
            "Cache",
            "Le modèle conserve ces clés et valeurs au lieu de les recalculer à chaque étape. Avec un cache qui garde tout le texte, chaque nouveau token occupe un peu plus de mémoire sur le processeur graphique, le GPU.",
          ],
        ],
        statement:
          "Deux réponses du même modèle peuvent utiliser des quantités de mémoire différentes.",
        why: "Les paramètres du modèle sont les mêmes. En revanche, la quantité de texte à garder en mémoire peut varier d’une conversation à l’autre.",
      },
      {
        lead: "The KV cache is temporary working memory. As a model writes an answer, it keeps some of the work it has already done on the text so it can reuse it later.",
        question: "What does the model keep in memory?",
        points: [
          [
            "Token",
            "Text is split into small pieces called tokens. To produce the next piece the model needs to determine which information from earlier pieces is useful.",
          ],
          [
            "Key and value",
            "For each token the model computes numbers called keys and values. Keys help determine where to pay attention. Values supply the information to combine according to that attention.",
          ],
          [
            "Cache",
            "The model saves these keys and values so it can reuse them. With a cache that keeps all previous text, every new token uses a little more memory on the graphics processor, or GPU.",
          ],
        ],
        statement:
          "Two answers from the same model can use different amounts of memory.",
        why: "The model parameters stay the same. The amount of text held in memory can vary between conversations.",
      },
    ),
  },
  "expert/2": {
    review: "debutant/8",
    truth: true,
    ...tr(
      {
        lead: "Un GPU doit à la fois déplacer des données et effectuer des calculs. Le modèle Roofline aide à déterminer laquelle de ces deux contraintes limite la vitesse maximale d’un calcul.",
        question: "Comment distinguer les deux limites ?",
        points: [
          [
            "Calcul",
            "Le processeur peut effectuer un certain nombre d’opérations par seconde. Son maximum théorique dépend notamment de la précision choisie pour représenter les nombres.",
          ],
          [
            "Bande passante",
            "C’est la quantité de données que la mémoire peut transférer en une seconde. Si le processeur attend les données, une partie de ses unités de calcul reste inactive.",
          ],
          [
            "Intensité",
            "L’intensité arithmétique décrit le nombre d’opérations effectuées par octet transféré. Plus on réutilise les mêmes données, plus le processeur peut travailler avec chaque octet reçu.",
          ],
        ],
        statement:
          "Réduire les transferts peut être plus utile qu’augmenter la puissance de calcul.",
        why: "Si la mémoire limite déjà le débit, ajouter des unités de calcul ne fait pas arriver les données plus vite. Réutiliser les données peut lever cette limite.",
      },
      {
        lead: "A GPU must both move data and perform calculations. The Roofline model helps identify which constraint limits the top speed of a computation.",
        question: "How do you tell the two limits apart?",
        points: [
          [
            "Compute",
            "A processor can perform a certain number of operations per second. Its theoretical peak depends in part on the precision used to represent numbers.",
          ],
          [
            "Bandwidth",
            "The amount of data memory can transfer per second. When the processor waits for data, some computing units sit idle.",
          ],
          [
            "Intensity",
            "Arithmetic intensity describes how many operations you perform per byte transferred. Reusing the same data lets the processor do more work with each byte it receives.",
          ],
        ],
        statement:
          "Reducing transfers can help more than increasing computing power.",
        why: "When memory limits throughput, adding computing units cannot feed them faster. Reusing data may lift that limit.",
      },
    ),
  },
  "expert/3": {
    review: "expert/0",
    truth: false,
    ...tr(
      {
        lead: "Un batch est un groupe de demandes que le GPU traite ensemble. Le dynamic batching construit ces groupes au fil des arrivées pour partager une partie du travail de calcul.",
        question: "Pourquoi regrouper des demandes peut-il faire attendre ?",
        points: [
          [
            "Arrivée",
            "Une demande arrive avec des données à traiter. Le programme qui organise le travail, appelé ordonnanceur, vérifie quelles demandes peuvent être calculées ensemble.",
          ],
          [
            "Formation",
            "L’ordonnanceur peut attendre brièvement d’autres demandes compatibles. La première attend alors plus longtemps que celles qui rejoignent le groupe juste avant le départ.",
          ],
          [
            "Exécution",
            "Une fois le groupe lancé, le GPU effectue le calcul partagé. Pour connaître le délai vécu par chaque personne, il faut aussi compter son attente avant le lancement.",
          ],
        ],
        statement:
          "Si le GPU termine plus de demandes par seconde, chaque personne obtient forcément sa réponse plus tôt.",
        why: "Le débit collectif peut augmenter alors que le premier client attend plus longtemps la formation de son groupe. Mesure les deux effets séparément.",
      },
      {
        lead: "A batch is a group of requests processed together by a GPU. Dynamic batching builds groups as requests arrive so they can share computation.",
        question: "Why can grouping requests make someone wait?",
        points: [
          [
            "Arrival",
            "A request brings data to process. The program organizing work, called the scheduler, checks which requests can run together.",
          ],
          [
            "Formation",
            "The scheduler may briefly wait for compatible requests. The first request then waits longer than those joining just before dispatch.",
          ],
          [
            "Execution",
            "Once the batch starts, the GPU performs the shared computation. Each person’s total delay also includes the time they spent waiting for dispatch.",
          ],
        ],
        statement:
          "If the GPU finishes more requests per second, everyone gets a faster response.",
        why: "Overall throughput can rise while the first caller waits longer for a group to form. Measure the two effects separately.",
      },
    ),
  },
  "expert/4": {
    review: "module/8",
    truth: false,
    ...tr(
      {
        lead: "Le chemin critique est la suite d’opérations qui fixe le moment où une réponse peut être prête. Pour le trouver, on cherche ce qui doit absolument être terminé avant que la suite puisse commencer.",
        question: "Quelles opérations font réellement attendre ?",
        points: [
          [
            "Trace",
            "Une trace rassemble les opérations d’une même demande. Elle permet de suivre le travail entre services et de voir quelles opérations se déroulent au même moment.",
          ],
          [
            "Span",
            "Un span est l’enregistrement d’une opération, avec son début et sa fin. Deux spans qui se chevauchent occupent en partie le même temps sur l’horloge de l’utilisateur.",
          ],
          [
            "Dépendance",
            "Une étape qui a besoin de plusieurs résultats attend le dernier. Il faut donc repérer quand chacun devient disponible et vérifier que la suite l’attend réellement.",
          ],
        ],
        statement:
          "Additionner les durées de tous les spans donne toujours le temps de réponse.",
        why: "Ce calcul peut compter plusieurs fois la même période. Reconstitue les attentes et les opérations parallèles à partir de leurs dates de début et de fin.",
      },
      {
        lead: "The critical path is the sequence of operations that determines when a response can be ready. To find it, identify what must finish before the next work can begin.",
        question: "Which operations actually make users wait?",
        points: [
          [
            "Trace",
            "A trace collects operations for one request. It helps you follow work across services and see which operations run at the same time.",
          ],
          [
            "Span",
            "A span records an operation with its start and end. Overlapping spans occupy some of the same time on the user’s clock.",
          ],
          [
            "Dependency",
            "A step that requires several results waits for the last one. Identify when each becomes available and check whether the next step actually needs it.",
          ],
        ],
        statement: "Adding all span durations always gives response time.",
        why: "That sum may count the same time more than once. Reconstruct waits and parallel work from their start and end times.",
      },
    ),
  },
  "expert/5": {
    review: "debutant/3",
    truth: true,
    ...tr(
      {
        lead: "Le Speech to Text est la conversion de paroles enregistrées en texte. Pour mesurer la qualité de cette transcription, on la compare à une version vérifiée de ce qui a été dit.",
        question: "Comment repérer ce qui a changé entre deux textes ?",
        points: [
          [
            "Référence",
            "C’est le texte vérifié. On applique les mêmes règles d’écriture aux deux textes pour que la ponctuation, les nombres ou les majuscules ne créent pas de différences artificielles.",
          ],
          [
            "Alignement",
            "On fait correspondre les mots dans leur ordre. On cherche la façon la plus courte de passer de la référence à la transcription en remplaçant, retirant ou ajoutant des mots.",
          ],
          [
            "WER",
            "Le Word Error Rate rapporte le nombre minimal de ces modifications au nombre de mots de la référence. Un mot ajouté compte comme une erreur, même si tous les mots attendus sont présents.",
          ],
        ],
        statement:
          "Une transcription qui contient tous les mots attendus peut avoir un WER supérieur à zéro.",
        why: "Des mots supplémentaires ou un ordre différent peuvent nécessiter des corrections. Le WER tient compte de la séquence complète.",
      },
      {
        lead: "Speech to text converts recorded speech into writing. To measure transcription quality, compare the result with a checked version of what was said.",
        question: "How do you spot what changed between two texts?",
        points: [
          [
            "Reference",
            "The verified text. Apply the same writing rules to both texts so punctuation, numbers and capitalization do not create artificial differences.",
          ],
          [
            "Alignment",
            "Match words in sequence. Look for the shortest way to turn the reference into the transcript by replacing, deleting or inserting words.",
          ],
          [
            "WER",
            "Word error rate compares the minimum number of those edits with the number of reference words. An extra word counts as an error even if every expected word is present.",
          ],
        ],
        statement:
          "A transcript that contains every expected word can have a WER above zero.",
        why: "Extra words or a different order can require edits. WER accounts for the complete sequence.",
      },
    ),
  },
  "expert/6": {
    review: "module/8",
    truth: false,
    ...tr(
      {
        lead: "Un déploiement canary consiste à proposer une nouvelle version à une partie des utilisateurs pendant que les autres gardent la version stable. Cela permet de repérer une dégradation avant de l’étendre à tout le monde.",
        question: "Comment isoler l’effet du changement ?",
        points: [
          [
            "Référence",
            "La version stable reste active en même temps que la nouvelle. Elle sert à voir comment le service se comporte dans les conditions du moment.",
          ],
          [
            "Cohorte",
            "C’est le groupe des demandes traitées par une même version. On compare des groupes qui se ressemblent pour éviter de confondre une différence de charge avec un effet du logiciel.",
          ],
          [
            "Décision",
            "Avant de démarrer, fixe les critères qui imposent l’arrêt et la quantité de données nécessaire pour les évaluer. Examine séparément les résultats de chaque version.",
          ],
        ],
        statement:
          "Une moyenne globale satisfaisante suffit pour étendre le canary.",
        why: "Le groupe exposé à la nouvelle version peut être trop petit pour changer sensiblement la moyenne. Regarde son résultat propre et le nombre de demandes observées.",
      },
      {
        lead: "A canary release sends a new version to a subset of users while everyone else keeps the stable version. It helps detect a regression before exposing everyone.",
        question: "How can you isolate the effect of a change?",
        points: [
          [
            "Baseline",
            "The stable version runs alongside the new one. It shows how the service behaves under current conditions.",
          ],
          [
            "Cohort",
            "The requests handled by one version. Compare similar groups so that differences in workload do not look like software effects.",
          ],
          [
            "Decision",
            "Before starting, define what will stop the release and how much evidence you need. Examine each version’s results separately.",
          ],
        ],
        statement: "A good overall average is enough to expand the canary.",
        why: "The exposed group may be too small to noticeably move the overall average. Inspect its own result and the number of requests observed.",
      },
    ),
  },
  "expert/7": {
    review: "module/8",
    truth: true,
    ...tr(
      {
        lead: "Un budget d’erreur est la marge de défaillances que laisse un objectif de fiabilité sur une période. Pour le calculer, on doit d’abord dire ce qu’est une demande réussie du point de vue de l’utilisateur.",
        question: "Comment relier une mesure à une décision ?",
        points: [
          [
            "SLI",
            "Le Service Level Indicator est la mesure de la qualité observée. Ici, on regarde la proportion de demandes qui réunissent toutes les conditions de réussite.",
          ],
          [
            "SLO",
            "Le Service Level Objective est la cible que cette mesure doit atteindre sur une période définie. On fixe à l’avance les demandes qui entrent dans le calcul.",
          ],
          [
            "Budget",
            "La part de demandes que l’objectif permet de manquer constitue le budget. Chaque demande non conforme en consomme une unité dans un budget compté en requêtes.",
          ],
        ],
        statement:
          "Une réponse techniquement réussie peut consommer du budget.",
        why: "Si la définition d’un succès impose aussi un délai, une réponse trop tardive manque l’objectif. On ne la compte qu’une fois.",
      },
      {
        lead: "An error budget is the room for failure allowed by a reliability target over a period. To calculate it, first define what counts as a successful request from the user’s perspective.",
        question: "How does a measurement inform a decision?",
        points: [
          [
            "SLI",
            "A service level indicator measures observed quality. Here it is the fraction of requests that meet every condition for success.",
          ],
          [
            "SLO",
            "A service level objective sets the target for that measure over a defined period. Decide in advance which requests count.",
          ],
          [
            "Budget",
            "The share of requests the objective allows you to miss forms the budget. With a request-based budget, each bad request consumes one unit.",
          ],
        ],
        statement:
          "A technically successful response can consume error budget.",
        why: "If success also requires a deadline, a late answer misses the objective. Count it only once.",
      },
    ),
  },
  "cloud/aws": {
    review: "debutant/6",
    truth: false,
    ...tr(
      {
        lead: "Amazon Bedrock est un service AWS qui permet à une application d’utiliser des modèles d’IA. Quand plusieurs clients partagent l’application, il faut maîtriser quels documents peuvent servir à chaque réponse.",
        question: "Comment séparer les documents de plusieurs clients ?",
        points: [
          [
            "Tenant",
            "Un tenant représente une organisation dans une application partagée. Le serveur vérifie à quelle organisation appartient la demande et quels documents la personne peut lire.",
          ],
          [
            "Métadonnées",
            "Ce sont des informations attachées à un document, comme son propriétaire. Elles permettent au moteur de sélectionner les passages autorisés avant de les envoyer au modèle.",
          ],
          [
            "Filtre",
            "C’est une condition que le serveur impose à la recherche. Il la construit à partir des droits vérifiés et contrôle les passages reçus avant de les utiliser.",
          ],
        ],
        statement:
          "Le droit de l’application d’appeler Bedrock donne aussi à l’utilisateur le droit de lire tous les documents.",
        why: "L’application a sa propre identité technique. Elle doit en plus vérifier les droits de la personne sur les documents, y compris lors de la lecture d’une réponse en cache.",
      },
      {
        lead: "Amazon Bedrock is an AWS service that lets applications use AI models. When customers share an application, it must control which documents can contribute to each answer.",
        question: "How can you keep customers’ documents separate?",
        points: [
          [
            "Tenant",
            "A tenant represents an organization within a shared application. The server verifies which organization a request belongs to and what the person may read.",
          ],
          [
            "Metadata",
            "Information attached to a document, such as ownership. It helps the search engine select allowed passages before sending them to the model.",
          ],
          [
            "Filter",
            "A condition the server imposes on retrieval. It builds the condition from verified permissions and checks the passages returned before using them.",
          ],
        ],
        statement:
          "The application’s permission to call Bedrock also grants its users access to all documents.",
        why: "The application has its own technical identity. It must also check each reader’s document permissions, including when serving a cached answer.",
      },
    ),
  },
  "cloud/azure": {
    review: "module/0",
    truth: true,
    ...tr(
      {
        lead: "Azure AI Search est un service de recherche dans des contenus préparés à l’avance. La recherche hybride combine deux façons de retrouver un texte, par ses mots et par son sens.",
        question: "Comment réunir deux façons de chercher ?",
        points: [
          [
            "Mots",
            "La recherche textuelle compare les mots de la demande à ceux des documents. C’est utile quand une référence ou une expression précise permet d’identifier la bonne source.",
          ],
          [
            "Sens",
            "La recherche vectorielle transforme les textes en listes de nombres appelées embeddings. On compare ces représentations pour rapprocher des formulations différentes qui parlent de la même chose.",
          ],
          [
            "Fusion",
            "Chaque recherche produit un classement. La méthode RRF, Reciprocal Rank Fusion, tient compte de la position de chaque document dans les listes pour obtenir un ordre commun.",
          ],
        ],
        statement:
          "Un passage qui arrive bien placé dans les deux listes peut passer devant le premier résultat d’une seule liste.",
        why: "La méthode additionne les contributions de chaque liste où le passage figure. Un bon rang dans plusieurs listes peut faire la différence.",
      },
      {
        lead: "Azure AI Search is a service for searching previously indexed content. Hybrid search combines two ways to find text, by its words and by its meaning.",
        question: "How do two search methods work together?",
        points: [
          [
            "Words",
            "Text search compares query terms with document terms. This helps when an identifier or a specific phrase can identify the right source.",
          ],
          [
            "Meaning",
            "Vector search turns text into lists of numbers called embeddings. Comparing those representations helps find different ways of expressing the same idea.",
          ],
          [
            "Fusion",
            "Each search produces a ranking. Reciprocal Rank Fusion, or RRF, uses the position of each document in the lists to produce one combined order.",
          ],
        ],
        statement:
          "A passage that ranks well in both lists can outrank the first result of one list.",
        why: "The method adds contributions from every list containing the passage. Ranking well in several lists can make the difference.",
      },
    ),
  },
  "cloud/gcp": {
    review: "expert/0",
    truth: false,
    ...tr(
      {
        lead: "Sur Google Cloud, une application peut envoyer des demandes à Gemini, une famille de modèles d’IA. Quand trop de demandes se présentent en même temps, un service peut en refuser une partie pour protéger sa capacité.",
        question: "Comment réagir quand le service ne peut plus suivre ?",
        points: [
          [
            "HTTP 429",
            "HTTP est le protocole utilisé ici pour échanger une demande et une réponse. Le code 429 signale une limitation. Elle peut venir d’une limite d’usage ou de la capacité disponible.",
          ],
          [
            "Retry",
            "Un retry est une nouvelle tentative. Elle crée du travail supplémentaire. Vérifie que l’opération peut être rejouée et que le délai laissé à l’utilisateur le permet.",
          ],
          [
            "Backoff",
            "On augmente progressivement l’attente entre les essais. Une variation aléatoire du délai, appelée jitter, réduit les chances que tous les clients reviennent ensemble.",
          ],
        ],
        statement:
          "Relancer immédiatement toutes les demandes refusées réduit toujours l’attente.",
        why: "Les nouvelles tentatives peuvent entretenir la surcharge. Espace-les, borne leur nombre et préserve le temps restant pour répondre.",
      },
      {
        lead: "On Google Cloud, an application can send requests to Gemini, a family of AI models. When too many requests arrive at once, a service may turn some away to protect its capacity.",
        question: "How should you respond when a service cannot keep up?",
        points: [
          [
            "HTTP 429",
            "HTTP is the protocol used here to exchange a request and a response. Status 429 signals a limit. It can reflect a usage limit or the available capacity.",
          ],
          [
            "Retry",
            "A retry is another attempt. It adds work. Check that the operation can safely be repeated and that the user’s time limit allows it.",
          ],
          [
            "Backoff",
            "Gradually increase the wait between attempts. A random variation called jitter makes it less likely that all clients will return at the same instant.",
          ],
        ],
        statement:
          "Immediately resending every rejected request always reduces waiting.",
        why: "New attempts can sustain the overload. Space them out, limit their number and protect the remaining response time.",
      },
    ),
  },
  "project/0": {
    review: "debutant/2",
    truth: true,
    ...tr(
      {
        lead: "Une baseline est une méthode simple qui sert de point de comparaison. Pour savoir si un modèle apporte quelque chose, on doit les comparer dans les conditions où ils seront utilisés.",
        question: "Qu’est-ce qu’une comparaison honnête ?",
        points: [
          [
            "Moment de décision",
            "Fixe le moment où la prédiction doit être faite. Les informations découvertes ensuite doivent rester hors des données que le modèle reçoit pour prédire.",
          ],
          [
            "Fuite de données",
            "Une fuite se produit quand une information normalement inaccessible influence l’apprentissage ou l’évaluation. Elle peut donner une impression de réussite trompeuse.",
          ],
          [
            "Découpage",
            "Sépare les données selon ce que tu veux prévoir. Si le service doit fonctionner pour de nouveaux clients, garde toutes les observations d’un même client du même côté de la séparation.",
          ],
        ],
        statement:
          "Deux lignes différentes peuvent révéler une partie de la même information.",
        why: "Les observations d’une même personne peuvent partager des caractéristiques stables. Un tirage ligne par ligne risque de masquer un problème de généralisation.",
      },
      {
        lead: "A baseline is a simple reference method. To see whether a model adds value, compare them under the conditions in which they will be used.",
        question: "What makes a comparison fair?",
        points: [
          [
            "Decision time",
            "Fix the moment when the prediction has to be made. Information discovered later must stay out of the inputs used to predict.",
          ],
          [
            "Data leakage",
            "Leakage occurs when information that should be unavailable influences training or evaluation. It can give a misleading impression of success.",
          ],
          [
            "Split",
            "Separate data according to what you want to predict. If the service must work for new customers, keep all observations for any one customer on the same side of the split.",
          ],
        ],
        statement:
          "Two different rows can reveal some of the same information.",
        why: "Observations about one person may share stable features. A row-by-row split can hide a generalization problem.",
      },
    ),
  },
  "project/1": {
    review: "debutant/6",
    truth: false,
    ...tr(
      {
        lead: "Le RAG (Retrieval-Augmented Generation) consiste à chercher des documents puis à transmettre des passages à un modèle qui rédige une réponse. Pour comprendre un échec, il faut distinguer ce que la recherche a trouvé de ce que le modèle a effectivement reçu.",
        question: "À quel moment une information peut-elle se perdre ?",
        points: [
          [
            "Candidats",
            "Ce sont les passages que le moteur a retrouvés. On les compare aux preuves attendues pour repérer les informations absentes dès la recherche.",
          ],
          [
            "Contexte",
            "C’est le texte réellement transmis au modèle. Une partie des passages peut disparaître quand le programme trie les résultats ou raccourcit le texte pour respecter une limite de longueur.",
          ],
          [
            "Réponse",
            "C’est le texte finalement produit. Même si la bonne preuve était présente, le modèle peut l’ignorer ou mal la lire. Vérifie ce qu’il en a fait.",
          ],
        ],
        statement: "Retrouver une preuve garantit que le modèle l’a lue.",
        why: "Entre la recherche et la génération, le programme choisit les passages à envoyer. Inspecte le contexte final pour confirmer que la preuve a bien été transmise.",
      },
      {
        lead: "A RAG system finds documents and sends passages to a model that writes an answer. To investigate a failure, separate what search found from what the model actually received.",
        question: "Where can information be lost?",
        points: [
          [
            "Candidates",
            "The passages returned by the search engine. Compare them with expected evidence to find information that was already missing at retrieval.",
          ],
          [
            "Context",
            "The actual text sent to the model. Some passages can disappear when the application ranks results or trims text to fit a length limit.",
          ],
          [
            "Answer",
            "The text finally produced. Even if the right evidence was present, the model can overlook or misread it. Check how it used the evidence.",
          ],
        ],
        statement: "Retrieving evidence guarantees the model saw it.",
        why: "Between retrieval and generation, the program selects which passages to send. Inspect the final context to confirm the evidence was passed along.",
      },
    ),
  },
  "project/2": {
    review: "expert/6",
    truth: true,
    ...tr(
      {
        lead: "Un canary est une nouvelle version proposée à une partie du public. Avant de l’étendre, il faut juger séparément la rapidité, la qualité des réponses et le respect des autorisations.",
        question: "Quand faut-il interrompre un déploiement ?",
        points: [
          [
            "Latence",
            "C’est le temps écoulé entre une demande et sa réponse. On examine aussi les demandes lentes, car une moyenne peut masquer les personnes qui attendent le plus.",
          ],
          [
            "Percentile",
            "On range les délais du plus court au plus long. Le p95 est un seuil qui permet de situer les délais les plus longs. Avec la convention du rang supérieur, au moins 95 % des durées sont inférieures ou égales à ce seuil.",
          ],
          [
            "Critère d’arrêt",
            "C’est une condition définie avant l’essai qui suffit à interrompre la progression. Elle peut concerner un incident de confidentialité indépendamment de la rapidité du service.",
          ],
        ],
        statement:
          "Une meilleure qualité moyenne peut coexister avec un motif d’arrêt immédiat.",
        why: "Une moyenne décrit un ensemble. Un accès non autorisé concerne une personne et ses données. Il doit être traité selon la règle de sécurité prévue.",
      },
      {
        lead: "A canary is a new version offered to part of the audience. Before rolling it out further, review response time, answer quality and access control separately.",
        question: "When should you stop a rollout?",
        points: [
          [
            "Latency",
            "The elapsed time from request to response. Examine slow requests as well, because an average can hide the people waiting the longest.",
          ],
          [
            "Percentile",
            "Sort response times from shortest to longest. The p95 is a threshold that helps locate the slow tail. Under the nearest-rank convention at least 95% of durations are at or below it.",
          ],
          [
            "Stop criterion",
            "A condition agreed before the trial that is sufficient to stop expansion. A privacy incident may require a stop regardless of response speed.",
          ],
        ],
        statement:
          "Better average quality can coexist with an immediate reason to halt.",
        why: "An average describes a population. Unauthorized access affects a person and their data. Apply the agreed security policy to that incident.",
      },
    ),
  },
};
