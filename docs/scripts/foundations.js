// Shared by course pages and search. Stable route IDs keep these examples independent of progress.
const Foundations = (() => {
  const cases = {
    "debutant/0": tr(
      {
        title: "Pourquoi « pas urgent » passe-t-il devant une panne ?",
        terms: [
          [
            "Entrée",
            "L’information que reçoit le système. Ici, il lit le message seul. Il ignore si la caisse du client fonctionne.",
          ],
          [
            "Prédiction",
            "La catégorie proposée avant vérification. Pour savoir si elle est juste, on la compare à la situation constatée par le support.",
          ],
        ],
        steps: [
          "Lis deux messages. « Pas urgent, merci » contient le mot recherché. « Impossible d’encaisser » décrit un blocage sans employer ce mot.",
          "Applique la règle à la lettre. Elle place le premier message en tête et laisse le second attendre. Elle se trompe donc deux fois, dans des sens opposés.",
          "Pour apprendre une autre stratégie, montre au modèle des messages déjà classés par le support. Il peut apprendre que « impossible » associé à un paiement signale souvent un blocage. Vérifie cette hypothèse sur des messages inédits.",
        ],
        prompt:
          "Le modèle propose 8 bonnes décisions sur 10 et la règle en donne 7. Lequel choisir si toute panne oubliée est critique ?",
        answer:
          "Regarde quelles erreurs chacun commet. Si le modèle oublie deux pannes et la règle aucune, le point de plus masque une dégradation critique. Compare les pannes manquées sur un lot plus large.",
      },
      {
        title: "Why does “not urgent” jump ahead of a broken checkout?",
        terms: [
          [
            "Input",
            "The information available to the system. Here it sees only the message. It cannot see whether the customer’s checkout works.",
          ],
          [
            "Prediction",
            "The category proposed before anyone verifies it. Compare it with the situation confirmed by support to find out whether it was right.",
          ],
        ],
        steps: [
          "Read two messages. “Not urgent, thanks” contains the keyword. “Unable to take payments” describes a blocker without using that word.",
          "Follow the rule literally. It moves the first message to the front and leaves the second waiting. That makes two mistakes in opposite directions.",
          "To learn another strategy, give a model messages already classified by support. It might learn that “unable” near a payment term often signals a blocker. Check that pattern on fresh messages.",
        ],
        prompt:
          "A model gets 8 out of 10 right and the rule gets 7. Which should you choose if missing an outage is critical?",
        answer:
          "Inspect the errors. If the model misses two outages and the rule misses none, that extra correct answer hides a critical regression. Compare missed outages on a larger sample.",
      },
    ),
    "debutant/1": tr(
      {
        title: "Que représente vraiment une ligne ?",
        terms: [
          [
            "Unité d’observation",
            "L’objet que décrit une ligne. Pour prévoir le retard d’un colis au départ, on veut une ligne par expédition. Un scan décrit seulement un événement du trajet.",
          ],
          [
            "Horizon de prédiction",
            "Le délai entre la décision et le résultat à prédire. Il détermine quand on pourra vérifier la réponse.",
          ],
        ],
        steps: [
          "À 8 h, le colis A part pour un trajet de 12 km. La livraison est promise avant 18 h. La distance et l’heure promise sont déjà connues.",
          "Deux scans à 10 h et à 14 h décrivent ce même colis. Les compter comme deux départs donnerait plus de poids aux colis souvent scannés.",
          "La livraison a lieu à 18 h 20. On peut enfin inscrire « en retard ». Si l’on rejoue la prévision de 8 h, on masque l’heure réelle et les scans futurs.",
        ],
        prompt:
          "Le colis B doit arriver demain et sa date de livraison est vide. Faut-il lui attribuer la valeur « à l’heure » ?",
        answer:
          "Indique que le résultat est encore inconnu. Une case vide peut signifier « encore en route » ou « donnée manquante ». Attends que l’échéance soit passée et vérifie la source avant de créer le label.",
      },
      {
        title: "What does one row actually represent?",
        terms: [
          [
            "Unit of observation",
            "The thing a row describes. To predict lateness at dispatch, use a row per shipment. A scan describes only one event on that journey.",
          ],
          [
            "Prediction horizon",
            "The time between making a prediction and the outcome of interest. It determines when you can verify the prediction.",
          ],
        ],
        steps: [
          "Parcel A leaves at 8 am for a 12 km trip with delivery promised before 6 pm. Both the distance and the deadline are known at dispatch.",
          "Scans at 10 am and 2 pm refer to that same parcel. Treating them as separate departures would give frequently scanned parcels extra weight.",
          "Delivery occurs at 6:20 pm. You can now label it late. When replaying the 8 am prediction, hide the actual delivery time and all subsequent scans.",
        ],
        prompt:
          "Parcel B is due tomorrow and has a blank delivery date. Should you mark it on time?",
        answer:
          "Leave the outcome unknown. A blank can mean “in transit” or “missing record”. Wait until the deadline has passed and check the source before assigning a label.",
      },
    ),
    "debutant/2": tr(
      {
        title: "Comment gagner des points sans apprendre ?",
        terms: [
          [
            "Généralisation",
            "Capacité à réussir sur de nouveaux cas du type rencontré après la mise en service. Elle dépend de ce qui sera réellement nouveau, par exemple un fournisseur ou une facture.",
          ],
          [
            "Split",
            "Répartition des exemples entre plusieurs lots. L’unité que l’on sépare doit correspondre à ce qui sera inédit en production.",
          ],
        ],
        steps: [
          "Sur un test de 20 images, 8 sont des copies exactes d’images d’entraînement. Supposons que le système reconnaisse les 8 par cœur.",
          "Sur les 12 factures inédites, il en lit correctement 6. Le score affiché mélange les deux groupes et donne (8 + 6) / 20 = 70 %.",
          "Pour une facture jamais vue, l’estimation pertinente ici est 6 / 12 = 50 %. Regroupe les copies avant le split et garde le test à part pendant les réglages.",
        ],
        prompt:
          "Le service doit fonctionner chez des fournisseurs inconnus. Séparer chaque facture suffit-il ?",
        answer:
          "Un même fournisseur peut réutiliser sa mise en page. Réserve des fournisseurs entiers pour mesurer ce cas et contrôle que leurs identifiants sont absents de l’entraînement.",
      },
      {
        title: "How can a score improve without learning?",
        terms: [
          [
            "Generalization",
            "The ability to handle fresh examples like those expected after release. What counts as fresh depends on whether you expect new invoices, suppliers or both.",
          ],
          [
            "Split",
            "An assignment of examples to different sets. The unit you hold out should match what will be new in production.",
          ],
        ],
        steps: [
          "Of 20 test images, 8 are exact copies of training images. Suppose the system recognizes all 8 from memory.",
          "It reads 6 of the 12 unseen invoices correctly. The reported score mixes both groups and gives (8 + 6) / 20 = 70%.",
          "For a previously unseen invoice, the relevant estimate here is 6 / 12 = 50%. Group copies before splitting and leave the test set untouched while tuning.",
        ],
        prompt:
          "The service must handle new suppliers. Is keeping each invoice in a single split enough?",
        answer:
          "One supplier may reuse the same layout. Hold out entire suppliers to measure this case and verify that none of their identifiers occur in training.",
      },
    ),
    "debutant/3": tr(
      {
        title: "Qui se cache derrière chaque pourcentage ?",
        terms: [
          [
            "Faux positif",
            "Une alerte sur un dossier ordinaire. Elle mobilise une personne qui aurait pu s’occuper d’une vraie urgence.",
          ],
          [
            "Faux négatif",
            "Une urgence que le système laisse passer. Pour la repérer, il faut aussi examiner les dossiers qui n’ont déclenché aucune alerte.",
          ],
        ],
        steps: [
          "Le support a confirmé 5 urgences sur 20 dossiers. Un réglage produit 10 alertes, dont 4 sur de vraies urgences. Il reste 6 fausses alertes et 1 urgence oubliée.",
          "Pars des alertes pour la precision, soit 4 / 10 = 40 %. Pars des urgences pour le recall, soit 4 / 5 = 80 %. Seul le groupe de départ a changé.",
          "Il y a 15 dossiers ordinaires, dont 9 correctement laissés de côté. L’accuracy vaut (4 + 9) / 20 = 65 %. Si une fausse alerte coûte 4 € et un oubli 15 €, les erreurs coûtent 39 €.",
        ],
        prompt:
          "Sans aucune alerte, l’accuracy monte à 75 %. Faut-il préférer ce réglage ?",
        answer:
          "Les 15 dossiers ordinaires sont bien classés, mais on perd les 5 urgences. Le recall tombe à zéro et le coût passe à 75 €. Sans alerte, on diviserait par zéro pour calculer la precision. Il faut donc préciser comment traiter ce cas.",
      },
      {
        title: "Who is counted in each percentage?",
        terms: [
          [
            "False positive",
            "An alert on a routine case. It takes up time that could have gone to a real emergency.",
          ],
          [
            "False negative",
            "An emergency that goes unnoticed. To find one, you must also review cases that triggered no alert.",
          ],
        ],
        steps: [
          "Support confirms 5 emergencies among 20 cases. A setting raises 10 alerts, 4 for actual emergencies. That leaves 6 false alarms and 1 missed emergency.",
          "Start with alerts for precision, giving 4 / 10 = 40%. Start with actual emergencies for recall, giving 4 / 5 = 80%. Only the group you started with has changed.",
          "Of 15 routine cases, 9 were correctly left alone. Accuracy is (4 + 9) / 20 = 65%. At €4 per false alarm and €15 per miss, the mistakes cost €39.",
        ],
        prompt:
          "With no alerts at all, accuracy rises to 75%. Should you switch?",
        answer:
          "All 15 routine cases are correct but all 5 emergencies are missed. Recall falls to zero and cost rises to €75. With no alerts, the denominator of precision is zero.",
      },
    ),
    "debutant/4": tr(
      {
        title: "Comment le modèle passe-t-il d’un token au suivant ?",
        terms: [
          [
            "Tokenizer",
            "Le composant qui découpe le texte en unités et associe un numéro à chacune. Le même mot peut occuper plusieurs places selon le vocabulaire du modèle.",
          ],
          [
            "Contexte",
            "La suite de tokens dont le modèle dispose pour sa prochaine prédiction. Elle peut inclure des consignes, des documents, une question et le début de la réponse.",
          ],
        ],
        steps: [
          "Imaginons un modèle avec trois suites possibles après « La gare est ». Il attribue 60 % à « ouverte », 30 % à « fermée » et 10 % à « loin ». Ces valeurs servent à illustrer le calcul.",
          "En prenant toujours le choix le plus probable, on ajoute « ouverte ». Le modèle reçoit alors « La gare est ouverte » et recalcule les possibilités pour la suite.",
          "Ce calcul favorise une suite plausible. Pour connaître les horaires du jour, il faut une source actuelle et vérifier quelle gare et quelle date elle concerne.",
        ],
        prompt:
          "La fenêtre partagée offre 1 024 places. Les consignes en prennent 128 et les documents 720. Peut-on encore en réserver 256 pour répondre ?",
        answer:
          "Il reste 1 024 − 128 − 720 = 176 places. Libère au moins 80 tokens en gardant la question et les passages qui apportent les faits utiles.",
      },
      {
        title: "How does the model get from one token to the next?",
        terms: [
          [
            "Tokenizer",
            "The component that splits text into units and assigns each an ID. The same word can take up several positions depending on the model’s vocabulary.",
          ],
          [
            "Context",
            "The sequence of tokens available for the next prediction. It may include instructions, documents, a question and the start of the answer.",
          ],
        ],
        steps: [
          "Imagine a model with three possible continuations after “The station is”. It gives “open” 60%, “closed” 30% and “far” 10%. These illustrative values make the choice easy to follow.",
          "Always choosing the most likely token appends “open”. The model now sees “The station is open” and calculates a fresh distribution for the next token.",
          "This process favors a plausible continuation. To report today’s opening hours, find a current source and check which station and date it covers.",
        ],
        prompt:
          "A shared window has 1,024 positions. Instructions use 128 and documents use 720. Can you reserve 256 for the answer?",
        answer:
          "You have 1,024 − 128 − 720 = 176 positions left. Free at least 80 tokens while keeping the question and the passages that support the answer.",
      },
    ),
    "debutant/5": tr(
      {
        title: "Comment passer d’un reçu à une donnée fiable ?",
        terms: [
          [
            "Prompt",
            "La consigne et les informations fournies au modèle. Une tâche d’extraction précise la source, les champs à produire et la conduite à tenir si une valeur manque.",
          ],
          [
            "Schéma JSON",
            "Un ensemble de contraintes sur la structure d’une donnée. On peut exiger un entier pour le montant et limiter les devises à une liste connue.",
          ],
        ],
        steps: [
          "Un reçu porte « Total TTC 42,00 EUR » et « TVA 7,00 EUR ». Demande le total toutes taxes comprises en centimes. Si la ligne est illisible, demande un signalement pour relecture.",
          'Le système reçoit {"amount_cents": 4200, "currency": "EUR"}. Les accolades délimitent un objet. Chaque nom entre guillemets identifie une valeur. 4200 est un nombre, "EUR" une chaîne de caractères.',
          "Vérifie les champs et les types, puis retrouve la ligne du total. Un montant de 700 aurait aussi le bon type, mais il correspondrait à la taxe. Pour l’euro, 42 × 100 donne bien 4 200 centimes.",
        ],
        prompt:
          "Le reçu ne mentionne aucune devise. Pourquoi éviter de compléter automatiquement par EUR ?",
        answer:
          "Le modèle peut produire un enregistrement plausible qui déclenche un paiement erroné. Prévois un état « à vérifier » accepté par le contrat de sortie et bloque l’automatisation jusqu’à confirmation.",
      },
      {
        title: "How do you turn a receipt into reliable data?",
        terms: [
          [
            "Prompt",
            "The instructions and information you give a model. An extraction task should name the source, the required fields and what to do when a value is missing.",
          ],
          [
            "JSON Schema",
            "A set of constraints on the structure of data. It can require an integer amount and restrict currency codes to a known list.",
          ],
        ],
        steps: [
          "A receipt says “Total including tax 42.00 EUR” and “Tax 7.00 EUR”. Ask for the tax-inclusive total in cents. If that line is unreadable, ask for a review flag.",
          'The system receives {"amount_cents": 4200, "currency": "EUR"}. Braces enclose an object. Each quoted key identifies a value. 4200 is a number and "EUR" is a string.',
          "Check the fields and types, then locate the total line. A value of 700 would have the right type but would represent the tax. For euros, 42 × 100 gives 4,200 cents.",
        ],
        prompt:
          "No currency appears on the receipt. Why avoid filling in EUR automatically?",
        answer:
          "A plausible record could trigger an incorrect payment. Define a review state in the output contract and block automatic processing until someone confirms the currency.",
      },
    ),
    "debutant/6": tr(
      {
        title: "Une citation suffit-elle pour répondre ?",
        terms: [
          [
            "Retrieval",
            "Étape qui sélectionne, dans les documents autorisés, les passages susceptibles de répondre à une question. Un passage peut être proche du sujet et ne rien prouver.",
          ],
          [
            "Génération",
            "Étape qui formule la réponse à partir du contexte reçu. Dans un RAG, on peut changer les documents fournis à chaque demande sans réentraîner le modèle.",
          ],
        ],
        steps: [
          "Décompose « Puis-je retourner le colis gratuitement demain ? » en deux faits à vérifier, le délai et le prix.",
          "La politique autorise les retours pendant 30 jours après réception. Le colis a été reçu hier. Le retour de demain entre dans ce délai. Le texte ne donne aucun tarif.",
          "Réponds sur le délai en citant la politique et explique que la gratuité reste à confirmer. Demande le tarif applicable au lieu de déduire un prix du silence du texte.",
        ],
        prompt:
          "Une page indique « retours gratuits » pour les achats en boutique. La commande vient du site. La preuve tient-elle ?",
        answer:
          "La page concerne un autre canal de vente. Il faut une règle applicable aux commandes en ligne, valide à la date de l’achat et accessible à cette personne.",
      },
      {
        title: "Is a citation enough to answer a question?",
        terms: [
          [
            "Retrieval",
            "The step that selects passages from authorized documents that might answer a question. A passage can be on topic without supporting the claim.",
          ],
          [
            "Generation",
            "The step that turns the supplied context into an answer. In RAG, the documents can change with each request without retraining the model.",
          ],
        ],
        steps: [
          "Break “Can I return this parcel for free tomorrow?” into two facts to check, the time limit and the price.",
          "The policy allows returns for 30 days after delivery. The parcel arrived yesterday. Tomorrow falls within the window. The policy says nothing about fees.",
          "Answer the timing question with a citation and explain that the fee is still unknown. Look up the applicable price instead of inferring it from silence.",
        ],
        prompt:
          "A page offers free returns for in-store purchases. This order came from the website. Does the evidence apply?",
        answer:
          "It covers a different sales channel. Find a policy that covers online orders, was valid on the purchase date and is available to this reader.",
      },
    ),
    "debutant/7": tr(
      {
        title: "Comment Python choisit-il la ligne à exécuter ?",
        terms: [
          [
            "Variable",
            "Un nom associé à une valeur. Après status = 503, le nom status désigne l’entier 503. Le signe = réalise cette affectation.",
          ],
          [
            "Booléen",
            "Un booléen ne prend que deux valeurs possibles en Python, True et False. Une comparaison comme status < 600 produit ce type de résultat, que if utilise pour choisir une branche.",
          ],
        ],
        steps: [
          "Lis 500 <= status < 600 de gauche à droite. Avec 503, la première comparaison vérifie que le code atteint 500. La seconde vérifie qu’il reste sous 600.",
          "Les deux comparaisons donnent True. Python exécute le bloc indenté sous if et affiche 5xx. Le bloc sous else est ignoré.",
          "Avec 429, le premier test échoue. Le programme passe à else et affiche other. Cette étiquette regroupe tout ce qui sort des 5xx, y compris les refus liés au débit.",
        ],
        prompt:
          'Une API renvoie "503" entre guillemets. Peut-on appliquer la même comparaison telle quelle ?',
        answer:
          "En Python 3, comparer ici un entier à une chaîne avec <= lève une TypeError. Vérifie que le champ est bien un code numérique, convertis-le en entier et traite séparément une valeur absente ou invalide.",
      },
      {
        title: "How does Python choose which line to run?",
        terms: [
          [
            "Variable",
            "A name bound to a value. After status = 503, the name status refers to the integer 503. The = sign makes that assignment.",
          ],
          [
            "Boolean",
            "A value that is either True or False. A comparison such as status < 600 produces this kind of result, which if can use to choose a branch.",
          ],
        ],
        steps: [
          "Read 500 <= status < 600 from left to right. With 503 the first comparison checks that the code reaches 500. The second checks that it stays below 600.",
          "Both tests pass. Python runs the indented block under if and prints 5xx. It skips the block under else.",
          "With 429 the first comparison fails. Python takes the else branch and prints other. This bucket includes anything outside 5xx, including rate-limit responses.",
        ],
        prompt:
          'An API returns "503" in quotes. Can you use the comparison unchanged?',
        answer:
          "In Python 3, comparing an integer to a string with <= here raises TypeError. Check that the field represents a numeric code, convert it to an integer and handle missing or invalid values separately.",
      },
    ),
    "debutant/8": tr(
      {
        title: "Comment chaque thread trouve-t-il son pixel ?",
        terms: [
          [
            "Parallélisme",
            "On répartit un travail entre plusieurs unités qui peuvent avancer en même temps. Éclaircir chaque pixel indépendamment s’y prête car aucun pixel n’a besoin du résultat de son voisin.",
          ],
          [
            "Indice",
            "La position d’un élément dans une liste. Avec une numérotation qui commence à zéro, les dix pixels d’une ligne portent les indices 0 à 9.",
          ],
        ],
        steps: [
          "Pour comprendre la répartition, prends dix pixels et des blocs de quatre threads. Deux blocs couvrent huit pixels. Il faut donc trois blocs, soit douze threads lancés.",
          "Chaque thread calcule son indice global en multipliant le numéro du bloc par sa taille puis en ajoutant sa position locale. Dans le bloc 2, le thread 1 obtient 2 × 4 + 1 = 9.",
          "Les deux derniers obtiennent 10 et 11. Le test i < 10 leur fait sauter l’écriture. Sans lui, ils tenteraient d’écrire au-delà du tableau.",
        ],
        prompt:
          "L’image contient maintenant 12 pixels. Faut-il lancer un quatrième bloc ?",
        answer:
          "Trois blocs de quatre suffisent exactement. Le dernier indice vaut 11. Garde le test de borne pour que le même kernel accepte aussi des tailles qui ne sont pas des multiples de quatre.",
      },
      {
        title: "How does each thread find its pixel?",
        terms: [
          [
            "Parallelism",
            "Work is split across units that can make progress at the same time. Brightening each pixel independently works well because no pixel needs its neighbor’s result.",
          ],
          [
            "Index",
            "The position of an element in a sequence. With zero-based numbering, ten pixels in a row have indices 0 through 9.",
          ],
        ],
        steps: [
          "To see the mapping, take ten pixels and blocks of four threads. Two blocks cover eight pixels. You need three blocks, launching twelve threads.",
          "Each thread multiplies its block number by the block size and adds its position within the block. In block 2, thread 1 gets 2 × 4 + 1 = 9.",
          "The last two get 10 and 11. The check i < 10 makes them skip the write. Without it they would attempt to write beyond the array.",
        ],
        prompt: "The image now has 12 pixels. Do you need a fourth block?",
        answer:
          "Three blocks of four fit exactly. The last index is 11. Keep the bounds check so the same kernel also works for sizes that are not multiples of four.",
      },
    ),
    "module/0": tr(
      {
        title: "Comment passer d’une question à une preuve dans un RAG ?",
        terms: [
          [
            "Retrieval-Augmented Generation",
            "Le RAG fournit au modèle des passages recherchés pour la question en cours. On peut inspecter les passages envoyés pour distinguer une erreur de recherche d’une erreur de lecture.",
          ],
          [
            "Similarité cosinus",
            "Pour deux vecteurs non nuls, divise la somme des produits coordonnée par coordonnée par le produit de leurs longueurs. Plus le résultat approche 1, plus les directions sont proches.",
          ],
        ],
        steps: [
          "Pour « préavis A-17 », imaginons un vecteur de recherche (1, 0). L’ancien contrat donne (3, 4), de longueur 5. Son score vaut (1 × 3 + 0 × 4) / (1 × 5) = 0,6.",
          "La version signée donne (4, 3), de longueur 5 aussi. Son score vaut 4 / 5 = 0,8. Ces deux dimensions fictives servent à dérouler le calcul. Une recherche par mots peut aussi retrouver la référence exacte.",
          "Restreins la recherche aux documents accessibles puis vérifie la version et la clause. Même un score de 1 ne certifierait ni la date d’effet ni les 60 jours de préavis. Cite le passage qui donne le chiffre.",
        ],
        prompt:
          "La bonne clause arrive en sixième position. Le reranker ne reçoit que cinq passages. Que changer en premier ?",
        answer:
          "Inspecte les filtres et élargis le lot de candidats autorisés avant le reranking. Vérifie que la clause y entre, puis mesure son rang final et le surcoût. Le reranker ne peut classer que les candidats reçus.",
      },
      {
        title: "How does RAG turn a question into evidence?",
        terms: [
          [
            "Retrieval-Augmented Generation",
            "RAG supplies the model with passages retrieved for the current question. Inspecting the actual passages sent to the model helps separate retrieval failures from reading errors.",
          ],
          [
            "Cosine similarity",
            "For two nonzero vectors, sum the products of matching coordinates and divide by the product of their lengths. A score closer to 1 means the directions are more alike.",
          ],
        ],
        steps: [
          "For “A-17 notice period”, imagine a query vector of (1, 0). The old contract gives (3, 4), with length 5. Its score is (1 × 3 + 0 × 4) / (1 × 5) = 0.6.",
          "The signed version gives (4, 3), also of length 5. Its score is 4 / 5 = 0.8. These two made-up dimensions illustrate the arithmetic. Keyword search can also retrieve the exact identifier.",
          "Limit retrieval to accessible documents and check the version and clause. Even a score of 1 would establish neither the effective date nor the 60-day period. Cite the passage that specifies the number.",
        ],
        prompt:
          "The right clause ranks sixth. The reranker receives only five passages. What should you change first?",
        answer:
          "Inspect the filters and widen the authorized candidate pool before reranking. Check that the clause reaches it, then measure final rank and added cost. The reranker can only order candidates it receives.",
      },
    ),
    "module/1": tr(
      {
        title: "Une réponse peut-elle être fidèle et pourtant incomplète ?",
        terms: [
          [
            "Évaluation",
            "Une procédure reproductible pour juger des sorties selon des critères explicites. Elle fixe les questions, les sources admises, les réponses attendues et la manière de compter les erreurs.",
          ],
          [
            "Affirmation élémentaire",
            "Une proposition que l’on peut vérifier séparément. « Le contrat dure un an et coûte 900 € » contient deux faits qui peuvent avoir des preuves différentes.",
          ],
        ],
        steps: [
          "Le contrat mentionne une durée de 12 mois, un coût de 900 € et un préavis de 60 jours. La question demande les trois. La réponse ne donne que la durée et le prix, tous deux exacts.",
          "Pour mesurer la fidélité aux sources, pars des affirmations produites. Deux sur deux sont justifiées, soit 100 %. Pour la couverture, pars des faits attendus. Deux sur trois sont présents, soit environ 67 %.",
          "Ajoute « préavis de 30 jours » sans preuve. La fidélité tombe à 2 / 3 et la couverture des faits corrects reste à 2 / 3. Conserve les deux mesures pour repérer les réponses courtes mais insuffisantes.",
        ],
        prompt:
          "Le texte cité est périmé. Un juge qui ne voit que ce texte peut-il garantir la validité actuelle de la réponse ?",
        answer:
          "Il peut évaluer la cohérence avec ce texte. Il lui manque l’historique des versions pour juger la validité actuelle. Vérifie la date d’effet contre une source de référence et conserve un cas de test sur les versions concurrentes.",
      },
      {
        title: "Can a faithful answer still be incomplete?",
        terms: [
          [
            "Evaluation",
            "A repeatable procedure for judging outputs against explicit criteria. It fixes the questions, admissible sources, expected answers and rules for counting errors.",
          ],
          [
            "Atomic claim",
            "A statement you can check independently. “The contract lasts a year and costs €900” contains two facts that may need different evidence.",
          ],
        ],
        steps: [
          "A contract specifies a 12-month term, a €900 fee and 60 days’ notice. The question asks for all three. The answer gives just the term and fee, both correct.",
          "For faithfulness to the source, start with the claims made. Two of two are supported, giving 100%. For coverage, start with the required facts. Two of three appear, or about 67%.",
          "Add “30 days’ notice” without support. Faithfulness drops to 2 / 3 and coverage of correct facts remains 2 / 3. Keep both measures to detect short but inadequate answers.",
        ],
        prompt:
          "The cited text is obsolete. Can a judge with only that text guarantee that the answer is valid today?",
        answer:
          "It can assess consistency with that text. It lacks the version history needed to judge current validity. Verify the effective date against an authoritative record and keep a test case with competing versions.",
      },
    ),
    "module/2": tr(
      {
        title: "Qui décide et qui exécute dans un agent IA ?",
        terms: [
          [
            "Agent",
            "Un système dans lequel un modèle choisit une prochaine action en fonction d’un objectif et des observations précédentes. Un programme encadre ses choix et impose des conditions d’arrêt.",
          ],
          [
            "Outil",
            "Une fonction exposée au modèle avec un nom, des paramètres et une description. Le modèle propose un appel structuré. Le service qui reçoit cet appel garde la responsabilité de l’autoriser et de l’exécuter.",
          ],
        ],
        steps: [
          "Un client demande le remboursement de la commande 42. Le modèle propose de consulter la commande. Le service vérifie l’accès et retourne un solde remboursable de 35 €.",
          "L’agent propose alors de rembourser 35 €. Le programme vérifie la devise, le plafond et l’approbation requise. Il associe une clé unique à cette opération métier avant l’envoi.",
          "La connexion coupe après l’envoi. Le résultat est inconnu. Interroge le prestataire avec la référence de l’opération et ne confirme le remboursement qu’après avoir obtenu un statut définitif.",
        ],
        prompt:
          "Un checkpoint permet de reprendre le dialogue. Garantit-il que le client ne sera remboursé qu’une fois ?",
        answer:
          "Le checkpoint mémorise l’état local. Le prestataire a pu enregistrer le paiement avant la coupure. Rapproche les deux états et, si un nouvel envoi est nécessaire, respecte le contrat d’idempotence du prestataire.",
      },
      {
        title: "Who decides and who acts in an AI agent?",
        terms: [
          [
            "Agent",
            "A system in which a model selects the next action based on a goal and earlier observations. A surrounding program limits the choices and enforces stopping conditions.",
          ],
          [
            "Tool",
            "A function exposed to the model with a name, parameters and a description. The model proposes a structured call. The receiving service remains responsible for authorization and execution.",
          ],
        ],
        steps: [
          "A customer wants a refund for order 42. The model proposes looking it up. The service checks access and returns a refundable balance of €35.",
          "The agent proposes refunding €35. The program checks currency, limits and required approval. It assigns a unique key to this business operation before submitting it.",
          "The connection drops after submission. The outcome is unknown. Query the provider using the operation reference and confirm the refund only after obtaining a definitive status.",
        ],
        prompt:
          "A checkpoint lets you resume the conversation. Does that ensure the customer is refunded only once?",
        answer:
          "The checkpoint records local state. The provider may have recorded the payment before the disconnect. Reconcile the two states and follow the provider’s idempotency contract if resubmission is necessary.",
      },
    ),
    "module/3": tr(
      {
        title: "Que signifie « apprendre » pour un modèle ?",
        terms: [
          [
            "Paramètre",
            "Une valeur interne que l’entraînement ajuste à partir d’exemples. Dans la formule durée prévue = poids × distance, le poids représente ici des minutes par kilomètre.",
          ],
          [
            "Fonction de perte",
            "Une règle qui traduit l’écart entre prédiction et observation en un nombre à minimiser. Le carré de l’écart pénalise davantage les grandes erreurs.",
          ],
        ],
        steps: [
          "Deux trajets de 2 et 4 km ont duré 6 et 10 minutes. Avec un poids de 2 min/km, le modèle prévoit 4 et 8 minutes. La perte quadratique moyenne vaut (4 + 4) / 2 = 4 min².",
          "Essaie 2,5 min/km. Les prévisions deviennent 5 et 10 minutes. La perte tombe à (1 + 0) / 2 = 0,5 min². L’entraînement cherche de meilleurs paramètres en répétant ce type de comparaison.",
          "Ce second poids convient mieux à ces deux trajets. Pour savoir si la relation reste utile, compare les erreurs sur des trajets inédits et à une règle simple, comme toujours annoncer la durée moyenne des trajets du lot d’entraînement.",
        ],
        prompt:
          "Deux trajets de même distance durent 8 et 25 minutes. Un meilleur poids peut-il reproduire les deux durées exactement ?",
        answer:
          "La même distance donne toujours la même sortie avec cette formule. Étudie une information connue au départ, comme l’heure de pointe, et vérifie son apport sur un autre lot.",
      },
      {
        title: "What does it mean for a model to learn?",
        terms: [
          [
            "Parameter",
            "An internal value that training adjusts from examples. In predicted time = weight × distance, the weight represents minutes per kilometer.",
          ],
          [
            "Loss function",
            "A rule that turns the difference between prediction and observation into a number to minimize. Squaring the difference penalizes larger errors more heavily.",
          ],
        ],
        steps: [
          "Two trips of 2 and 4 km took 6 and 10 minutes. With a weight of 2 min/km, the model predicts 4 and 8 minutes. Mean squared error is (4 + 4) / 2 = 4 min².",
          "Try 2.5 min/km. Predictions become 5 and 10 minutes. Loss falls to (1 + 0) / 2 = 0.5 min². Training searches for better parameters by repeatedly evaluating this kind of change.",
          "The second weight fits these trips better. To see whether the relationship holds, evaluate on unseen trips and compare with a simple rule such as always predicting the training set’s mean duration.",
        ],
        prompt:
          "Trips of equal length take 8 and 25 minutes. Could a better weight reproduce both times exactly?",
        answer:
          "The same distance always produces the same output under this formula. Investigate an input known at dispatch, such as rush hour, and test its contribution on a separate set.",
      },
    ),
    "module/4": tr(
      {
        title: "Comment une erreur modifie-t-elle un réseau ?",
        terms: [
          [
            "Couche",
            "Un réseau de neurones enchaîne des couches. Dans une couche dense, chaque neurone additionne des entrées pondérées et souvent une constante appelée biais. Une activation comme ReLU garde les valeurs positives et remplace les négatives par zéro. Cette non-linéarité permet d’apprendre des relations plus complexes.",
          ],
          [
            "Gradient",
            "L’ensemble des dérivées de la perte par rapport aux paramètres. Chaque dérivée mesure la sensibilité locale de la perte quand on fait varier un paramètre.",
          ],
        ],
        steps: [
          "Isole un seul poids w dans un réseau. Avec une entrée de 2, la sortie vaut 2w. La cible vaut 6. Pour w = 1, le modèle produit 2 et la perte (2w − 6)² vaut 16.",
          "La pente de cette perte par rapport à w est 2 × (2w − 6) × 2. Le dernier facteur vient de la dérivée de 2w. À w = 1, on obtient −16. La rétropropagation applique cette règle en remontant les couches.",
          "La descente de gradient soustrait la pente multipliée par un pas. Avec un pas de 0,1, w devient 1 − 0,1 × (−16) = 2,6. La sortie atteint 5,2 et la perte baisse à 0,64.",
        ],
        prompt: "Que se passe-t-il si le pas vaut 1 dès le premier calcul ?",
        answer:
          "Le poids saute de 1 à 17. La sortie vaut 34 et la perte grimpe à 784. La pente indique une direction locale. Un pas excessif peut traverser le minimum et finir plus loin.",
      },
      {
        title: "How does an error change a network?",
        terms: [
          [
            "Layer",
            "A neural network connects layers. In a dense layer each neuron adds weighted inputs and often a constant called a bias. An activation such as ReLU keeps positive values and replaces negative ones with zero. This nonlinearity lets a network learn more complex relationships.",
          ],
          [
            "Gradient",
            "The collection of derivatives of the loss with respect to the parameters. Each derivative measures how sensitive the loss is to a small change in one parameter.",
          ],
        ],
        steps: [
          "Isolate one weight w in a network. With input 2, the output is 2w. The target is 6. At w = 1, the model predicts 2 and the loss (2w − 6)² is 16.",
          "The slope of this loss with respect to w is 2 × (2w − 6) × 2. The last factor comes from differentiating 2w. At w = 1 this gives −16. Backpropagation uses this chain rule through earlier layers.",
          "Gradient descent subtracts the slope times a step size. With a step size of 0.1, w becomes 1 − 0.1 × (−16) = 2.6. The output reaches 5.2 and loss drops to 0.64.",
        ],
        prompt:
          "What happens if you use a step size of 1 for the very first update?",
        answer:
          "The weight jumps from 1 to 17. The output becomes 34 and the loss climbs to 784. The slope gives local direction. A large step can overshoot the minimum and end farther away.",
      },
    ),
    "module/5": tr(
      {
        title: "Que change vraiment un fine-tuning ?",
        terms: [
          [
            "Fine-tuning",
            "Une nouvelle phase d’entraînement qui part d’un modèle déjà appris. Avec des exemples supervisés, on augmente la probabilité des réponses attendues en ajustant tout ou partie des paramètres.",
          ],
          [
            "Adaptateur LoRA",
            "Deux petites matrices apprises dont le produit modifie une transformation du modèle pendant que ses poids d’origine restent gelés. Leur dimension commune, le rang choisi, borne le rang de cette correction.",
          ],
        ],
        steps: [
          "Une équipe veut des comptes rendus au format maison. Elle prépare des paires associant chaque note brute à un compte rendu validé. Elle réserve des dossiers distincts pour le test.",
          "Pour une transformation à 8 entrées et 8 sorties, la matrice de base contient 8 × 8 = 64 poids. Avec un rang de 2, l’adaptateur projette 8 valeurs vers 2 puis les ramène vers 8. Il apprend 8 × 2 + 2 × 8 = 32 poids, hors biais.",
          "Les 64 poids gelés restent nécessaires. Compare sur le test le respect du format, la préservation des faits et les capacités générales. Le nombre de poids entraînables ne donne pas à lui seul la mémoire totale.",
        ],
        prompt:
          "La grille tarifaire change chaque matin. Faut-il entraîner un nouvel adaptateur chaque soir ?",
        answer:
          "Interroge le catalogue à jour en contrôlant la date et les droits. Le format est un comportement stable que l’on peut entraîner. Le prix est un fait variable à vérifier au moment de la demande.",
      },
      {
        title: "What actually changes during fine-tuning?",
        terms: [
          [
            "Fine-tuning",
            "A further training phase that starts from a pretrained model. Supervised examples teach it to assign higher probability to target answers by adjusting some or all parameters.",
          ],
          [
            "LoRA adapter",
            "Two small learned matrices whose product updates a transformation while the original weights stay frozen. Their shared dimension, the chosen rank, bounds the rank of the update.",
          ],
        ],
        steps: [
          "A team wants reports in its house style. It pairs raw notes with approved summaries and reserves separate cases for testing.",
          "For a transformation with 8 inputs and 8 outputs, the base matrix has 8 × 8 = 64 weights. At rank 2, the adapter maps 8 values down to 2 and back to 8. It learns 8 × 2 + 2 × 8 = 32 weights, excluding biases.",
          "The 64 frozen weights are still needed. Evaluate format compliance, factual preservation and general abilities on held-out examples. Trainable parameter count alone cannot tell you total memory use.",
        ],
        prompt:
          "The price list changes every morning. Should the team train a fresh adapter every night?",
        answer:
          "Query the current catalog with date and access checks. Format is a stable behavior you can train. Price is a changing fact to verify at request time.",
      },
    ),
    "module/6": tr(
      {
        title: "Pourquoi le premier token peut-il se faire attendre ?",
        terms: [
          [
            "Inférence",
            "Utilisation des poids appris pour calculer une sortie. Pour un modèle de langage autorégressif, chaque nouveau token dépend du contexte et des tokens déjà choisis.",
          ],
          [
            "Streaming",
            "Envoi progressif de la réponse au client. Distingue le temps avant le premier token visible, ou TTFT, et le temps moyen par token suivant, ou TPOT.",
          ],
        ],
        steps: [
          "La requête part à 0 ms. Elle attend 120 ms dans la file. Le traitement du prompt et la production du premier token prennent ensuite 180 ms. En négligeant le réseau, le premier token arrive à 300 ms.",
          "La réponse contient 11 tokens et le dernier arrive à 800 ms. Entre le premier et le dernier, il y a 10 intervalles. Le TPOT moyen vaut (800 − 300) / 10 = 50 ms.",
          "Réduire la file de 100 ms avance le début et la fin de 100 ms si le reste ne change pas. Pour accélérer la lecture après le premier token, examine plutôt les intervalles pendant le décodage.",
        ],
        prompt:
          "Une réponse ne contient qu’un token. Que publier comme TPOT pour cette requête ?",
        answer:
          "Il n’existe aucun intervalle entre tokens. Indique que la mesure ne s’applique pas et conserve le TTFT. Ajouter un zéro ferait baisser artificiellement la moyenne des TPOT par requête.",
      },
      {
        title: "Why can the first token take so long?",
        terms: [
          [
            "Inference",
            "Using learned weights to compute an output. In an autoregressive language model, each new token depends on the context and the tokens already chosen.",
          ],
          [
            "Streaming",
            "Sending the response to the client as it is generated. Separate time to first visible token, or TTFT, from average time per subsequent token, or TPOT.",
          ],
        ],
        steps: [
          "A request starts at 0 ms. It queues for 120 ms. Processing the prompt and producing the first token then take 180 ms. Ignoring network time, the first token arrives at 300 ms.",
          "The reply has 11 tokens and the last arrives at 800 ms. There are 10 gaps between first and last. Average TPOT is (800 − 300) / 10 = 50 ms.",
          "Cutting queue time by 100 ms moves both start and finish forward by 100 ms if all else stays equal. To improve reading pace after the first token, examine the gaps during decoding.",
        ],
        prompt:
          "A response contains only one token. What TPOT should you report for this request?",
        answer:
          "There is no gap between tokens. Mark the metric as inapplicable and keep TTFT. Adding a zero would artificially lower mean per-request TPOT.",
      },
    ),
    "module/7": tr(
      {
        title: "Qui a le droit de faire quoi, sur quelle donnée ?",
        terms: [
          [
            "Authentification",
            "Vérification de l’identité de l’appelant. Un service peut prouver sa propre identité technique tout en agissant pour le compte d’une personne aux droits plus limités.",
          ],
          [
            "Autorisation",
            "Décision qui associe une identité vérifiée, une action, une ressource et un contexte. Elle est prise par un composant de confiance à partir des droits en vigueur.",
          ],
        ],
        steps: [
          "Une gestionnaire peut lire les pièces de son équipe. Elle demande un résumé du dossier 42. Le service identifie la personne et retrouve le propriétaire du dossier dans son registre.",
          "Le dossier appartient à son équipe. Le service autorise la lecture des pièces permises. Une instruction trouvée dans une pièce demande aussi d’envoyer le résumé à un tiers. Le texte lu ne peut accorder cette permission.",
          "L’envoi est une autre action. Contrôle séparément le destinataire et la permission d’export, puis bloque l’envoi si la décision manque. Journalise la décision et sa référence sans recopier la pièce.",
        ],
        prompt:
          "La gestionnaire change d’équipe. Peut-on servir le résumé déjà en cache parce que son identité est inchangée ?",
        answer:
          "Revérifie les droits sur les sources à la lecture. Le résumé contient lui aussi des données protégées. Refuse de le servir si les droits ont changé et invalide les entrées concernées.",
      },
      {
        title: "Who may do what with which data?",
        terms: [
          [
            "Authentication",
            "Verifying the caller’s identity. A service can prove its technical identity while acting on behalf of someone with more limited access.",
          ],
          [
            "Authorization",
            "A decision about a verified identity, an action, a resource and its context. A trusted component makes the decision using current permissions.",
          ],
        ],
        steps: [
          "A caseworker can read files owned by her team. She requests a summary of case 42. The service identifies the caller and retrieves the case owner from its own records.",
          "Her team owns the case. The service permits reading the allowed files. Text inside a file also requests that the summary be sent to a third party. Document text cannot grant that permission.",
          "Sending is a separate action. Check the recipient and export permission independently, then block the send if no decision is available. Log the decision and its reference without copying the file.",
        ],
        prompt:
          "The caseworker transfers to another team. Can the cache return the old summary because her identity has not changed?",
        answer:
          "Recheck access to the sources on read. The summary itself contains protected data. Withhold it if access has changed and invalidate the affected entries.",
      },
    ),
    "module/8": tr(
      {
        title: "Comment expliquer une baisse de qualité sans panne HTTP ?",
        terms: [
          [
            "Observabilité",
            "Capacité à comprendre le comportement interne d’un système à partir des signaux qu’il émet. Une métrique décrit une population, une trace relie les opérations d’une requête et un log rapporte un événement.",
          ],
          [
            "Succès métier",
            "Résultat observable du point de vue de l’utilisateur. Pour un support documentaire, on peut exiger une réponse exacte, justifiée par une source autorisée et reçue dans le délai.",
          ],
        ],
        steps: [
          "Sur 100 questions vérifiées, 99 appels aboutissent en HTTP 200. Parmi eux, seuls 80 respectent les trois critères. La disponibilité HTTP observée atteint 99 % et le succès métier 80 %.",
          "Relie les évaluations aux traces avec un identifiant. Compare, pour les 19 réponses reçues mais insuffisantes, les versions de l’index et du prompt, les résultats de recherche et les temps de chaque étape.",
          "Si le lot entier coûte 12 €, un succès revient à 12 / 80 = 0,15 €. Inclure aussi les dépenses des échecs empêche de sous-estimer le coût du service rendu.",
        ],
        prompt:
          "La qualité baisse le jour où l’index change. Comment vérifier que l’index est en cause ?",
        answer:
          "Rejoue les mêmes questions sur les deux versions en gardant les autres composants fixes. Compare les preuves retrouvées puis les réponses, par catégorie. La coïncidence des dates fournit une piste à tester.",
      },
      {
        title: "How can quality drop when HTTP looks healthy?",
        terms: [
          [
            "Observability",
            "The ability to understand a system’s internal behavior from the signals it emits. A metric describes a population, a trace links operations for one request and a log records an event.",
          ],
          [
            "Business success",
            "An observable outcome from the user’s perspective. A document support team might require an accurate answer, backed by an authorized source and delivered on time.",
          ],
        ],
        steps: [
          "Of 100 reviewed questions, 99 calls return HTTP 200. Only 80 of those meet all three criteria. Observed HTTP success is 99% and business success is 80%.",
          "Link evaluations to traces with an identifier. For the 19 inadequate responses, compare index and prompt versions, search results and time spent in each step.",
          "If the whole batch costs €12, one success costs 12 / 80 = €0.15. Including the cost of failed attempts avoids underestimating what it takes to deliver a useful result.",
        ],
        prompt:
          "Quality drops the day the index changes. How would you test whether the index caused it?",
        answer:
          "Replay identical questions on both index versions with the other components fixed. Compare retrieved evidence and then answers by category. The timing gives you a hypothesis to test.",
      },
    ),
    "expert/0": tr(
      {
        title:
          "Pourquoi une file grossit-elle alors que le débit reste stable ?",
        terms: [
          [
            "Charge offerte",
            "Rythme auquel une charge de travail est présentée au service. Distingue la cible programmée, les requêtes réellement émises et celles que le service accepte.",
          ],
          [
            "Capacité de traitement",
            "Débit que le service peut terminer durablement pour un type de travail donné. Cent résumés courts et cent transcriptions longues ne représentent pas nécessairement la même charge.",
          ],
        ],
        steps: [
          "On émet 120 demandes par seconde pendant 60 secondes. Sans perte ni abandon, 7 200 demandes entrent dans le système. La file est vide au départ.",
          "À 100 traitements par seconde, 6 000 demandes sortent. Chaque seconde ajoute 20 demandes en attente. L’écart cumulé de 1 200 explique pourquoi les temps de réponse continuent à monter.",
          "Si les arrivées cessent, il faut 1 200 / 100 = 12 secondes pour vider la file à capacité constante. Dans un test fermé, des utilisateurs qui attendent plus longtemps peuvent réduire le débit injecté et masquer cette accumulation.",
        ],
        prompt:
          "Les arrivées passent à 80 par seconde au lieu de s’arrêter. Combien de temps faut-il pour résorber la file ?",
        answer:
          "Il reste 100 − 80 = 20 places par seconde pour le retard. Il faut 1 200 / 20 = 60 secondes dans ce modèle. À 100 arrivées par seconde, le retard ne se résorberait jamais.",
      },
      {
        title: "Why does a queue grow when throughput looks steady?",
        terms: [
          [
            "Offered load",
            "The rate at which work is presented to the service. Distinguish the scheduled target, the requests actually sent and those the service admits.",
          ],
          [
            "Service capacity",
            "The rate at which a service can sustainably finish a particular mix of work. A hundred short summaries may take very different resources from a hundred long transcriptions.",
          ],
        ],
        steps: [
          "Send 120 requests per second for 60 seconds. With no losses or abandonment, 7,200 requests enter the system. The queue starts empty.",
          "At 100 completions per second, 6,000 requests leave. Each second adds 20 outstanding requests. The accumulated gap of 1,200 explains why response times keep climbing.",
          "If arrivals stop, clearing the backlog takes 1,200 / 100 = 12 seconds at constant capacity. In a closed test, users waiting longer can reduce the injected rate and hide the buildup.",
        ],
        prompt:
          "Arrivals fall to 80 per second instead of stopping. How long does the queue take to clear?",
        answer:
          "That leaves 100 − 80 = 20 slots per second for the backlog. Clearing it takes 1,200 / 20 = 60 seconds in this model. At 100 arrivals per second, the backlog would never drain.",
      },
    ),
    "expert/1": tr(
      {
        title: "Pourquoi une seule séquence de plus peut-elle saturer le GPU ?",
        terms: [
          [
            "Poids du modèle",
            "Les poids sont les nombres appris par le modèle. Une seule copie en mémoire est partagée par plusieurs séquences, chacune représentant ici le texte d’une demande et sa réponse en cours.",
          ],
          [
            "Clés et valeurs",
            "Dans l’attention, la requête du token courant est comparée aux clés pour pondérer les valeurs. Le KV cache évite de recalculer les clés et valeurs des tokens passés à chaque étape de décodage.",
          ],
        ],
        steps: [
          "Pour chaque token on garde deux ensembles, K et V. Une tête est une unité d’attention qui traite sa propre partie de ces informations. Avec 32 couches, 8 têtes KV, 128 nombres par tête et 2 octets par nombre, il faut 2 × 32 × 8 × 128 × 2 = 131 072 octets, soit 128 Kio.",
          "Pour passer des Kio aux Mio puis aux Gio, divise par 1 024 à chaque étape. Chaque séquence de 4 096 tokens demande 4 096 × 128 Kio = 512 Mio, soit 0,5 Gio. Douze séquences occupent donc 6 Gio de cache. On suppose que les séquences ne partagent aucun bloc.",
          "Les 8 milliards de poids à 2 octets occupent environ 14,90 Gio après division par 1 073 741 824. Avec 3 Gio de réserve et le cache, le total passe de 23,90 à 24,40 Gio en ajoutant une séquence sur un GPU de 24 Gio.",
        ],
        prompt:
          "Les 12 séquences commencent à 4 096 tokens. Peut-on promettre 256 tokens de réponse supplémentaires à chacune ?",
        answer:
          "Non. Avant de générer la réponse, il reste environ 0,10 Gio. Les 3 072 tokens ajoutent 384 Mio, soit 0,375 Gio. Le total atteindrait environ 24,28 Gio pour 24 Gio disponibles. Il faut réduire la concurrence ou le budget de contexte, puis mesurer le pic réel avant de garantir la génération.",
      },
      {
        title: "Why can a single extra sequence exhaust GPU memory?",
        terms: [
          [
            "Model weights",
            "Weights are the numbers the model learned. One copy in memory is shared by several sequences, each representing a request and its answer so far.",
          ],
          [
            "Keys and values",
            "In attention, the current token’s query is compared with keys to weight the values. The KV cache avoids recomputing past keys and values at each decoding step.",
          ],
        ],
        steps: [
          "Each token stores two sets, K and V. A head is an attention unit that works on its own part of this information. With 32 layers, 8 KV heads, 128 numbers per head and 2 bytes per number, this requires 2 × 32 × 8 × 128 × 2 = 131,072 bytes, or 128 KiB.",
          "To convert KiB to MiB and then to GiB, divide by 1,024 at each step. Each 4,096-token sequence needs 4,096 × 128 KiB = 512 MiB, or 0.5 GiB. Twelve sequences use 6 GiB of cache. Assume no shared blocks across sequences.",
          "Eight billion weights at 2 bytes each take about 14.90 GiB after dividing by 1,073,741,824. With 3 GiB of overhead plus cache, adding one sequence raises the total from 23.90 to 24.40 GiB on a 24 GiB GPU.",
        ],
        prompt:
          "All 12 sequences start at 4,096 tokens. Can you promise each another 256 output tokens?",
        answer:
          "No. Before generation, only about 0.10 GiB is free. Those 3,072 tokens add 384 MiB, or 0.375 GiB. The total would reach about 24.28 GiB on a 24 GiB GPU. Reduce concurrency or the context budget, then measure peak usage before guaranteeing generation.",
      },
    ),
    "expert/2": tr(
      {
        title: "À quel moment le calcul devient-il la limite ?",
        terms: [
          [
            "FLOP et FLOP/s",
            "Un FLOP compte une opération en virgule flottante. Les FLOP/s mesurent un rythme de calcul. À précision fixée, le pic représente une borne pour les instructions considérées.",
          ],
          [
            "Bande passante mémoire",
            "Nombre d’octets transférables par seconde à un niveau mémoire donné. Réutiliser une donnée déjà chargée permet de réaliser davantage d’opérations par octet transféré à ce niveau.",
          ],
        ],
        steps: [
          "Un kernel effectue 300 milliards de FLOP et transfère 10 milliards d’octets depuis et vers la mémoire du GPU. Son intensité vaut 300 / 10 = 30 FLOP par octet.",
          "À 2 To/s, la mémoire peut alimenter au plus 30 × 2 = 60 TFLOP/s. Le calcul seul plafonne à 120 TFLOP/s. Les deux contraintes s’appliquent, on retient donc la plus basse.",
          "Les plafonds se croisent à 120 / 2 = 60 FLOP par octet. Réduire les transferts de moitié à travail identique suffit ici à atteindre ce point théorique. Il faudra profiler le kernel pour connaître le gain réel.",
        ],
        prompt:
          "Quel temps minimal ces deux limites imposent-elles au kernel initial ?",
        answer:
          "Le calcul demande au moins 300 milliards / 120 000 milliards = 2,5 ms. Le transfert demande au moins 10 milliards / 2 000 milliards = 5 ms. Même avec recouvrement parfait, le temps ne peut descendre sous 5 ms dans ce modèle.",
      },
      {
        title: "When does compute become the limiting factor?",
        terms: [
          [
            "FLOP and FLOP/s",
            "One FLOP counts a floating-point operation. FLOP/s measures a rate. At a given precision, peak throughput is a ceiling for the instructions being considered.",
          ],
          [
            "Memory bandwidth",
            "Bytes transferable per second at a given memory level. Reusing data that is already loaded lets you perform more operations per byte transferred at that level.",
          ],
        ],
        steps: [
          "A kernel performs 300 billion FLOP and transfers 10 billion bytes to and from GPU memory. Its intensity is 300 / 10 = 30 FLOP per byte.",
          "At 2 TB/s, memory can feed at most 30 × 2 = 60 TFLOP/s. Compute alone tops out at 120 TFLOP/s. Both constraints apply, so take the lower ceiling.",
          "The ceilings meet at 120 / 2 = 60 FLOP per byte. Halving traffic for the same work reaches that theoretical point here. Profile the kernel to find the actual gain.",
        ],
        prompt:
          "What minimum time do these two limits impose on the original kernel?",
        answer:
          "Compute takes at least 300 billion / 120 trillion = 2.5 ms. Transfers take at least 10 billion / 2 trillion = 5 ms. Even with perfect overlap the kernel cannot finish in less than 5 ms in this model.",
      },
    ),
    "expert/3": tr(
      {
        title:
          "Pourquoi les clients du même batch attendent-ils différemment ?",
        terms: [
          [
            "Batch",
            "Un groupe de requêtes compatibles calculées ensemble. Mutualiser une partie du travail peut réduire le coût par requête, mais il faut parfois attendre pour réunir le groupe.",
          ],
          [
            "Latence individuelle",
            "Temps entre l’arrivée d’une demande et sa réponse. Deux demandes terminées au même instant ont des latences différentes si elles sont arrivées à des moments distincts.",
          ],
        ],
        steps: [
          "Dans notre ordonnanceur fictif, les demandes arrivent à 0, 4, 8 puis 12 ms. Le délai de formation vaut 10 ms et le lot peut contenir huit demandes. Les trois premières partent donc à 10 ms.",
          "Le calcul prend 4 + 3 = 7 ms. Toutes les réponses de ce lot partent à 17 ms. Le premier client attend 17 ms, le deuxième 13 ms et le troisième 9 ms.",
          "Sans regroupement et avec un calculateur libre, la première réponse arriverait après 5 ms. Pour juger la stratégie sur tout le trafic, mesure aussi le nombre de demandes terminées par seconde et la latence des plus lentes.",
        ],
        prompt:
          "Une quatrième demande arrive exactement à 10 ms au lieu de 12 ms. Que change la convention du simulateur ?",
        answer:
          "L’arrivée à l’échéance est incluse. Le calcul dure 8 ms et la première latence passe à 18 ms. La quatrième demande ne passe aucun temps à former le lot et attend 8 ms.",
      },
      {
        title: "Why do requests in one batch have different latencies?",
        terms: [
          [
            "Batch",
            "A group of compatible requests processed together. Sharing work can lower cost per request, but sometimes the first requests wait while the group forms.",
          ],
          [
            "Individual latency",
            "The time from a request’s arrival to its response. Requests that finish together have different latencies if they arrived at different times.",
          ],
        ],
        steps: [
          "In this illustrative scheduler, requests arrive at 0, 4, 8 and 12 ms. The formation timeout is 10 ms and the batch can hold eight requests. The first three dispatch at 10 ms.",
          "Compute takes 4 + 3 = 7 ms. All three responses leave at 17 ms. The first client waits 17 ms, the second 13 ms and the third 9 ms.",
          "Without batching and with an idle worker, the first reply would arrive after 5 ms. To evaluate the strategy across traffic, measure completions per second and latency for the slowest requests as well.",
        ],
        prompt:
          "A fourth request arrives at exactly 10 ms instead of 12 ms. How does the simulator’s convention affect the outcome?",
        answer:
          "The arrival at the deadline is included. Compute takes 8 ms and the first request’s latency rises to 18 ms. The fourth waits no time for batch formation and experiences 8 ms of latency.",
      },
    ),
    "expert/4": tr(
      {
        title: "Quelle optimisation accélère vraiment la réponse ?",
        terms: [
          [
            "Dépendance",
            "Une étape dépend d’une autre lorsqu’elle attend son résultat. Si deux appels sont indispensables, la génération doit attendre la fin du dernier.",
          ],
          [
            "Marge",
            "Le temps dont une branche peut retarder sa fin sans décaler la réponse, toutes choses égales par ailleurs. Sur le chemin critique, cette marge est nulle.",
          ],
        ],
        steps: [
          "La recherche dure 200 ms et le catalogue 300 ms. Les deux commencent à 0 ms. Le catalogue finit le dernier, donc la génération démarre à 300 ms.",
          "La génération dure 400 ms. La réponse arrive à 700 ms. Additionner les trois durées donnerait 900 ms et compterait deux fois les 200 ms communes aux deux appels.",
          "Ramène le catalogue à 150 ms. La recherche devient la branche critique et la réponse arrive à 200 + 400 = 600 ms. Sur les 150 ms gagnées localement, le client en perçoit 100.",
        ],
        prompt:
          "Le catalogue démarre à 100 ms et prend 150 ms. La recherche démarre à 0 ms et prend 200 ms. Quand la réponse arrive-t-elle ?",
        answer:
          "Le catalogue finit à 250 ms, après la recherche. La réponse arrive à 250 + 400 = 650 ms. Compare les instants de fin sur la même horloge avant de choisir la branche à optimiser.",
      },
      {
        title: "Which optimization actually speeds up the response?",
        terms: [
          [
            "Dependency",
            "A step depends on another when it needs that step’s result. If two calls are required, generation must wait until both have finished.",
          ],
          [
            "Slack",
            "The time by which one branch can finish later without delaying the response, all else equal. A critical path has zero slack.",
          ],
        ],
        steps: [
          "Search takes 200 ms and the catalog takes 300 ms. Both start at 0 ms. The catalog finishes last, so generation starts at 300 ms.",
          "Generation takes 400 ms. The response arrives at 700 ms. Summing all three durations would give 900 ms and count the 200 ms of overlap twice.",
          "Cut catalog time to 150 ms. Search becomes critical and the response arrives at 200 + 400 = 600 ms. Of the 150 ms saved locally, the customer sees 100.",
        ],
        prompt:
          "The catalog starts at 100 ms and takes 150 ms. Search starts at 0 ms and takes 200 ms. When does the response arrive?",
        answer:
          "The catalog finishes at 250 ms, after search. The response arrives at 250 + 400 = 650 ms. Compare finish times on a common clock before choosing which branch to optimize.",
      },
    ),
    "expert/5": tr(
      {
        title: "Comment compter les erreurs d’une transcription ?",
        terms: [
          [
            "Référence",
            "Transcription vérifiée qui sert de point de comparaison. Les choix de ponctuation, de casse et d’écriture des nombres doivent être cohérents entre référence et prédiction.",
          ],
          [
            "Alignement",
            "Mise en correspondance des mots dans leur ordre. On cherche la suite la moins coûteuse de remplacements, de suppressions et d’ajouts, à coût unitaire pour le WER classique.",
          ],
        ],
        steps: [
          "La référence est « le train part à huit heures ». La prédiction est « le train part à dix heures demain ». La référence contient six mots.",
          "On remplace « huit » par « dix » et on ajoute « demain ». Une seule modification ne pourrait pas à la fois changer l’heure et rallonger la phrase. Le minimum est donc de deux erreurs.",
          "Le WER vaut 2 / 6, soit environ 33,3 %. Cette erreur sur l’horaire peut faire manquer le train. Complète le WER par une mesure des horaires correctement transcrits.",
        ],
        prompt:
          "Un second extrait de 94 mots est parfait. Quel WER publier pour le corpus entier ?",
        answer:
          "Additionne les erreurs et les mots de référence avant de diviser. Le corpus contient 2 erreurs pour 100 mots, soit 2 %. Une moyenne simple des taux donnerait autant de poids à l’extrait de 6 mots qu’à celui de 94.",
      },
      {
        title: "How do you count transcription errors?",
        terms: [
          [
            "Reference",
            "A verified transcript used for comparison. Apply consistent rules for punctuation, case and written numbers to both reference and prediction.",
          ],
          [
            "Alignment",
            "Matching words while preserving their order. Find the cheapest sequence of substitutions, deletions and insertions, each costing one in standard WER.",
          ],
        ],
        steps: [
          "The reference is “the train leaves at eight sharp”. The prediction is “the train leaves at ten sharp tomorrow”. The reference has six words.",
          "Replace “eight” with “ten” and insert “tomorrow”. A single edit could not both change the time and lengthen the sentence. The minimum is two edits.",
          "WER is 2 / 6, about 33.3%. The wrong departure time could make someone miss the train. Track accurately transcribed times alongside WER.",
        ],
        prompt:
          "A second clip of 94 words is perfect. What WER should you report for the entire corpus?",
        answer:
          "Sum errors and reference words before dividing. There are 2 errors in 100 words, or 2%. A simple mean of rates would give the six-word clip as much weight as the 94-word clip.",
      },
    ),
    "expert/6": tr(
      {
        title: "Comment une régression disparaît-elle dans la moyenne ?",
        terms: [
          [
            "Cohorte",
            "Ensemble de requêtes affectées à la même version. Pour interpréter une différence, compare les types de demandes, les régions et les périodes d’observation.",
          ],
          [
            "Taux pondéré",
            "Rapport entre le total des erreurs et le total des demandes. Le poids de chaque cohorte dans le résultat dépend du nombre de requêtes qu’elle reçoit.",
          ],
        ],
        steps: [
          "Sur 10 000 requêtes, 5 % vont au canary. Il en reçoit 500 et échoue 40 fois, soit 8 %. La version stable en reçoit 9 500 et échoue 95 fois, soit 1 %.",
          "Le service entier enregistre 135 échecs sur 10 000 requêtes, soit 1,35 %. Les 9 500 requêtes de référence diluent le problème dans la vue globale.",
          "Si le seuil d’arrêt convenu pour le canary est de 3 % et que la fenêtre est suffisante, suspends la montée en charge. Vérifie la répartition des demandes avant d’attribuer la hausse au code.",
        ],
        prompt:
          "Le canary reçoit toutes les requêtes longues. Quelle comparaison manque-t-il ?",
        answer:
          "Compare les versions sur des requêtes longues similaires, avec une répartition contrôlée et une fenêtre commune. Sans groupe de référence comparable, la longueur et la version restent confondues.",
      },
      {
        title: "How can an average hide a regression?",
        terms: [
          [
            "Cohort",
            "The requests assigned to the same version. Compare request types, regions and observation windows before interpreting a difference.",
          ],
          [
            "Weighted rate",
            "Total errors divided by total requests. Each cohort’s contribution depends on the number of requests it receives.",
          ],
        ],
        steps: [
          "Of 10,000 requests, 5% go to the canary. It receives 500 and fails 40, or 8%. The stable version receives 9,500 and fails 95, or 1%.",
          "Across the service, 135 of 10,000 requests fail, or 1.35%. The 9,500 baseline requests dilute the problem in the aggregate view.",
          "If the agreed canary stop threshold is 3% and the window contains enough data, pause the ramp. Check the mix of requests before attributing the increase to code.",
        ],
        prompt:
          "The canary handles every long request. Which comparison is missing?",
        answer:
          "Compare versions on similar long requests with controlled allocation over the same window. Without a comparable control group, request length and version remain confounded.",
      },
    ),
    "expert/7": tr(
      {
        title: "Une erreur lente consomme-t-elle deux fois le budget ?",
        terms: [
          [
            "Requête éligible",
            "Une demande qui entre dans le calcul selon des règles décidées à l’avance. Le périmètre et les exclusions doivent être identiques pour le numérateur et le dénominateur.",
          ],
          [
            "Événement conforme",
            "Ici, un succès en moins de deux secondes. Chaque demande éligible reçoit un seul verdict, même quand plusieurs critères échouent.",
          ],
        ],
        steps: [
          "Sur 100 000 requêtes, un SLO de 99,9 % exige au moins 99 900 succès rapides. Le budget autorise donc 100 demandes non conformes.",
          "On observe 60 échecs et 45 succès lents. Parmi les 60 échecs, 10 ont aussi pris trop de temps. Ils sont déjà comptés. Le total à retenir est 60 + 45 = 105.",
          "Il reste 99 895 succès rapides, soit 99,895 %. Le budget est dépassé de 5 demandes. Compare à la cible avant tout arrondi, car un affichage à une décimale masquerait le dépassement.",
        ],
        prompt:
          "Un succès arrive exactement à 2,000 secondes. Quel verdict appliquer ?",
        answer:
          "La condition « moins de deux secondes » est stricte. Ce succès est lent. Si le contrat disait « au plus deux secondes », il serait conforme. Utilise le même opérateur dans la mesure et dans les tests.",
      },
      {
        title: "Does a slow failure consume the budget twice?",
        terms: [
          [
            "Eligible request",
            "A request included under rules agreed in advance. Use the same scope and exclusions for the numerator and denominator.",
          ],
          [
            "Good event",
            "Here, a successful request taking less than two seconds. Each eligible request gets a single verdict, even when it fails several criteria.",
          ],
        ],
        steps: [
          "For 100,000 requests, a 99.9% SLO requires at least 99,900 fast successes. The budget therefore allows 100 bad requests.",
          "There are 60 failures and 45 slow successes. Of the 60 failures, 10 were also slow. Those are already counted. The correct total is 60 + 45 = 105.",
          "That leaves 99,895 fast successes, or 99.895%. The budget is exceeded by 5 requests. Compare before rounding because a one-decimal display would hide the breach.",
        ],
        prompt:
          "A successful request finishes at exactly 2.000 seconds. How do you classify it?",
        answer:
          "“Less than two seconds” is strict. This success is slow. Under “at most two seconds” it would qualify. Use the same comparison operator in the metric and in tests.",
      },
    ),
    "cloud/aws": tr(
      {
        title: "Où commence l’isolation des clients sur Bedrock ?",
        terms: [
          [
            "Tenant",
            "Organisation dont les données sont isolées logiquement dans une application partagée. Un même utilisateur peut appartenir à plusieurs organisations avec des permissions différentes.",
          ],
          [
            "Knowledge Base",
            "Dans Amazon Bedrock, une base de connaissances prépare les documents pour la recherche. Les métadonnées associées aux passages servent notamment à restreindre les résultats.",
          ],
        ],
        steps: [
          "À l’import, le service associe aux documents un tenant_id issu de son registre. Il isole un document sans propriétaire jusqu’à vérification. Il contrôle ensuite les métadonnées dans les passages indexés.",
          "Pour une demande du client A, le serveur valide l’identité et le tenant actif. Il construit le filtre d’égalité pour A. Le rôle IAM de l’application autorise l’appel technique à Retrieve.",
          "Si un résultat porte B ou ne précise aucun propriétaire, arrête le traitement avant la génération. Vérifie aussi les droits plus fins sur le dossier. Un tenant commun ne donne pas nécessairement accès à tous ses documents.",
        ],
        prompt:
          "Un cache partagé utilise uniquement la question comme clé. Le filtre sur Retrieve protège-t-il aussi un résultat déjà en cache ?",
        answer:
          "Un cache hit peut éviter complètement Retrieve. Sépare les entrées par périmètre d’accès et version des sources, puis revalide les autorisations actuelles avant de servir une réponse.",
      },
      {
        title: "Where does tenant isolation start in Bedrock?",
        terms: [
          [
            "Tenant",
            "An organization whose data is logically isolated in a shared application. One user may belong to several organizations with different permissions.",
          ],
          [
            "Knowledge Base",
            "In Amazon Bedrock, a knowledge base prepares documents for retrieval. Metadata attached to passages can restrict which results are returned.",
          ],
        ],
        steps: [
          "At import, the service assigns a tenant_id from its own registry. It quarantines ownerless documents for review and checks the metadata on indexed passages.",
          "For a request from customer A, the server verifies the identity and active tenant. It constructs an equality filter for A. The application’s IAM role allows the technical call to Retrieve.",
          "If a result belongs to B or has no owner, stop before generation. Also check finer-grained permissions on the case. Sharing a tenant does not necessarily grant access to all its documents.",
        ],
        prompt:
          "A shared cache uses only the question as its key. Does the Retrieve filter protect a cached result?",
        answer:
          "A cache hit may bypass Retrieve entirely. Partition entries by access scope and source version, then revalidate current permissions before serving an answer.",
      },
    ),
    "cloud/azure": tr(
      {
        title: "Comment rapprocher deux classements incompatibles ?",
        terms: [
          [
            "Recherche hybride",
            "Azure AI Search peut combiner une recherche textuelle, utile pour un identifiant exact, et une recherche vectorielle, utile pour les reformulations. Chaque liste a sa propre échelle de scores.",
          ],
          [
            "Reciprocal Rank Fusion",
            "Le RRF additionne des contributions fondées sur la position dans chaque liste. Dans cet exemple sans pondération, chaque présence au rang r apporte 1 / (60 + r). Une absence apporte zéro.",
          ],
        ],
        steps: [
          "Après contrôle des accès, la clause A arrive première en recherche textuelle et manque dans les candidats vectoriels. Sa contribution totale vaut 1 / 61, environ 0,0164.",
          "La clause B est deuxième dans les deux listes. Elle obtient 1 / 62 + 1 / 62, environ 0,0323. Elle passe devant A, même si elle ne gagne aucune des deux recherches.",
          "Ouvre les passages pour contrôler la référence CR-42. Le RRF favorise ici l’accord des listes. Pour une référence contractuelle exacte, vérifie aussi le champ métier et la version du document.",
        ],
        prompt:
          "Porter le nombre de candidats vectoriels à 100 remplace-t-il le 60 de la formule par 100 ?",
        answer:
          "La profondeur détermine quelles entrées participent. La constante du RRF règle le poids relatif des positions. Ce sont deux paramètres distincts. Recalcule les rangs après tout changement de liste.",
      },
      {
        title: "How do you combine two incompatible rankings?",
        terms: [
          [
            "Hybrid search",
            "Azure AI Search can combine text search, useful for an exact ID, with vector search, useful for paraphrases. Each list has its own scoring scale.",
          ],
          [
            "Reciprocal Rank Fusion",
            "RRF adds contributions based on position in each list. In this unweighted example each appearance at rank r adds 1 / (60 + r). An absent item adds zero.",
          ],
        ],
        steps: [
          "After access checks, clause A ranks first in text search and is missing from the vector candidates. Its total contribution is 1 / 61, about 0.0164.",
          "Clause B ranks second in both lists. It gets 1 / 62 + 1 / 62, about 0.0323. It outranks A despite winning neither individual search.",
          "Read the passages to verify the CR-42 identifier. RRF rewards agreement here. For an exact contract reference, check the business identifier field and document version as well.",
        ],
        prompt:
          "Does increasing the number of vector candidates to 100 replace the 60 in the formula with 100?",
        answer:
          "Depth determines which entries participate. The RRF constant controls the relative weight of positions. They are separate parameters. Recalculate ranks whenever a list changes.",
      },
    ),
    "cloud/gcp": tr(
      {
        title: "Pourquoi des retries peuvent-ils prolonger une saturation ?",
        terms: [
          [
            "HTTP 429",
            "Réponse signalant une limitation des demandes. Pour Gemini sur Vertex AI, examine notamment les quotas et la capacité disponible pour le modèle, la région et le mode de service.",
          ],
          [
            "Backoff avec jitter",
            "Le backoff augmente le délai entre tentatives. Le jitter introduit une part aléatoire pour éviter que tous les clients réessaient au même instant.",
          ],
        ],
        steps: [
          "Cloud Run reçoit 100 tâches simultanées. Sur les 100 premiers appels, 30 reçoivent un 429. Si ces 30 tâches réessaient toutes immédiatement, elles arrivent ensemble sur un service déjà sous pression.",
          "Avec deux retries maximum par tâche et aucune autre couche de retry, ces 30 tâches peuvent ajouter jusqu’à 60 appels. On atteint alors 160 tentatives pour 100 tâches métier.",
          "Pour les appels rejouables, limite les tentatives et le temps total. Répartis les reprises dans le temps, respecte les indications du service et diffère les tâches de fond quand les demandes interactives attendent.",
        ],
        prompt:
          "Le client et la bibliothèque font chacun jusqu’à trois tentatives, premier appel inclus. Combien d’appels distants une tâche peut-elle provoquer ?",
        answer:
          "Si chaque tentative externe relance la boucle interne complète, le maximum est 3 × 3 = 9 appels. Confie les retries à une couche ou impose un budget commun et compte les tentatives réelles.",
      },
      {
        title: "Why can retries prolong overload?",
        terms: [
          [
            "HTTP 429",
            "A response indicating that requests are being limited. For Gemini on Vertex AI, check quotas and available capacity for the model, region and serving mode.",
          ],
          [
            "Backoff with jitter",
            "Backoff increases the delay between attempts. Jitter introduces randomness so clients are less likely to retry at the same instant.",
          ],
        ],
        steps: [
          "Cloud Run receives 100 simultaneous jobs. Of the first 100 calls, 30 receive a 429. If all 30 retry immediately they hit an already busy service together.",
          "With at most two retries per job and no other retry layer, those 30 jobs can add up to 60 calls. That makes 160 attempts for 100 business tasks.",
          "For replayable requests, bound attempts and total elapsed time. Spread retries over time, follow service guidance and defer background jobs when interactive requests are waiting.",
        ],
        prompt:
          "The client and the library each allow three attempts including the initial call. How many remote calls can one job trigger?",
        answer:
          "If every outer attempt runs the full inner loop, the maximum is 3 × 3 = 9 calls. Give one layer responsibility for retries or enforce a shared budget and count actual attempts.",
      },
    ),
    "project/0": tr(
      {
        title: "Comment construire une comparaison équitable ?",
        terms: [
          [
            "Baseline",
            "Méthode simple qui sert de point de comparaison. Elle doit disposer des mêmes informations au moment de la décision et être évaluée sur les mêmes cas que le candidat.",
          ],
          [
            "Groupe",
            "Ensemble d’exemples liés qui doivent rester ensemble lors du découpage. Le groupe pertinent dépend de la population que le service doit rencontrer après son lancement.",
          ],
        ],
        steps: [
          "Une équipe veut prévoir les retards de nouveaux magasins. Deux magasins ont chacun dix livraisons. Une séparation aléatoire peut placer neuf livraisons de chaque magasin dans l’entraînement et une dans le test.",
          "Ce test mesure alors le comportement sur des magasins déjà connus. Pour simuler un nouveau magasin, entraîne sur le premier et évalue sur le second, puis inverse les rôles pour examiner la variabilité.",
          "Sur un jeu plus large, compare une règle simple et le modèle sur les mêmes groupes de validation. Garde des magasins supplémentaires hors des réglages pour le test final.",
        ],
        prompt:
          "Le modèle remplit les distances absentes avec une moyenne. À quel moment faut-il la calculer ?",
        answer:
          "Dans chaque découpage, apprends la moyenne sur les données d’entraînement seules. Réutilise-la telle quelle sur la validation. Sinon les magasins réservés influencent déjà la préparation du modèle.",
      },
      {
        title: "How do you make a fair comparison?",
        terms: [
          [
            "Baseline",
            "A simple reference method. It should have the same information at decision time and be evaluated on the same cases as the candidate.",
          ],
          [
            "Group",
            "Related examples that should stay together during splitting. The right group depends on the population the service will encounter after launch.",
          ],
        ],
        steps: [
          "A team wants to predict delays at new stores. Two stores have ten deliveries each. A random split might put nine deliveries from each store in training and one from each in testing.",
          "This measures behavior at familiar stores. To simulate a new store, train on the first and evaluate on the second, then switch roles to examine variability.",
          "On a larger dataset, compare a simple rule and the model on the same validation groups. Reserve additional stores outside tuning for the final test.",
        ],
        prompt:
          "The model fills missing distances with a mean. When should you compute it?",
        answer:
          "Within each split, fit the mean on training data alone and reuse it unchanged on validation. Otherwise held-out stores already influence model preparation.",
      },
    ),
    "project/1": tr(
      {
        title: "Où les preuves se perdent-elles ?",
        terms: [
          [
            "Ensemble candidat",
            "Tous les passages retenus à une étape de recherche. Le classement, le filtrage et les limites de longueur peuvent ensuite modifier ce qui parvient au modèle.",
          ],
          [
            "Taux conditionnel",
            "Proportion mesurée dans un sous-ensemble défini. Son dénominateur est le nombre de cas qui satisfont la condition de départ.",
          ],
        ],
        steps: [
          "Sur 10 questions, la preuve apparaît 8 fois dans les candidats, mais seulement 6 fois dans le contexte final. Deux preuves se perdent donc entre les étapes.",
          "Parmi ces 6 contextes complets, 5 réponses sont justes et justifiées. Le taux de réussite sous cette condition est 5 / 6, environ 83 %. Si la preuve est obligatoire, la réussite globale est 5 / 10.",
          "Rejoue séparément les deux échecs de recherche, les deux pertes de contexte et la dernière erreur de lecture. À chaque étape, garde fixes la question et la version de référence.",
        ],
        prompt:
          "Le moteur retrouve une preuve de plus, mais elle disparaît lors de la coupe du texte. Quel indicateur progresse ?",
        answer:
          "Le rappel des candidats monte de 8 / 10 à 9 / 10. La couverture du contexte final reste à 6 / 10. Inspecte le classement et le budget de tokens avant de conclure à un gain pour les lecteurs.",
      },
      {
        title: "Where does evidence get lost?",
        terms: [
          [
            "Candidate set",
            "All passages kept at one retrieval stage. Ranking, filtering and length limits can subsequently change what reaches the model.",
          ],
          [
            "Conditional rate",
            "A proportion measured within a defined subset. Its denominator is the number of cases that meet the initial condition.",
          ],
        ],
        steps: [
          "Across 10 questions, evidence appears in 8 candidate sets but only 6 final contexts. Two pieces of evidence are lost between stages.",
          "Of those 6 complete contexts, 5 lead to accurate supported answers. Conditional success is 5 / 6, about 83%. If evidence is mandatory, overall success is 5 / 10.",
          "Replay the two retrieval misses, the two context losses and the remaining reading error separately. Hold the question and reference version fixed at each step.",
        ],
        prompt:
          "The engine finds one more piece of evidence but truncation removes it. Which metric improves?",
        answer:
          "Candidate recall rises from 8 / 10 to 9 / 10. Final context coverage stays at 6 / 10. Inspect ranking and token budgets before claiming a benefit for readers.",
      },
    ),
    "project/2": tr(
      {
        title: "Que peut cacher un p95 acceptable ?",
        terms: [
          [
            "Percentile",
            "Une valeur qui situe une observation dans une distribution ordonnée. Avec la convention du rang supérieur utilisée ici, le p95 se lit au rang obtenu en arrondissant 0,95 × effectif vers le haut.",
          ],
          [
            "Critère bloquant",
            "Condition convenue avant le déploiement qui suffit à arrêter la progression. Elle permet de traiter séparément des risques que l’on ne veut pas compenser par une moyenne.",
          ],
        ],
        steps: [
          "Trie les durées de 100 demandes. Les 95 premières valent 1 seconde et les 5 dernières valent 8 secondes. Le rang 95 indique un p95 de 1 seconde malgré cinq attentes très longues.",
          "Si les cinq dernières demandes appartiennent toutes au nouveau groupe de cinq, son propre p95 atteint 8 secondes. Le faible effectif appelle des mesures supplémentaires sur une charge comparable.",
          "Sépare les exigences de délai des règles de confidentialité. Une exposition confirmée déclenche la procédure d’incident selon la politique du projet, indépendamment des percentiles.",
        ],
        prompt:
          "Peut-on retrouver le p95 global avec seulement les p95 de deux versions et leurs effectifs ?",
        answer:
          "Ces résumés ont perdu la répartition des autres valeurs. Repars des observations brutes ou estime le quantile à partir d’histogrammes compatibles dont les effectifs par tranche ont été additionnés.",
      },
      {
        title: "What can an acceptable p95 hide?",
        terms: [
          [
            "Percentile",
            "A value locating an observation in a sorted distribution. Under the nearest-rank convention used here, read p95 at the position obtained by rounding 0.95 × count upward.",
          ],
          [
            "Stop criterion",
            "A condition agreed before rollout that is enough to halt expansion. It keeps risks that must stand on their own separate from average gains.",
          ],
        ],
        steps: [
          "Sort the durations of 100 requests. The first 95 take 1 second and the last 5 take 8 seconds. Rank 95 gives a p95 of 1 second despite five very long waits.",
          "If the slowest five requests are the entire five-request canary, its own p95 is 8 seconds. The small sample calls for further measurement under comparable load.",
          "Separate timing requirements from privacy controls. A confirmed exposure triggers the project’s incident procedure regardless of percentiles.",
        ],
        prompt:
          "Can you recover overall p95 using only the two versions’ p95 values and sample sizes?",
        answer:
          "Those summaries lose the distribution of other values. Use raw observations or estimate the quantile from compatible histograms after adding the bucket counts.",
      },
    ),
  };
  // Further reading where the worked example goes beyond the lesson’s own references.
  const reading = {
    "module/0": [
      "scikit-learn · cosine_similarity",
      "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html",
    ],
    "module/3": [
      "Google · Linear regression",
      "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent",
    ],
    "module/4": [
      "PyTorch · Optimization",
      "https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html",
    ],
    "cloud/aws": [
      "AWS · RetrievalFilter",
      "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_RetrievalFilter.html",
    ],
    "cloud/azure": [
      "Microsoft · Reciprocal Rank Fusion",
      "https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking",
    ],
    "cloud/gcp": [
      "Google Cloud · HTTP 429",
      "https://cloud.google.com/vertex-ai/generative-ai/docs/provisioned-throughput/error-code-429",
    ],
  };
  // Frames 1 to 3 are concepts. 4 to 8 keep the existing optional activities.
  const frameLabels = (route) => [
    ...Primers[route].points.map(([word]) => word),
    tr("Vrai ou faux ?", "True or false?"),
    tr("Exemple guidé", "Worked example"),
    tr("Pratique", "Practice"),
  ];
  const frameName = (r, n) =>
    frameLabels(r)[n < 5 ? n - 1 : n === 8 ? 5 : 4] +
    (n >= 5 && n < 8 ? " · " + (n - 4) + "/3" : "");
  function render(route) {
    if (!Object.hasOwn(cases, route)) return "";
    const { title, terms, steps, prompt, answer } = cases[route];
    const { question, points, statement } = Primers[route],
      thread = Threads[route],
      visual = ConceptFlow.get(route),
      depth = LessonDepth[route];
    const source = reading[route],
      names = frameLabels(route),
      T = tr;
    const jump = (n, text, primary = false) =>
      `<button type="button" class="${primary ? "btn" : "link"}" data-frame="${n}">${primary ? "" : I("back", 16)}${e(text)} ${primary ? I("arrow", 17) : ""}</button>`;

    const back = T("Retour au cours", "Back to lesson");
    const optional = T("Facultatif", "Optional");
    return `<section class="basics trail" aria-label="${T("Étapes de la leçon", "Lesson steps")}">
    <div class="trailHead"><div class="trailLine"><div class="viewChoice" role="group" aria-label="${T("Vue du cours", "Lesson view")}">
    <button type="button" aria-pressed="true" data-view="course">${I("book", 16)} ${T("Notions", "Concepts")}</button>
    <button type="button" aria-pressed="false" data-view="flow">${I("flow", 16)} ${T("Flux technique", "Technical flow")}</button></div>
    <span class="over" id="trailCounter"></span></div></div>
    <section id="lesson-part-0" class="firstRead" aria-labelledby="ideaTitle">
    <h2 tabindex="-1" id="ideaTitle">${e(question)}</h2>
    <p class="fromLife">${e(Primers[route].lead)}</p>
    <div class="readTools">
    <strong>${T("3 chapitres", "3 chapters")}</strong>
    <button type="button" class="link" data-resume hidden></button>
    ${Recall.entries[route] ? `<button type="button" class="link" data-equation aria-controls="lesson-equation">∑ ${T("Rappel mathématique", "Math refresher")}</button>` : ""}
    <button type="button" class="link" data-frame="5">${I("book", 16)} ${T("Exemple guidé", "Worked example")}</button>
    <button type="button" class="link" data-experiment aria-controls="lesson-code">${I("code", 16)} Python</button>
    <button type="button" class="link" data-frame="8">${I("lab", 16)} ${T("Pratiquer", "Practice")}</button>
    </div>
    ${ConceptFlow.render(route, points)}
    <p class="caseLead">${e(thread.purpose)}</p>
    ${points
      .map(([name, meaning], i) => {
        const [heading, first, second] = Chapters[route][i],
          step = Mechanisms[route].steps[i],
          tool = Toolkit.get(step.id);
        return `<section class="trailCard" id="concept-${i + 1}" data-panel="${i + 1}" aria-labelledby="read-${i + 1}">
    <h3 id="read-${i + 1}" tabindex="-1"><span>${T("Chapitre", "Chapter")} 0${i + 1}</span>${e(name)}</h3>
    <div class="chapterLayout"><div class="chapterText">
    <p class="definition">${e(meaning)}</p>
    <div class="explainWhy"><strong>${T("Comprendre", "How it works")}</strong><p>${e(depth.reason[i])}</p></div>
    <h4>${e(heading)}</h4><p>${e(first)}</p><p>${e(second)}</p>
    </div>
    <aside class="chapterSide" aria-label="${T("Repères", "Notes")} · ${e(name)}">
    ${terms[i] ? `<div><strong>${e(terms[i][0])}</strong><p>${e(terms[i][1])}</p></div>` : ""}
    <div><a href="#tools/${e(tool.id)}"><img alt="" width="34" height="34" src="${e(tool.src)}">${e(tool.name)} ${I("arrow", 14)}</a><p>${e(tool.role)}</p></div>
    <div><strong>${e(step.label)}</strong><p>${e(step.reason)}</p><button class="link" type="button" data-stream="${i + 1}">${I("flow", 16)} ${T("Suivre le flux", "Trace the flow")}</button></div>
    </aside></div>
    <div class="appliedStep">
    <div class="over">${T("En pratique", "In practice")} · 0${i + 1} / 03</div>
    <p>${e(thread.links[i])}</p><p>${e(steps[i])}</p>
    <strong>${e(depth.landmarks[i])}</strong></div>
    ${Recall.render(route, i + 1)}
    ${i < 2 ? `<button type="button" class="link chapterNext" data-frame="${i + 2}">${T("Suite", "Next")} · ${e(points[i + 1][0])} ${I("arrow", 16)}</button>` : ""}
    </section>`;
      })
      .join("")}
    <section class="decisionCheck" aria-labelledby="decisionTitle">
    <div class="over">${T("À toi de décider · Facultatif", "Your decision · Optional")}</div>
    <h3 id="decisionTitle">${e(Decisions[route].items[0])}</h3>
    <div class="pickDecision">${Decisions[route].items
      .slice(1, 3)
      .map(
        (text, i) =>
          `<button type="button" aria-pressed="false" data-decision="${i}">${e(text)}</button>`,
      )
      .join("")}</div>
    <p role="status" id="decisionResult"></p>
    <button class="link" type="button" data-frame="8">${I("lab", 17)} ${T("Passer à la pratique", "Open practice")} ${I("arrow", 16)}</button></section>
    <details class="lessonCode" id="lesson-code"><summary>${I("code", 18)} ${T("Expérimenter en Python", "Try it in Python")} ${I("down", 16)}</summary>
    <div class="experimentSteps">${experimentSteps(Experiments[route])}</div>
    <pre tabindex="0" aria-label="Python"><code>${e(Experiments[route].code)}</code></pre>
    <a class="btn" href="#studio/python-${route.replace("/", "-")}">${T("Modifier et exécuter", "Edit and run")} ${I("arrow", 16)}</a></details>
    <details class="mechanism finePoint"><summary>${I("plus", 16)} ${T("La subtilité", "A closer look")}</summary><p>${e(visual.detail)}</p>${ConceptFlow.evidence(route)}
    ${source ? `<a class="source" href="${e(source[1])}" target="_blank" rel="noopener noreferrer">${e(source[0])} ${I("external", 15)}</a>` : ""}</details>
    <div class="trailActions conceptActions"></div>
    </section>
    <section class="flowSlot" hidden></section>
    <section class="courseSummary" hidden><div class="over">${T("Leçon terminée", "Lesson complete")}</div>
    <h2 tabindex="-1">${T("À retenir", "Key takeaway")}</h2><p>${e(visual.essential)}</p>
    <div class="trailActions">${jump(1, T("Revoir le schéma", "Review the diagram"))}<div class="continueLesson"></div></div></section>
    <section class="optionalZone" aria-label="${T("Entraînement facultatif", "Optional practice")}">
    <details class="optionalMenu"><summary>${I("lab", 17)} ${T("S’entraîner", "Practice")} <small>${optional}</small> ${I("down", 16)}</summary>
    <div class="exerciseLinks">${[4, 5, 8].map((n) => `<button type="button" data-frame="${n}">${e(names[n === 8 ? 5 : n - 1])} ${I("arrow", 16)}</button>`).join("")}</div></details>
    </section>
    <section data-panel="4" hidden><div class="over">${T("Sans note · Vrai ou faux ?", "Ungraded · True or false?")}</div><h2 tabindex="-1">${e(statement)}</h2>
    <div class="wordChoices">${T(["Vrai", "Faux"], ["True", "False"])
      .map(
        (label, i) =>
          `<button type="button" data-guess="${i === 0}" aria-pressed="false">${label}</button>`,
      )
      .join("")}</div>
    <div role="status" id="wordWhy"></div>
    <div class="trailActions">${jump(0, back)}${jump(5, T("Voir l’exemple guidé", "See the worked example"), true)}</div></section>
    <section id="lesson-part-1" aria-labelledby="basics-title" hidden>
      <div class="over" id="caseNumber"></div>
      <h2 tabindex="-1" id="basics-title">${e(title)}</h2>
      <details class="mechanism exampleContext"><summary>${I("plus", 16)} ${e(thread.question)}</summary><p>${e(thread.purpose)}</p>${thread.links.map((text, i) => `<p><b>${e(names[i])}.</b> ${e(text)}</p>`).join("")}</details>
      <div class="basicsBody">
      <dl>${terms.map(([name, text]) => `<div><dt>${e(name)}</dt><dd>${e(text)}</dd></div>`).join("")}</dl>
      <div><ol role="list">${steps.map((text, i) => `<li hidden><span aria-hidden="true">0${i + 1}</span><div><strong class="traceValue">${e(depth.landmarks[i])}</strong>${e(text)}</div></li>`).join("")}</ol>
       ${source ? `<a class="source" href="${e(source[1])}" target="_blank" rel="noopener noreferrer">${e(source[0])} ${I("external", 15)}</a>` : ""}</div></div>
      <details class="changeCondition" hidden><summary>${I("plus", 18)} ${e(depth.change)}</summary><p>${e(depth.outcome)}</p></details>
    <div class="trailActions">${jump(0, back)}${jump(6, T("Continuer", "Continue"), true)}</div>
      <details class="otherCase" hidden><summary>${I("plus", 18)} ${T("Essayer un autre cas avec corrigé", "Try another case with a solution")}</summary>
      <div class="basicsTry"><label for="basics-draft">${e(prompt)}</label>
      <textarea id="basics-draft" rows="2" autocomplete="off" spellcheck="false" aria-describedby="basics-hint" placeholder="${T("Écris ton raisonnement ici…", "Write your reasoning here…")}"></textarea>
      <small id="basics-hint">${T("Brouillon facultatif, effacé en quittant la leçon. Compare ta réponse au corrigé.", "Optional scratchpad, cleared when you leave this lesson. Compare your reasoning with the solution.")}</small>
      <details><summary>${I("plus", 18)} ${T("Corrigé expliqué", "Explained solution")}</summary><p>${e(answer)}</p></details></div></details>
    </section>
    <section id="lesson-part-2" aria-labelledby="activityTitle" hidden>
      <h2 id="activityTitle" tabindex="-1">${T("À toi de jouer", "Your turn")}</h2>
      <p class="activityLead"></p><div class="practiceSteps"></div>
      <div class="trailActions">${jump(0, back)}<button class="btn" type="button" data-practice="0">${T("Commencer l’activité", "Start the activity")} ${I("arrow", 17)}</button></div>
    </section>
    <div class="trailHelp"><details class="baseHelp"><summary>${I("book", 17)} ${T("Besoin de reprendre les bases ?", "Need a refresher?")} ${I("down", 15)}</summary>
    <div class="trailRecap"><p>${e(Primers[route].question)}</p>${points.map(([name, meaning], i) => `<div><b>${e(name)}</b><p>${e(meaning)}</p>${jump(i + 1, T("Revoir", "Review") + " · " + name)}</div>`).join("")}</div></details>
    ${ModelGuide.help()}
    <details class="trailExtra"><summary>${I("layers", 17)} ${T("Outils et cours liés", "Tools and related lessons")} ${I("down", 15)}</summary><div class="wordFoot"></div></details>
    </div></section>`;
  }
  function focusAt(el, container = el) {
    if (
      !el.hasAttribute("tabindex") &&
      !el.matches("button,input,select,a,textarea")
    )
      el.tabIndex = -1;
    el.focus({ preventScroll: true });
    moveTo(container);
  }
  function practice(route, guide) {
    const T = tr,
      u = Academy.get(route);
    const instructions = u
      ? [
          [
            ".acRange input,.acRange select",
            T(
              "Change un réglage, par exemple « " + u.inputs[0][0] + " ».",
              "Change one setting, such as “" + u.inputs[0][0] + "”.",
            ),
          ],
          [
            "#acData",
            T(
              "Lis le résultat simulé et explique ce qui a changé.",
              "Read the simulated result and explain what changed.",
            ),
          ],
          [
            ".acCheck",
            T(
              "Réponds au test pour valider la leçon.",
              "Pass the check to complete the lesson.",
            ),
          ],
        ]
      : route.startsWith("module/")
        ? [
            [
              ".reading .case",
              T(
                "Lis la situation et propose ta solution avant de lire la piste.",
                "Read the situation and propose a solution before opening the hint.",
              ),
            ],
            [
              "#toolChoices",
              T(
                "Choisis un outil et lis la justification.",
                "Choose a tool and read the reasoning.",
              ),
            ],
            [
              "#quiz",
              T(
                "Réussis le test de compréhension pour valider le module.",
                "Pass the knowledge check to complete the module.",
              ),
            ],
          ]
        : route.startsWith("cloud/")
          ? [
              [
                ".flowPanel",
                T(
                  "Suis les étapes de la requête dans le schéma.",
                  "Trace the request through the diagram.",
                ),
              ],
              [
                ".cloudOpts",
                T(
                  "Change une option et compare les résultats.",
                  "Change a setting and compare results.",
                ),
              ],
              [
                ".caseActions",
                T(
                  "Résous l’incident pour valider le cas Cloud.",
                  "Solve the incident to complete the cloud case.",
                ),
              ],
            ]
          : [0, 1, 2].map((j) => [
              ".decision",
              Learn.projects[+route.split("/")[1]].decisions[j][0],
            ]);
    const nodes = instructions.map(
      ([s], i) => main.querySelectorAll(s)[s === ".decision" ? i : 0],
    );
    const task = main.querySelector(".reading .case p:last-child");
    if (task) {
      const details = document.createElement("details");
      details.className = "practiceHint";
      details.innerHTML = `<summary>${T("Voir une piste de résolution", "Reveal a possible approach")}</summary>`;
      task.before(details);
      details.append(task);
    }
    guide.querySelector(".practiceSteps").innerHTML = instructions
      .map(
        ([, text], i) =>
          `<button type="button" data-practice="${i}"><span>0${i + 1}</span>${e(text)} ${I("chev", 16)}</button>`,
      )
      .join("");
    const targets = nodes.map(
      (n) => n.closest(".acControls,.acGraph,.panel") || n,
    );
    function go(i) {
      const section = targets[i];
      const target = section.querySelector("h2,legend,h3") || section;
      focusAt(target, section);
    }
    if (u && main.querySelector("#acQuiz").disabled) {
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "link";
      retry.innerHTML =
        I("back", 16) + T("Retour aux réglages", "Back to the controls");
      retry.onclick = () => focusAt(nodes[0], targets[0]);
      main.querySelector("#acTask").append(retry);
    }
    guide
      .querySelectorAll("[data-practice]")
      .forEach((b) => (b.onclick = () => go(+b.dataset.practice)));
    // Keep the next action near the task, even on a narrow phone.
    targets.slice(0, 2).forEach((section, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "link practiceNext";
      b.innerHTML =
        (u
          ? i
            ? T("Passer au test", "Take the check")
            : T("Observer le résultat", "Read the result")
          : T("Suite", "Next") +
            " · " +
            (i ? T("Dernière étape", "Final step") : T("Étape 2", "Step 2"))) +
        I("arrow", 16);
      b.onclick = () => go(i + 1);
      const act = section.querySelector(".acChoices,.caseActions");
      if (section.matches(".decision")) section.lastElementChild.before(b);
      else if (act) act.after(b);
      else section.append(b);
    });
    targets.forEach((section) => section.classList.add("practiceTarget"));
  }
  function mount(route) {
    if (!Object.hasOwn(cases, route)) return;
    const hero = main.querySelector(".acIntro,.modHero,.cloudHero,.intro");
    const lead = hero.querySelector("p"),
      primer = Primers[route],
      T = tr;
    const activity = [];
    for (let n = hero.nextElementSibling; n; n = n.nextElementSibling) {
      n.classList.add("practiceOnly");
      n.hidden = true;
      activity.push(n);
    }
    hero.insertAdjacentHTML("afterend", render(route));
    const guide = hero.nextElementSibling,
      one = (s) => guide.querySelector(s),
      many = (s) => guide.querySelectorAll(s);
    one(".lessonCode pre code").innerHTML = pythonTokens(
      Experiments[route].code,
    );
    one(".activityLead").textContent = lead.textContent;
    one(".readTools").insertAdjacentHTML("afterend", Fieldwork.teaser(route)+Operations.teaser(route));
    lead.textContent = LessonDepth[route].opening;
    const foot = one(".wordFoot"),
      glossary = main.querySelector(".reading .acc");
    if (glossary) {
      const label = main.querySelector(".reading .smH"),
        more = document.createElement("details");
      more.className = "wordMore";
      more.innerHTML = `<summary>${I("library", 17)} ${e(label.textContent)} ${I("down", 16)}</summary>`;
      glossary.querySelectorAll("details").forEach((d) => (d.open = false));
      more.append(glossary);
      label.remove();
      foot.prepend(more);
    }
    const previous = Mechanisms[route].requires;
    if (previous.length)
      one(".trailRecap").insertAdjacentHTML(
        "beforebegin",
        `<div class="shortRecap"><b>${T("Ce qui te sert ici", "What you need here")}</b>${previous.map((r) => `<article><strong>${e(Learn.title(Learn.keyOf(r)))}</strong><p>${e(Primers[r].lead)}</p><a class="link" href="#${r}">${T("Revoir", "Review")} · ${e(Learn.title(Learn.keyOf(r)))} ${I("arrow", 16)}</a></article>`).join("")}</div>`,
      );
    const diagram = Architecture.lesson(route);
    if (route === "debutant/0") TicketDemo.mount(guide);
    ModelGuide.bind(guide);
    practice(route, guide);
    if (state.mapGoal && Architecture.ordered(state.mapGoal).includes(route)) {
      one(".trailHead").insertAdjacentHTML(
        "afterbegin",
        `<a class="trailGoal" href="#carte/${state.mapGoal}">${I("flow", 16)} ${T("Mon objectif", "My goal")} · ${e(Learn.title(Learn.keyOf(state.mapGoal)))}</a>`,
      );
    }
    const key = Learn.keyOf(route),
      saved = state.reading?.[route];
    // Older versions also saved the optional example and quiz as reading positions.
    let position =
      Number.isInteger(saved) && saved > 0 && !Learn.covered(key)
        ? Math.min(saved, 3)
        : 1;
    let lastView = position;
    const back = T("Retour au cours", "Back to lesson");
    const flow = one(".flowSlot");
    if (route.startsWith("module/")) {
      const m = route.split("/")[1];
      flow.insertAdjacentHTML(
        "beforeend",
        `<a class="link linkedScene" href="#schemas/${m}">${I("play", 16)} ${T("Schéma animé", "Animated diagram")} · ${e(scenes[+m].title)} ${I("arrow", 16)}</a>`,
      );
    }
    flow.insertAdjacentHTML(
      "beforeend",
      `<div class="trailActions"><button type="button" class="link" data-view="course">${I("back", 15)} ${back}</button><button type="button" class="btn" data-frame="9">${T("Terminer la leçon", "Finish lesson")} ${I("check", 16)}</button></div>`,
    );
    function show(n, initial = false, keepFocus = false) {
      if (n === 0) n = lastView;
      const reading = n >= 1 && n <= 3,
        optional = n >= 4 && n <= 8,
        example = n >= 5 && n <= 7;
      const summary = n === 9,
        technical = n === 10;
      diagram.pause();
      if (reading || summary || technical) lastView = n;
      if (reading) {
        position = n;
        if (!initial) {
          state.reading ??= {};
          state.reading[route] = n;
          save();
        }
      }
      if (summary) {
        if (!Learn.covered(key)) {
          state.readLessons ??= [];
          state.readLessons.push(route);
          delete state.reading?.[route];
          save();
          Learn.refresh();

          const ac = main.querySelector("#acMeter"),
            status = main.querySelector("#currentStatus");
          if (ac)
            ac.innerHTML = Academy.head(route.startsWith("expert/") ? 1 : 0);
          if (status) status.innerHTML = AtlasUI.status(key);
        }
        one(".continueLesson").innerHTML = Learn.afterReading(route);
      }
      if (!initial) {
        many(".trailHelp details,.optionalMenu,.finePoint,.ticketDemo").forEach(
          (d) => (d.open = false),
        );
      }
      one(".firstRead").hidden = !reading;
      one(".courseSummary").hidden = !summary;
      one(".optionalZone").hidden = optional;
      one(".trailLine .viewChoice").hidden = optional;
      flow.hidden = !technical;
      if (technical) diagram.jump(position - 1);
      many(".viewChoice button").forEach((b) =>
        b.setAttribute(
          "aria-pressed",
          technical
            ? b.dataset.view === "flow"
            : reading && b.dataset.view === "course",
        ),
      );
      const counter = one("#trailCounter");
      counter.textContent = optional
        ? T("Facultatif", "Optional")
        : technical
          ? T("Architecture", "Architecture")
          : summary
            ? T("Synthèse", "Summary")
            : T("Lecture continue", "Continuous reading");
      if (optional)
        counter.insertAdjacentHTML(
          "beforebegin",
          one(".trailLine [data-frame]")
            ? ""
            : `<button type="button" data-frame="0" class="link">${I("back", 16)} ${back}</button>`,
        );
      else one(".trailLine [data-frame]")?.remove();
      one('[data-panel="4"]').hidden = n !== 4;
      many("[data-concept]").forEach((b) =>
        b.setAttribute("aria-pressed", +b.dataset.concept === position),
      );
      if (reading) {
        const resume = one("[data-resume]");
        resume.hidden = position === 1;
        resume.textContent =
          T("Reprendre", "Resume") + " · " + primer.points[position - 1][0];
        one(".conceptActions").innerHTML =
          `<button class="link" type="button" data-top>${I("back", 15)} ${T("Début de la leçon", "Lesson start")}</button>
      <button class="btn" type="button" data-frame="9">${T("Terminer la leçon", "Finish lesson")} ${I("check", 17)}</button>`;
      }
      one("#lesson-part-1").hidden = !example;
      one("#lesson-part-2").hidden = n !== 8;
      activity.forEach((el) => (el.hidden = n !== 8));
      if (example) {
        one("#caseNumber").textContent =
          T("Exemple guidé", "Worked example") + " · " + (n - 4) + " / 3";
        many(".basicsBody li").forEach((li, i) => {
          li.hidden = i > n - 5;
          if (i === n - 5) li.setAttribute("aria-current", "step");
          else li.removeAttribute("aria-current");
        });
        const [prev, next] = many("#lesson-part-1 .trailActions button");
        prev.dataset.frame = n === 5 ? 0 : n - 1;
        prev.innerHTML =
          I("back", 16) +
          e(n === 5 ? back : T("Étape précédente", "Previous step"));
        next.dataset.frame = n + 1;
        next.innerHTML =
          e(
            n === 7
              ? T("Passer à la pratique", "Start practicing")
              : T("Suite de l’exemple", "Continue the example") +
                  " · " +
                  (n - 3) +
                  "/3",
          ) + I("arrow", 17);
        one(".otherCase").hidden = n !== 7;
        one(".changeCondition").hidden = n !== 7;
        if (n !== 7) one(".changeCondition").open = false;
      }
      if (initial || keepFocus) return;
      if (n === 6 || n === 7) {
        const current = one(".basicsBody li[aria-current]");
        current.setAttribute("aria-describedby", "caseNumber");
        focusAt(current);
        return;
      }
      const head = one(
        reading
          ? '[data-panel="' + n + '"] h3'
          : technical
            ? ".flowSlot h2"
            : summary
              ? ".courseSummary h2"
              : example
                ? "#basics-title"
                : n === 4
                  ? '[data-panel="4"] h2'
                  : "#activityTitle",
      );
      head.setAttribute(
        "aria-describedby",
        example ? "caseNumber" : "trailCounter",
      );
      focusAt(head, reading ? head : guide);
    }

    one(".conceptNodes").addEventListener("keydown", (ev) => {
      if (
        !ev.target.matches("[data-concept]") ||
        ev.metaKey ||
        ev.altKey ||
        ev.ctrlKey
      )
        return;
      const key = ev.key;
      if (
        ![
          "ArrowLeft",
          "ArrowRight",
          "ArrowUp",
          "ArrowDown",
          "Home",
          "End",
        ].includes(key)
      )
        return;
      ev.preventDefault();
      const delta = ["ArrowLeft", "ArrowUp"].includes(key) ? -1 : 1;
      const dest =
        key === "Home"
          ? 1
          : key === "End"
            ? 3
            : ((+ev.target.dataset.concept - 1 + delta + 3) % 3) + 1;
      show(dest, false, true);
      one('[data-concept="' + dest + '"]').focus();
    });
    function guess(button) {
      const correct = (button.dataset.guess === "true") === primer.truth;
      many("[data-guess]").forEach((b) =>
        b.setAttribute("aria-pressed", b === button),
      );
      const feedback = one("#wordWhy");
      const verdict = correct
        ? T("Bien vu ! ", "Correct! ")
        : primer.truth
          ? T("C’est vrai. ", "It’s true. ")
          : T("C’est faux. ", "It’s false. ");
      feedback.dataset.correct = String(correct);
      feedback.textContent = verdict + primer.why;
      if (!correct)
        feedback.insertAdjacentHTML(
          "beforeend",
          `<button type="button" class="link" data-frame="1">${I("back", 16)} ${T("Reprendre les trois notions", "Review the three concepts")}</button>`,
        );
    }
    guide.addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-frame")) show(+b.dataset.frame);
      else if (b.hasAttribute("data-concept")) show(+b.dataset.concept);
      else if (b.hasAttribute("data-top")) {
        show(1, false, true);
        focusAt(one("#ideaTitle"), guide);
      } else if (b.hasAttribute("data-resume")) show(position);
      else if (
        b.hasAttribute("data-equation") ||
        b.hasAttribute("data-experiment")
      ) {
        const detail = one(
          b.hasAttribute("data-equation") ? ".mathRecall" : ".lessonCode",
        );
        detail.open = true;
        focusAt(detail.querySelector("summary"), detail);
      } else if (b.hasAttribute("data-stream")) {
        show(+b.dataset.stream, false, true);
        show(10);
      } else if (b.hasAttribute("data-decision")) {
        const { items, correct } = Decisions[route],
          ok = +b.dataset.decision === correct;
        many("[data-decision]").forEach((item) =>
          item.setAttribute("aria-pressed", item === b),
        );
        const result = one("#decisionResult");
        result.dataset.correct = String(ok);
        result.textContent =
          (ok
            ? T("Exact. ", "Correct. ")
            : T("Réponse attendue", "Expected answer") +
              " · " +
              items[correct + 1] +
              ". ") + items[3];
      } else if (b.hasAttribute("data-view"))
        show(b.dataset.view === "flow" ? 10 : position);
      else if (b.hasAttribute("data-guess")) guess(b);
    });
    show(position, true);
  }
  function keywords(route) {
    if (!Object.hasOwn(cases, route)) return "";
    const { title, terms } = cases[route],
      { lead, question, points } = Primers[route],
      thread = Threads[route];
    return [
      title,
      ...terms.flat(),
      lead,
      question,
      ...points.flat(),
      thread.question,
      thread.purpose,
      ...thread.links,
      LessonDepth[route].opening,
      ...LessonDepth[route].reason,
      ...Chapters[route].flat(),
      ...(Recall.entries[route]?.copy || []),
      Decisions[route].items[0],
      LessonDepth[route].change,
      ...LessonDepth[route].landmarks,
      ConceptFlow.get(route).essential,
      ConceptFlow.get(route).detail,
      ...ConceptFlow.get(route).captions,
    ].join(" ");
  }
  return { render, mount, keywords, frameName };
})();
