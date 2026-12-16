// An episode has six timed shots. The classroom and the export use the same clock.
const Films = (() => {
  const starts = [0, 5, 12, 19, 26, 33],
    duration = 39;
  const ids = [
    "aws",
    "azure",
    "gcp",
    "cosine",
    "grounding",
    "retry",
    "threshold",
    "attention",
    "lora",
    "memory",
    "access",
    "latency",
  ];
  const fr = [
    [
      "AWS · Bedrock",
      "À qui appartient la source ?",
      "Un assistant du client A vient de citer un contrat du client B. Où arrêter la fuite ?",
      "Identité",
      "Le rôle IAM permet à l’application d’interroger Bedrock. L’API vérifie aussi le lecteur et déduit son tenant.",
      "Indexation",
      "Avant la recherche, on associe chaque contrat à son propriétaire. Sans étiquette vérifiée, le document reste à part.",
      "Filtrage",
      "Avec un index compatible, Retrieve filtre sur le tenant A. L’application revérifie les passages avant de former le prompt.",
      "Révocation",
      "Le droit de A vient d’être retiré. Même si la réponse est déjà en cache, la lecture doit être refusée.",
      "Le cache ne donne aucun droit",
      "Vérifie les droits actuels sur chaque source, y compris les citations, avant de rendre la réponse.",
    ],
    [
      "Azure · AI Search",
      "Deux pistes, une clause",
      "La référence CR-42 est exacte, mais la recherche vectorielle lui préfère un autre contrat. Pourquoi ?",
      "Texte",
      "Après filtrage des droits, la recherche textuelle place CR-42 en tête. Le code exact est un bon indice.",
      "Vecteurs",
      "La recherche vectorielle classe CR-24 en premier. CR-42 arrive aussi dans cette liste, au deuxième rang.",
      "Fusion RRF",
      "Avec des poids égaux et k fixé ici à 60, chaque liste apporte 1 divisé par 60 plus le rang.",
      "Classement",
      "CR-42 cumule les deux contributions. Son score d’environ 0,03252 dépasse celui des deux autres clauses.",
      "Un rang, pas une certitude",
      "Le score de fusion dépend des listes. Vérifie le contrat et sa version avant de citer la clause.",
    ],
    [
      "Google Cloud · Gemini",
      "La vague des retries",
      "Cent requêtes reçoivent un HTTP 429. Les relancer toutes en même temps peut recréer le pic.",
      "Premier appel",
      "Chaque point représente une requête. Le service refuse ce lot. Vérifie le quota et la capacité du modèle.",
      "Amplification",
      "Si chaque tentative échoue, deux retries par demande produisent trois vagues de cent appels, soit trois cents au total.",
      "Full jitter",
      "Pour les appels rejouables, tire le délai au hasard dans une fenêtre qui grandit jusqu’à un plafond.",
      "Délai maximal",
      "Ici, il reste 300 ms. Une attente de 410 ms dépasserait déjà le budget. On diffère le lot.",
      "Protéger le trafic interactif",
      "Borne les tentatives et le temps total. Le jitter étale les appels sans créer de capacité.",
    ],
    [
      "RAG · Embeddings",
      "L’angle de la question",
      "« Arrêter mon abonnement » et « résilier mon contrat » ont peu de mots en commun. Comment les rapprocher ?",
      "La requête",
      "Dans cet exemple à deux dimensions, un premier vecteur de longueur un représente la demande du client.",
      "Le passage",
      "Le second vecteur représente une clause du contrat. Il forme un angle de 30 degrés avec la requête.",
      "La projection",
      "Les deux vecteurs sont unitaires. La projection sur le premier axe vaut le cosinus de 30 degrés, environ 0,866.",
      "L’angle droit",
      "Tourne le second vecteur jusqu’à 90 degrés. Sa projection devient nulle, même si sa longueur reste identique.",
      "Proximité ≠ probabilité",
      "Un cosinus élevé signale une proximité dans cet espace. Vérifie les droits et la date du contrat.",
    ],
    [
      "Évaluation · Grounding",
      "Le chiffre de trop",
      "Le rapport donne trois faits. Le résumé en reprend deux. Peut-il être à la fois fidèle et incomplet ?",
      "Le rapport",
      "Ventes de douze millions d’euros, croissance de huit pour cent, marge stable. Voici nos trois faits attendus.",
      "Le résumé",
      "Le résumé reprend les ventes et la croissance. Deux affirmations sur deux sont justifiées, mais il manque la marge.",
      "La couverture",
      "Ajoute la marge. Le résumé couvre maintenant les trois faits et chaque affirmation est appuyée par le rapport.",
      "La cause inventée",
      "Le résumé attribue la croissance à l’Italie. La source ne le dit pas. Trois affirmations sur quatre restent justifiées.",
      "Deux mesures distinctes",
      "Sur ces annotations, la fidélité tombe à 75 % alors que la couverture reste à 100 %.",
    ],
    [
      "Agents · Idempotence",
      "Un seul remboursement",
      "Le paiement a peut-être abouti, mais sa réponse est perdue. Faut-il rejouer l’opération ?",
      "Une intention",
      "Enregistre le montant et la devise avec une clé d’idempotence stable avant le premier appel au prestataire.",
      "La rupture",
      "Le prestataire débite les fonds du marchand. La réponse se perd. Le client observe un timeout, pas le résultat.",
      "Le rapprochement",
      "Retrouve l’opération chez le prestataire. Vérifie son état, sa référence, sa devise, son montant et son destinataire.",
      "La preuve",
      "Le reçu confirme le même remboursement. Rends le reçu existant sans envoyer un deuxième ordre.",
      "Un timeout laisse un doute",
      "Si le résultat reste inconnu, suspends l’action. Avant un retry, vérifie les garanties et la durée de validité de la clé.",
    ],
    [
      "Classification · Coût",
      "Le prix d’une alerte",
      "Vingt dossiers dont cinq urgences. Une fausse alerte coûte 4 €, une urgence manquée coûte 15 €.",
      "Le seuil",
      "Les losanges indiquent les vraies urgences. Au seuil de 50 %, les dossiers à droite du trait, égalité comprise, déclenchent une alerte.",
      "Le bilan",
      "Quatre urgences détectées, six fausses alertes et une urgence manquée. Le coût simulé atteint 39 €.",
      "Un seuil plus élevé",
      "À 70 %, trois fausses alertes subsistent et deux urgences sont manquées. Le coût monte à 42 €.",
      "Un seuil plus bas",
      "À 30 %, les cinq urgences sont repérées. Les neuf fausses alertes coûtent 36 € au total.",
      "Décider avec le métier",
      "Parmi ces trois seuils, 30 % coûte le moins ici. Vérifie ce choix sur un jeu de test indépendant.",
    ],
    [
      "Transformers · Attention",
      "Le poids d’un mot",
      "Comment trois scores deviennent-ils une seule sortie ? Suivons une tête d’attention sur un exemple simplifié.",
      "Les scores",
      "Pour une requête donnée, les trois scores déjà mis à l’échelle sont zéro, deux et un.",
      "Le décalage",
      "Soustrais le maximum avant l’exponentielle. Le softmax reste identique en arithmétique exacte.",
      "La normalisation",
      "Divise chaque exponentielle par leur somme. Le deuxième token reçoit environ 66,5 % du poids.",
      "La somme pondérée",
      "Les valeurs sont ici les scalaires 1, 4 et 2. Multiplie chacune par son poids et additionne sans arrondir.",
      "Une sortie de 3,24 environ",
      "Les poids décrivent ce calcul local. Ils ne suffisent pas à expliquer la décision finale du modèle.",
    ],
    [
      "Fine-tuning · LoRA",
      "Deux matrices suffisent",
      "Plutôt que de modifier toute une projection, LoRA apprend une mise à jour de faible rang.",
      "La base",
      "Cette projection carrée contient 4 096 fois 4 096 poids. La matrice de base reste gelée.",
      "Le premier facteur",
      "Pour le rang huit, A projette les 4 096 dimensions d’entrée dans un espace à huit dimensions.",
      "Le second facteur",
      "B remonte de huit à 4 096 dimensions. Le produit BA a la même forme que la matrice de départ.",
      "Le décompte",
      "A et B réunies ajoutent 65 536 paramètres entraînables pour cette projection, hors biais et autres adaptations.",
      "Le rang a un coût",
      "Passer du rang huit au rang seize double ce nombre. Le gain de qualité se mesure séparément.",
    ],
    [
      "Inférence · KV cache",
      "La treizième séquence",
      "Un GPU dispose de 24 Gio. Pourquoi la douzième séquence tient-elle en mémoire et la suivante échoue-t-elle ?",
      "Les poids",
      "Huit milliards de paramètres, à deux octets chacun, occupent environ 14,90 Gio avant les autres allocations.",
      "La réserve",
      "On réserve ici 3 Gio au moteur. La mémoire réellement disponible dépend de son implémentation.",
      "Le cache",
      "Chaque séquence de 4 096 tokens ajoute ici 0,5 Gio de clés et valeurs. Douze séquences portent le total à 23,90 Gio.",
      "Le dépassement",
      "La treizième porte le total à 24,40 Gio environ. Ce scénario dépasse le budget de 24 Gio.",
      "Une estimation à profiler",
      "Le calcul suppose 32 couches, 8 têtes KV, 128 composantes et deux octets par valeur, sans partage de cache.",
    ],
    [
      "Sécurité · Autorisation",
      "La porte des archives",
      "Une enseignante demande un dossier. Son identité est vérifiée. A-t-elle le droit de le lire ?",
      "L’identité",
      "L’API obtient l’établissement de l’enseignante auprès du service d’identité. Le dossier demandé relève d’Athènes.",
      "Le périmètre",
      "Un dossier de Sparte appartient à un autre établissement. La règle de cette école refuse cet accès.",
      "La décision",
      "Pour le dossier d’Athènes, exige aussi une décision explicite de lecture. Deux champs manquants ne constituent pas une preuve.",
      "La révocation",
      "Le droit est révoqué pendant la session. À la prochaine demande, aucun extrait mémorisé ne doit être restitué.",
      "Refuser en cas de doute",
      "Applique le contrôle côté serveur à chaque lecture. Un bouton masqué ne protège aucune donnée.",
    ],
    [
      "Observabilité · Traces",
      "Le temps invisible",
      "Une requête effectue 900 ms de travail cumulé, mais se termine en 700 ms. Où passent les 200 ms ?",
      "Le départ",
      "La recherche démarre en même temps que le catalogue. Leurs durées sont respectivement de 200 et 300 ms.",
      "La jointure",
      "La génération attend la fin des deux appels. Elle commence donc à 300 ms, puis dure 400 ms.",
      "La mauvaise cible",
      "Accélère la recherche de 200 à 100 ms. Le catalogue reste le plus lent. La réponse arrive toujours à 700 ms.",
      "Le chemin critique",
      "Si la recherche dure 500 ms, elle devient bloquante. Les 400 ms de génération portent le total à 900 ms.",
      "Mesurer le chemin critique",
      "Dans ce scénario, prends le maximum des deux branches, puis ajoute la génération. La somme des durées compte le chevauchement deux fois.",
    ],
  ];

  const en = [
    [
      "AWS · Bedrock",
      "Whose source is it?",
      "Customer A’s assistant cites customer B’s contract. Where should the leak have been stopped?",
      "Identity",
      "The IAM role lets the app query Bedrock. The API also verifies the reader and resolves their tenant.",
      "Indexing",
      "Before search begins, each contract is linked to its owner. Documents without verified labels stay out of the index.",
      "Filtering",
      "On a compatible index, Retrieve filters by tenant A. The app checks each passage again before building the prompt.",
      "Revocation",
      "A’s access has just been revoked. Even if a cached answer exists, the read must be denied.",
      "A cache grants no rights",
      "Check current permissions on every source, including citations, before returning an answer.",
    ],
    [
      "Azure · AI Search",
      "Two paths to a clause",
      "CR-42 is an exact match, but vector search prefers another contract. How can we bring the two rankings together?",
      "Text",
      "After permission filtering, text search places CR-42 first. The exact code is a strong clue.",
      "Vectors",
      "Vector search ranks CR-24 first. CR-42 appears in this list too, in second place.",
      "Reciprocal Rank Fusion",
      "With equal weights and k set to 60 in this example, a list contributes one divided by the sum of 60 and the rank.",
      "Ranking",
      "CR-42 gains from both lists. Its score of about 0.03252 beats the other two clauses.",
      "Rank is not confidence",
      "Fusion scores depend on the input lists. Verify the contract and its version before citing a clause.",
    ],
    [
      "Google Cloud · Gemini",
      "A wave of retries",
      "One hundred requests return HTTP 429. Retrying them together can create another spike.",
      "Initial calls",
      "Each dot is one request. The service turns this batch away. Check the quota and the model’s available capacity.",
      "Amplification",
      "If every attempt fails, two retries per request produce three waves of one hundred calls. That adds up to three hundred.",
      "Full jitter",
      "For retryable calls, draw a random delay from a window that grows up to a cap.",
      "Deadline",
      "Only 300 ms remain. A proposed 410 ms wait would already exceed the budget. Defer the batch.",
      "Protect interactive traffic",
      "Limit both attempts and total time. Jitter spreads calls out without creating more capacity.",
    ],
    [
      "RAG · Embeddings",
      "The angle of a question",
      "“Stop my subscription” and “cancel my contract” share few words. How do we connect them?",
      "The query",
      "In this two-dimensional example a vector of length one represents the customer’s request.",
      "The passage",
      "A second vector represents a contract clause. It forms an angle of 30 degrees with the query.",
      "Projection",
      "Both vectors have unit length. The projection onto the first axis equals the cosine of 30 degrees, about 0.866.",
      "A right angle",
      "Rotate the second vector to 90 degrees. Its projection drops to zero even though its length stays the same.",
      "Similarity ≠ probability",
      "A high cosine indicates proximity in this space. Check access rights and the contract date.",
    ],
    [
      "Evaluation · Grounding",
      "One claim too many",
      "A report contains three facts. The summary mentions two. Can it be faithful and incomplete at the same time?",
      "The report",
      "Twelve million euros in sales, eight percent growth and a stable margin. Those are the three facts we expect.",
      "The summary",
      "The summary reports sales and growth. Both claims are supported, but the margin is missing.",
      "Coverage",
      "Add the margin. The summary now covers all three facts and the report supports every claim.",
      "An invented cause",
      "The summary credits Italy for the growth. The report never said that. Three of four claims remain grounded.",
      "Two separate measures",
      "On this labeled set, faithfulness falls to 75% while coverage remains at 100%.",
    ],
    [
      "Agents · Idempotency",
      "A single refund",
      "A payment may have succeeded but the reply is missing. Should the agent repeat the action?",
      "One intention",
      "Record the amount and currency with a stable idempotency key before the first call to the provider.",
      "The broken link",
      "The provider debits the merchant’s funds. The reply gets lost. All the client sees is a timeout.",
      "Reconciliation",
      "Look up the transaction with the provider. Check status, reference, currency, amount and recipient.",
      "Evidence",
      "The receipt confirms the same refund. Return the existing receipt without issuing another payment.",
      "A timeout leaves uncertainty",
      "If the outcome remains unknown, pause. Check the provider’s guarantees and key lifetime before retrying.",
    ],
    [
      "Classification · Cost",
      "The price of an alert",
      "Five of twenty cases are urgent. Each false alarm costs €4 and each missed emergency costs €15.",
      "The threshold",
      "Diamonds indicate real emergencies. With the threshold set at 50%, cases on or to the right of the line trigger alerts.",
      "The result",
      "Four emergencies caught, six false alarms and one missed emergency. The simulated cost comes to €39.",
      "Raise the threshold",
      "At 70%, three false alarms remain and two emergencies are missed. Cost rises to €42.",
      "Lower the threshold",
      "At 30%, the system catches all five emergencies. The nine false alarms cost €36 in total.",
      "Choose with the business",
      "Of these three thresholds, 30% costs the least here. Validate the choice on an independent test set.",
    ],
    [
      "Transformers · Attention",
      "The weight of a word",
      "How do three scores turn into one output? Follow a single attention head in a small example.",
      "Scores",
      "For one query, the three scaled scores are zero, two and one.",
      "Shift",
      "Subtract the maximum before taking exponentials. In exact arithmetic the softmax stays the same.",
      "Normalize",
      "Divide each exponential by their sum. The second token receives about 66.5% of the weight.",
      "Weighted sum",
      "The values here are the scalars 1, 4 and 2. Multiply each by its weight and add without rounding.",
      "An output near 3.24",
      "The weights describe this local calculation. They cannot explain the model’s final decision on their own.",
    ],
    [
      "Fine-tuning · LoRA",
      "Two small matrices",
      "LoRA learns a low-rank update to a projection while keeping its original weights frozen.",
      "Base weights",
      "This square projection has 4,096 times 4,096 weights. The base matrix remains frozen.",
      "First factor",
      "At rank eight, A maps the 4,096 input dimensions into an eight-dimensional space.",
      "Second factor",
      "B maps eight dimensions back to 4,096. The product BA has the same shape as the original matrix.",
      "The count",
      "Together A and B introduce 65,536 trainable parameters for this projection, excluding biases and other adaptations.",
      "The cost of rank",
      "Raising the rank from eight to sixteen doubles this count. Measure the effect on quality separately.",
    ],
    [
      "Inference · KV cache",
      "The thirteenth sequence",
      "A GPU has 24 GiB. Why does the twelfth sequence fit while the next one fails?",
      "Weights",
      "At two bytes each, eight billion parameters occupy about 14.90 GiB before other allocations.",
      "Headroom",
      "Here we reserve 3 GiB for the runtime. Actual available memory depends on the implementation.",
      "The cache",
      "Each 4,096-token sequence adds 0.5 GiB of keys and values here. Twelve sequences bring the total to 23.90 GiB.",
      "Over budget",
      "The thirteenth sequence raises usage to about 24.40 GiB. That exceeds this 24 GiB budget.",
      "An estimate to profile",
      "The calculation assumes 32 layers, 8 KV heads, 128 components and two bytes per value, with no cache sharing.",
    ],
    [
      "Security · Authorization",
      "The archive door",
      "A teacher requests a record. Her identity is verified. Is she allowed to read it?",
      "Identity",
      "The API obtains the teacher’s school from the identity service. The requested record belongs to Athens.",
      "Scope",
      "A record from Sparta belongs to a different school. The school’s policy denies that request.",
      "Decision",
      "For the Athens file, also require an explicit read grant. Two missing identifiers cannot establish a match.",
      "Revocation",
      "Access is revoked during the session. The next request must not return any cached excerpts.",
      "Deny on uncertainty",
      "Enforce permissions on the server for every read. A hidden button provides no data protection.",
    ],
    [
      "Observability · Traces",
      "The missing time",
      "A request adds up to 900 ms of work but completes in 700 ms. Where did the other 200 ms go?",
      "Start together",
      "Search and catalog calls start at the same time. They take 200 and 300 ms respectively.",
      "Join",
      "Generation waits for both calls. It starts at 300 ms and takes another 400 ms.",
      "The wrong target",
      "Speed up search from 200 to 100 ms. The catalog still takes longer. The answer still arrives at 700 ms.",
      "Critical path",
      "If search takes 500 ms it becomes the bottleneck. Add 400 ms for generation and the total reaches 900 ms.",
      "Time the critical path",
      "Here, take the longer of the two branches, then add generation. Summing all durations double-counts the overlap.",
    ],
  ];
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
  const mix = (x, y, p) => x + (y - x) * p;
  const shot = (time) => starts.reduce((n, t, i) => (time >= t ? i : n), 0);
  const two = (x) => String(x).padStart(2, "0");
  function info(id, english = false) {
    const n = ids.indexOf(id);
    if (n < 0) return null;
    const words = (english ? en : fr)[n];
    return {
      id,
      n,
      category: words[0],
      title: words[1],
      chapters: starts.map((at, i) => ({
        at,
        title: words[i * 2 + 1],
        text: words[i * 2 + 2],
      })),
      route: n < 3 ? "cloud/" + id : "schemas/" + (n - 3),
    };
  }
  const tau = Math.PI * 2;
  const gold = "#ffcf89",
    ivory = "#fff5df",
    mint = "#86edd1",
    salmon = "#ff9b83",
    sky = "#9fd9ff",
    ink = "#0a1e2b",
    pale = "#c4dce4";
  const accent = [
    gold,
    sky,
    mint,
    sky,
    gold,
    salmon,
    mint,
    sky,
    gold,
    salmon,
    mint,
    sky,
  ];
  const motifs = [
    "M-45 -10H45V59H-45Z M-28 -10V-27a28 28 0 0 1 56 0v17 M0 12a5 5 0 1 0 .1 0M0 22v18",
    "M-62 -40Q-20 -50 0 -29Q24 -50 62 -40V42Q24 32 0 53Q-20 32 -62 42Z M0 -29V51M-49 -20l33 6m-33 13 33 6m-33 13 33 6M49 -20l-33 6M49 -1 16 5M49 18l-33 6",
    "M-64 28Q-54 -7 -8 -9L27 -23Q49 -29 64 -47Q60 8 9 10L-27 13 M42 7Q35 30 -9 29L-33 31M16 32Q8 53 -28 50L-42 49M-66 44Q-49 -4 1 -3",
    "M-54 42H58M-54 42L33 -43M17 -43H33V-27M41 27L58 42 41 57M-15 42Q-14 25 -26 15M33 -13V42",
    "M-60 -33H-28L0 -47L28 -33H60L46 -12Q62 33 0 59Q-62 33 -46 -12Z M-40 1a18 18 0 1 0 36 0 18 18 0 1 0-36 0M4 1a18 18 0 1 0 36 0 18 18 0 1 0-36 0M-22 0v3M22 0v3M-7 20 0 33 7 20",
    "M-56 -8A56 56 0 1 1-44 35M-56 -8l19 -17M-56 -8l-11 -24 M-23 0l17 20 33 -39",
    "M0 -58V45M-30 52H30M-55 -35H55M-41 -35 -63 14H-19ZM41 -35 19 14H63ZM-63 14Q-41 50 -19 14M19 14Q41 50 63 14",
    "M-66 0Q0 -82 66 0Q0 82 -66 0Z M-22 0a22 22 0 1 0 44 0 22 22 0 1 0-44 0M0 -49V-64M-38 -37l-12 -14M38 -37l12 -14M0 49v15",
    "M-58 -42H25V41H-58ZM-36 -61H49V22M-39 -24V23H7M-19 -5V5H-8",
    "M-54 -41H54V40H-54ZM-40 -23H40M-40 -4H40M-40 15H40M-38 40V55M-18 40V55M2 40V55M22 40V55M42 40V55",
    "M-58 -14 0 -55 58 -14ZM-53 -4H53M-43 9V42M-15 9V42M15 9V42M43 9V42M-53 53H53M-62 65H62",
    "M-45 -54H45M-45 54H45M-34 -54C-34 7 34 -7 34 54M34 -54C34 7 -34 -7 -34 54M-21 -23H21M-21 42 0 27 21 42Z",
  ];

  function paint(c, episode, seconds, english = false) {
    const { n, category, chapters } = episode,
      time = Math.min(duration, Math.max(0, seconds)),
      j = shot(time);
    const t = time - starts[j],
      end = (starts[j + 1] ?? duration) - time,
      p = ease((t - 0.24) / 2.25),
      a = accent[n];
    const T = (f, b) => (english ? b : f),
      num = (x, d = 0) => x.toFixed(d).replace(".", T(",", "."));
    const save = (fn) => {
      c.save();
      fn();
      c.restore();
    };
    function alpha(k, fn) {
      if (k > 0)
        save(() => {
          c.globalAlpha *= clamp(k);
          fn();
        });
    }
    function path(d, col, w = 2, fill = false) {
      const shape = new Path2D(d);
      if (fill) {
        c.fillStyle = col;
        c.fill(shape);
      } else {
        c.strokeStyle = col;
        c.lineWidth = w;
        c.stroke(shape);
      }
    }
    function line(x, y, r, s, col, w = 2) {
      c.strokeStyle = col;
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(r, s);
      c.stroke();
    }
    function ball(x, y, r, col, w = 0) {
      c.beginPath();
      c.arc(x, y, r, 0, tau);
      if (w) {
        c.lineWidth = w;
        c.strokeStyle = col;
        c.stroke();
      } else {
        c.fillStyle = col;
        c.fill();
      }
    }
    function rect(x, y, w, h, col, r = 0, border = null) {
      if (w < 0.1 || h < 0.1) return;
      c.beginPath();
      if (c.roundRect) c.roundRect(x, y, w, h, Math.min(w / 2, h / 2, r));
      else c.rect(x, y, w, h);
      c.fillStyle = col;
      c.fill();
      if (border) {
        c.lineWidth = 2;
        c.strokeStyle = border;
        c.stroke();
      }
    }
    function text(
      s,
      x,
      y,
      size,
      color = ivory,
      align = "center",
      max = 1100,
      serif = false,
    ) {
      c.fillStyle = color;
      c.textAlign = align;
      c.textBaseline = "middle";
      c.font =
        "700 " +
        size +
        "px " +
        (serif ? "FR,Georgia,serif" : "DM,Arial,sans-serif");
      c.fillText(String(s), x, y, max);
    }
    function gradient(y, h, top, bottom) {
      const g = c.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, top);
      g.addColorStop(1, bottom);
      return g;
    }
    function glow(x, y, r, col) {
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, col);
      g.addColorStop(1, col.slice(0, 7) + "00");
      rect(x - r, y - r, 2 * r, 2 * r, g);
    }
    function star(x, y, r, col) {
      save(() => {
        c.translate(x, y);
        c.scale(r, r);
        path(
          "M0 -1Q.1 -.12 .82 0Q.1 .12 0 1Q-.1 .12 -.82 0Q-.1 -.12 0 -1Z",
          col,
          1,
          true,
        );
      });
    }
    function mark(k, x, y, scale, col) {
      save(() => {
        c.translate(x, y);
        c.scale(scale, scale);
        path(motifs[k], col, 5);
      });
    }
    function pulse(x, y, col, s = 1) {
      glow(x, y, 30 * s, col + "75");
      ball(x, y, 7 * s, col);
      ball(x, y, 3 * s, ivory);
    }
    function dial(x, y, r, col, rotate) {
      save(() => {
        c.translate(x, y);
        c.rotate(rotate);
        ball(0, 0, r, col + "95", 1.3);
        ball(0, 0, r - 20, col + "50", 1);
        ball(0, 0, r + 10, col + "40", 1);
        for (let i = 0; i < 80; i++) {
          c.rotate(tau / 80);
          if (i % 20 === 0) star(0, -r, 15, col);
          else
            line(
              0,
              -r - 3,
              0,
              -r + (i % 5 === 0 ? 13 : 3),
              i % 5 === 0 ? col : col + "88",
              1.8,
            );
        }
      });
    }
    function temple(x, y, s) {
      save(() => {
        c.translate(x, y);
        c.scale(s, s);
        path("M-128 -110 0 -171 128 -110Z", "#b16f51", 1, true);
        path("M-132 -113 0 -177 132 -113L0 -165Z", ivory, 1, true);
        path("M-86 -119 0 -158 86 -119Z", "#583f44", 1, true);
        star(0, -135, 14, gold);
        rect(-119, -111, 238, 12, ivory);
        rect(-116, -99, 232, 7, "#a56650");
        rect(-95, -92, 190, 92, "#362939");
        for (let k = 0; k < 8; k++) {
          const x = k * 30 - 105;
          rect(x - 9, -91, 18, 91, "#ab6a52");
          rect(x - 9, -91, 10, 91, "#ffe3ae");
          rect(x - 3, -88, 2, 86, "#bd8562");
          rect(x - 12, -92, 24, 8, gold);
          rect(x - 12, -6, 24, 8, ivory);
        }
        for (let k = 0; k < 4; k++)
          rect(
            -123 - k * 6,
            k * 6,
            246 + k * 12,
            6,
            k % 2 ? "#9b6150" : "#ffe8b7",
          );
      });
    }
    function skyScene(cover) {
      const night = ["#402d46", "#132d55", "#113c45"][n % 3];
      rect(0, 0, 1280, 540, gradient(0, 540, "#081622", night));
      const x = 949 + Math.cos(time * 0.12 + n) * 16,
        y = 225 + Math.sin(time * 0.12) * 12;
      glow(
        x,
        y,
        485,
        cover ? ["#f48b5177", "#539af686", "#31a79b7d"][n % 3] : a + "1a",
      );
      for (let k = 1; k < 95; k++) {
        const sx = ((k * 251 + n * 121) % 1260) + 10,
          sy = ((k * k * 41) % 387) + 6;
        const rad = 1.5 + Math.sin(k + time * 0.94) * 0.85;
        if (k % 11 === 0) star(sx, sy, rad * 4, gold + "9a");
        else ball(sx, sy, rad * 0.63, "#e8e7d36b");
      }
      if (cover) {
        dial(x, y, 193, gold, time * 0.049);
        ball(
          x,
          y,
          153,
          gradient(
            y - 150,
            310,
            ["#ffdfa1", "#e0eaff", "#d5f8ec"][n % 3],
            ["#f47b4b", "#88bffc", "#6ac1a3"][n % 3],
          ),
        );
        ball(x, y, 139, "#432e3754", 2);
        ball(x, y, 131, "#442f3835", 1);
        mark(n, x, y - 18, 1.22, night);
        for (let k = 0; k < 3; k++) {
          let bx = 650 + k * 48 + 12 * t,
            by = 100 + (k % 2) * 34 + 4 * Math.sin(2 * t + k),
            h = 5 + 3 * Math.sin(4 * t + k);
          path(
            `M${bx - 14} ${by - h}q9 -1 14 ${h}q5 ${-h - 1} 15 ${-h}`,
            ivory,
            2.1,
          );
        }
      }
      for (let k = 0; k < 3; k++) {
        const offset = Math.sin(n + time * 0.12) * [7, 17, 31][k],
          bottom = 425 + k * 40;
        let d = "M-70 540";
        for (let q = -1; q <= 24; q++) {
          const u = q * 59 + offset,
            h =
              bottom -
              (cover ? 1 : 0.5) *
                (49 * Math.sin(q * 0.67 + k * 2) +
                  14 * Math.cos(q * 2.7 + n) +
                  24 * Math.cos(q));
          d += "L" + u + " " + h;
        }
        path(
          d + "L1350 540Z",
          (cover
            ? ["#855967", "#394561", "#153343"]
            : ["#142d40", "#122339", "#0d1d2b"])[k],
          1,
          true,
        );
      }
      if (cover) {
        const dx = 16 * Math.sin(0.28 * time);
        temple(935 + dx, 415, 0.72);
        for (const [u, s] of [
          [789, 0.8],
          [828, 0.53],
          [1051, 0.94],
          [1081, 0.56],
          [1108, 1.21],
          [1140, 0.78],
          [1184, 1.1],
          [1210, 0.7],
        ]) {
          save(() => {
            c.translate(u + dx, 435);
            c.scale(s, s);
            path(
              "M-3 0L-3 -14Q-31 -26 0 -110Q29 -15 3 -14L3 0Z",
              "#0a2230",
              0,
              true,
            );
            path("M0 0L2 -86M2 -30l9 -21", "#608777", 1.8);
          });
        }
        path(
          `M0 490Q275 414 580 462L${799 + dx} 428H1090L1280 407V540H0Z`,
          "#0a1f2c",
          0,
          true,
        );
        for (let i = 0; i < 11; i++) {
          let cx = 930 + dx + Math.sin(i * 0.52) * 40;
          line(
            cx - 32 - i * 5,
            437 + i * 10,
            cx + 22 + i * 6,
            437 + i * 10,
            ["#ffdf95", "#b78b63", "#dfb26c"][i % 3] + "be",
            2.5,
          );
        }
        const shade = c.createLinearGradient(80, 0, 800, 0);
        shade.addColorStop(0, "#071826eb");
        shade.addColorStop(0.7, "#071826ad");
        shade.addColorStop(1, "#07182600");
        rect(0, 0, 815, 540, shade);
      } else rect(0, 0, 1280, 540, "#08182386");
    }
    function plate(x, y, w, h, stroke = a) {
      rect(x - w / 2, y - h / 2, w, h, "#102d40", 15, stroke + "89");
    }
    function label(s, x, y, col = a, size = 33, max = 330) {
      text(s, x, y, size, col, "center", max);
    }
    function row(name, y, col, values, lens) {
      text(name, 72, y, 33, col, "left", 266);
      let offset = 362;
      values.forEach((v, k) => {
        const w = lens[k];
        plate(offset + w / 2, y, w - 12, 65, col);
        label(v, offset + w / 2, y, col, 36, w - 36);
        offset += w;
      });
    }
    function badge(x, y, w, capt, col) {
      rect(x - w / 2, y - 32, w, 64, col, 30);
      text(capt, x, y, 31, ink, "center", w - 22);
    }
    function arrow(x, y, u, v, col) {
      line(x, y, u, v, col, 3);
      save(() => {
        c.translate(u, v);
        c.rotate(Math.atan2(v - y, u - x));
        path("M-14 -8L0 0L-14 8", col, 3);
      });
    }
    function ribbon(x, y, u, v, col, k) {
      const h = (u - x) * 0.48;
      const d = `M${x} ${y}C${x + h} ${y} ${u - h} ${v} ${u} ${v}`;
      path(d, col + "44", 5);
      const q = clamp(k),
        r = 1 - q;
      const xx =
        x * r * r * r +
        3 * (x + h) * q * r * r +
        3 * (u - h) * q * q * r +
        u * q * q * q;
      const yy = mix(y, v, ease(q));
      if (k > 0 && k <= 1) pulse(xx, yy, col);
    }
    function check(x, y, ok, col) {
      ball(x, y, 23, col, 3);
      if (ok) path(`M${x - 11} ${y}l8 8 15 -17`, col, 4);
      else {
        line(x - 9, y - 9, x + 9, y + 9, col, 4);
        line(x - 9, y + 9, x + 9, y - 9, col, 4);
      }
    }
    function gate() {
      const aws = n === 0;
      const tenants = aws
        ? ["A", "B", "?"]
        : [T("Athènes", "Athens"), T("Sparte", "Sparta"), "?"];
      let open = j >= 2 && j < 4;
      for (let i = 0; i < 3; i++) {
        const y = 188 + 110 * i,
          ok = i === 0 && open;
        const col = j === 1 ? sky : ok ? mint : salmon;
        ribbon(326, y, 565, 295, col, (t * 0.48 + 0.67 - i * 0.17) % 1);
        plate(206, y, 240, 84, col);
        mark(1, 140, y, 0.31, col);
        label(tenants[i], 238, y, col, 33, 151);
        if (j > 1) check(369, y, ok, col);
      }
      const col = j === 1 ? gold : open ? mint : salmon;
      dial(655, 295, 91, col, t * 0.17);
      mark(0, 655, 291, 0.76, col);
      label(
        j === 1
          ? T("Identité", "Identity")
          : j === 4
            ? T("Révoqué", "Revoked")
            : aws
              ? "tenant_id = A"
              : "scope + grant",
        655,
        448,
        col,
        31,
        354,
      );
      if (j === 1) {
        ribbon(969, 295, 745, 295, sky, t / 3);
        plate(1080, 295, 240, 140, sky);
        label("API", 1080, 272, ivory, 40);
        label(aws ? "client A" : tenants[0], 1080, 325, sky);
      } else {
        ribbon(748, 295, 945, 295, col, open && j === 3 ? (t * 0.45) % 1 : -1);
        plate(1070, 295, 250, 146, col);
        if (j === 2) {
          text(
            aws ? T("Index", "Index") : T("Périmètre", "Scope"),
            1070,
            267,
            32,
            ivory,
          );
          label(tenants[0], 1070, 323, mint, 39);
        } else if (open) {
          mark(1, 1070, 272, 0.49, mint);
          label(aws ? "Prompt" : T("Lecture", "Read"), 1070, 335, mint);
        } else {
          label(T("Cache", "Cache"), 1070, 270, pale);
          label("0 " + T("extrait", "excerpts"), 1070, 325, salmon, 33);
          check(855, 295, false, salmon);
        }
      }
    }
    function ranking() {
      if (j <= 2) {
        label(T("Rang 1", "Rank 1"), 536, 172, pale, 30);
        label(T("Rang 2", "Rank 2"), 933, 172, pale, 30);
        [
          [T("Texte", "Text"), "CR-42", "CR-12"],
          [T("Vecteurs", "Vectors"), "CR-24", "CR-42"],
        ].forEach(([name, one, two], k) => {
          if (k >= j) return;
          const y = 263 + k * 119;
          text(name, 83, y, 37, ivory, "left");
          [one, two].forEach((code, m) => {
            const q = k === j - 1 ? ease((t - 0.18 - m * 0.48) / 1.1) : 1;
            const x = 536 + m * 397;
            alpha(q, () => {
              let col = code === "CR-42" ? mint : sky;
              plate(x, y + 30 * (1 - q), 319, 86, col);
              label(code, x, y + 30 * (1 - q), col, 43);
            });
          });
        });
        if (j === 2) ribbon(692, 264, 775, 382, mint, (t * 0.55) % 1);
      } else if (j === 3) {
        const x = 258;
        [61, 62].forEach((v, m) => {
          const y = 216 + 164 * m;
          ribbon(
            x + 142,
            y,
            842,
            298,
            m === 0 ? mint : gold,
            ease((t - 0.7 - m * 0.5) / 2.6),
          );
          plate(x, y, 281, 108, m === 0 ? mint : gold);
          label("1 / " + v, x, y, m === 0 ? mint : gold, 46);
        });
        text("CR-42", 1010, 242, 48, ivory);
        alpha(ease((t - 2.8) / 0.8), () =>
          badge(1010, 322, 350, "≈ " + num(1 / 61 + 1 / 62, 5), mint),
        );
        text("1 / (60 + " + T("rang", "rank") + ")", 635, 458, 34, pale);
      } else {
        ["CR-42", "CR-24", "CR-12"].forEach((name, m) => {
          const y = 192 + 103 * m,
            val = [1 / 61 + 1 / 62, 1 / 61, 1 / 62][m],
            col = [mint, sky, gold][m];
          text(name, 80, y, 39, col, "left");
          rect(286, y - 17, 650, 34, "#ffffff15", 10);
          const q = ease((t - m * 0.18) / 2.2);
          rect(286, y - 17, q * val * 19400, 34, col, 10);
          text(num(val, 5), 1190, y, 38, ivory, "right");
        });
      }
    }
    function surge() {
      if (j < 3) {
        const count = j === 1 ? 1 : 3;
        for (let k = 0; k < count; k++) {
          const x = count === 1 ? 610 : 231 + k * 409;
          for (let m = 0; m < 100; m++) {
            const cx = x + ((m % 10) - 4.5) * 22,
              cy = 280 + (Math.floor(m / 10) - 4.5) * 21;
            const q =
              j === 2 && k === 0 ? 1 : ease((t - 0.9 * k - m * 0.009) / 0.85);
            alpha(q, () =>
              ball(cx, cy - 65 * (1 - q), 6.4, q > 0.95 ? salmon : gold),
            );
          }
          label(k ? "Retry " + k : "HTTP 429", x, 437, k ? gold : salmon, 32);
        }
        if (j === 1)
          alpha(p, () => {
            text("100", 927, 262, 76, ivory);
            label(T("requêtes", "requests"), 927, 328, pale);
          });
      } else if (j === 3) {
        const caps = [500, 1000, 2000];
        caps.forEach((cap, k) => {
          const y = 191 + k * 102;
          text("Retry " + (k + 1), 84, y, 33, pale, "left");
          const w = cap * 0.345;
          rect(275, y - 24, w, 48, "#82e5d125", 10, mint + "99");
          for (let i = 0; i < 15; i++) {
            const dest = ((i * 43 + k * 21 + 7) % 101) / 101;
            const q = ease((t - 0.018 * i - 0.45 * k) / 2.2);
            ball(
              283 + (w - 16) * dest * q,
              y + ((i % 3) - 1) * 11,
              4.7,
              i % 3 === 0 ? gold : mint,
            );
          }
          text(cap + " ms", 1190, y, 33, ivory, "right");
        });
        text(
          T(
            "Exemple de fenêtres par tentative",
            "Example delay windows by attempt",
          ),
          640,
          469,
          29,
          pale,
        );
      } else {
        text(T("Temps restant", "Time left"), 110, 184, 30, pale, "left");
        rect(112, 234, 600, 56, mint, 8);
        label("300 ms", 410, 262, ink, 35);
        const q = ease((t - 0.3) / 2.8);
        rect(112, 327, 820 * q, 56, salmon, 8);
        line(712, 171, 712, 420, ivory, 3);
        alpha(q, () => {
          label("410 ms", 410, 355, ink, 35);
          check(1020, 355, false, salmon);
        });
        label(
          T("Attente proposée", "Proposed wait"),
          357,
          442,
          salmon,
          32,
          470,
        );
      }
    }

    function geometry() {
      const X = 284,
        Y = 417,
        r = 279;
      const angle =
        ((j === 1 ? 0 : j === 2 ? 30 * p : j === 3 ? 30 : 30 + 60 * p) * tau) /
        360;
      const x = X + r * Math.cos(angle),
        y = Y - r * Math.sin(angle);
      c.strokeStyle = "#ffffff36";
      c.lineWidth = 2;
      c.beginPath();
      c.arc(X, Y, r, -tau / 4, 0);
      c.stroke();
      line(X, 115, X, Y + 18, pale + "75");
      line(X - 28, Y, 680, Y, sky + "66");
      arrow(X, Y, X + r * (j === 1 ? p : 1), Y, sky);
      ball(X, Y, 7, ivory);
      label(T("Requête", "Query"), 521, 463, sky, 30);
      if (j > 1) {
        c.beginPath();
        c.moveTo(X, Y);
        c.arc(X, Y, 85, -angle, 0);
        c.closePath();
        c.fillStyle = "#ffcc8350";
        c.fill();
        arrow(X, Y, x, y, mint);
        pulse(x, y, mint);
        label(T("Clause", "Clause"), x + 14, y - 37, mint, 31);
        if (j >= 3) {
          save(() => {
            c.setLineDash([6, 7]);
            line(x, y, x, mix(y, Y, j === 3 ? p : 1), gold, 3);
          });
          const v = j === 3 ? ease((t - 1.6) / 1.4) : 1;
          line(X, Y + 3, X + (x - X) * v, Y + 3, gold, 6);
        }
      }
      text(
        j === 1 ? "‖q‖ = 1" : Math.round((angle * 360) / tau) + "°",
        963,
        236,
        76,
        ivory,
      );
      if (j >= 3)
        label("cos θ ≈ " + num(Math.cos(angle), 3), 962, 343, gold, 43, 464);
      else label(j === 1 ? "q = (1, 0)" : "‖d‖ = 1", 962, 337, mint, 39);
    }
    function claims() {
      const items = [
        T("12 M€", "€12M"),
        "+8 %",
        T("Marge stable", "Flat margin"),
        T("Italie ?", "Italy?"),
      ];
      const count = [0, 3, 2, 3, 4][j];
      for (let k = 0; k < 4; k++) {
        if (k === 3 && count < 4) continue;
        const x = 185 + k * 305,
          col = k === 3 ? salmon : k < count ? mint : "#617988";
        const q = ease((t - 0.18 * k) / 0.95);
        alpha(q, () => {
          const y = 254 + 38 * (1 - q);
          plate(x, y, 268, 163, col);
          mark(1, x, y - 37, 0.43, col);
          label(items[k], x, y + 35, col, 35, 222);
          if (k < count) check(x, y + 125, k < 3, col);
        });
      }
      text(
        j === 1
          ? T("3 faits de référence", "3 reference facts")
          : T("Fidélité", "Faithfulness") +
              "   " +
              Math.min(count, 3) +
              " / " +
              count +
              "       ·       " +
              T("Couverture", "Coverage") +
              "   " +
              Math.min(count, 3) +
              " / 3",
        640,
        459,
        36,
        ivory,
      );
    }
    function payment() {
      const x = [194, 640, 1086],
        y = 290;
      const captions = [
        T("Agent", "Agent"),
        T("Registre", "Ledger"),
        T("Prestataire", "Provider"),
      ];
      for (let k = 0; k < 3; k++) {
        const col = [sky, gold, mint][k];
        dial(x[k], y, 91, col, 0.04 * t);
        mark([5, 1, 6][k], x[k], y, 0.67, col);
        label(captions[k], x[k], 445, col, 34);
      }
      const m = j === 1 ? 0 : j === 2 ? 1 : j === 3 ? 1 : 0;
      const q = ease((t - 0.15) / 2.3);
      if (j < 4) arrow(x[m] + 120, y - 23, x[m + 1] - 120, y - 23, gold);
      if (j > 1)
        arrow(
          x[m + 1] - 120,
          y + 22,
          x[m] + 120,
          y + 22,
          j === 2 ? salmon : mint,
        );
      if (j < 4) pulse(x[m] + 120 + q * 206, y - 23, gold);
      if (j > 1) {
        const k = ease((t - (j === 4 ? 0 : 2.55)) / 1.85);
        if (j === 2 && k > 0.5) check(862, y + 22, false, salmon);
        else pulse(x[m + 1] - 120 - k * 206, y + 22, mint);
      }
      label(
        [
          "",
          "order-42   ·   150 EUR",
          "Timeout",
          "order-42   ·   " + T("Vérifier le reçu", "Check receipt"),
          T("Un débit confirmé", "One confirmed debit"),
        ][j],
        640,
        136,
        j === 2 ? salmon : ivory,
        38,
        745,
      );
    }
    function threshold() {
      const m = AtlasMetrics,
        { scores, positives } = m.tickets();
      const cut = [50, 50, 50, 70, 30][j],
        previous = [50, 50, 50, 50, 70][j];
      const v = Math.round(mix(previous, cut, p));
      const [tp, fp, fn] = m.classify(v),
        X = (s) => 280 + 8.8 * s;
      rect(X(v), 171, 1167 - X(v), 181, "#ffca8017", 4);
      [0, 1].forEach((k) => {
        text(
          k ? T("Ordinaires", "Routine") : T("Urgences", "Urgent"),
          64,
          209 + k * 101,
          32,
          ivory,
          "left",
        );
        line(271, 209 + k * 101, 1165, 209 + k * 101, "#ffffff42");
      });
      scores.forEach((s, k) => {
        const u = positives.has(k),
          x = X(s),
          y = (u ? 209 : 310) + (k % 2 ? 7 : -7);
        const good = s >= v === u,
          col = j === 1 ? sky : good ? mint : salmon;
        if (u) path(`M${x} ${y - 13}l13 13 -13 13 -13 -13Z`, col, 1, true);
        else ball(x, y, 10, col);
      });
      line(X(v), 149, X(v), 368, gold, 4);
      label(v + " %", X(v), 126, gold, 32);
      for (let i = 0; i < 5; i++) label(25 * i, X(i * 25), 384, pale, 26);
      text(
        j === 1
          ? T("Alerte si score ≥ 50 %", "Alert when score ≥ 50%")
          : T("Coût", "Cost") +
              "     " +
              fp +
              " × 4 €  +  " +
              fn +
              " × 15 €  =  " +
              (fp * 4 + fn * 15) +
              " €",
        640,
        462,
        39,
        ivory,
      );
    }
    function attention() {
      const w = AtlasMetrics.attention([0, 2, 1], [1, 4, 2]);
      [T("Le", "The"), "train", T("arrive", "arrives")].forEach((word, k) => {
        const col = [sky, gold, mint][k],
          y = 180 + k * 103;
        plate(172, y, 209, 71, col);
        label(word, 172, y, col, 38);
        const val = [0, 2, 1][k];
        const shown =
          j === 1
            ? String(val)
            : j === 2
              ? val + " − 2 = " + (val - 2)
              : num(w.w[k] * 100, 1) + " %";
        label(shown, 450, y, ivory, 37, 310);
        if (j <= 2) {
          const z = j === 1 ? val : val - 2 * p;
          line(820, y - 40, 820, y + 40, pale, 2);
          rect(
            820 + Math.min(0, z * 110),
            y - 13,
            Math.max(3, Math.abs(z * 110)),
            26,
            col,
            5,
          );
          pulse(820 + z * 110, y, col);
        } else {
          const len = 530 * w.w[k] * (j === 3 ? p : 1);
          rect(608, y - 13, 367, 26, "#ffffff1c", 9);
          rect(608, y - 13, len, 26, col, 8);
          if (j === 4) {
            ribbon(987, y, 1068, y, col, (t * 0.56 + 0.2 * k) % 1);
            label("× " + [1, 4, 2][k], 1120, y, col, 39);
          }
        }
      });
      label(
        [
          "",
          T("Scores mis à l’échelle", "Scaled scores"),
          T("Maximum = 2", "Maximum = 2"),
          "softmax   ·   Σ w = 1",
          "Σ wᵢ vᵢ  ≈  " + num(w.out, 3),
        ][j],
        640,
        474,
        ivory,
        36,
        840,
      );
    }
    function lora() {
      const m = AtlasMetrics.lora(4096, 8, 1, 1);
      const matrix = (x, y, w, h, col) => {
        rect(x, y, w, h, col + "35", 3, col);
        for (let i = 1; i < Math.round(w / 19); i++)
          line(x + i * 19, y, x + i * 19, y + h, col + "70", 1.3);
        for (let i = 1; i < Math.round(h / 19); i++)
          line(x, y + i * 19, x + w, y + i * 19, col + "70", 1.3);
      };
      matrix(125, 154, 228, 228, sky);
      label("W", 239, 111, sky, 35);
      label("4096 × 4096", 239, 426, sky, 33);
      if (j > 1) {
        alpha(j === 2 ? p : 1, () => {
          matrix(898, 249, 228, 38, gold);
          label("A", 1012, 170, gold, 39);
          label("8 × 4096", 1012, 426, gold, 33);
        });
      }
      if (j > 2) {
        alpha(j === 3 ? p : 1, () => {
          matrix(619, 154, 38, 228, mint);
          label("B", 638, 111, mint, 35);
          label("4096 × 8", 638, 426, mint, 33);
          label("+", 450, 270, ivory, 56);
          label("×", 777, 270, ivory, 56);
        });
      }
      if (j === 1) text("16 777 216", 803, 266, 72, ivory);
      if (j === 4) text("2 × 4096 × 8 = " + m.add, 640, 497, 34, gold);
    }
    function memory() {
      const model = AtlasMetrics.memory(8, 16, 4096, 12, 3);
      const kv = j < 3 ? 0 : j === 3 ? Math.ceil(12 * p) : 12 + Number(t > 1.3);
      const unit = T(" Gio", " GiB"),
        budget = 24,
        x = 98,
        k = 42;
      const total = model.weights + (j > 1 ? 3 : 0) + kv * 0.5;
      rect(x, 224, 1090, 94, "#ffffff19", 9);
      rect(x, 224, k * model.weights * (j === 1 ? p : 1), 94, sky, 5);
      if (j > 1)
        rect(
          x + model.weights * k,
          224,
          3 * k * (j === 2 ? p : 1),
          94,
          gold,
          5,
        );
      for (let i = 0; i < kv; i++)
        rect(
          x + (model.weights + 3 + i * 0.5) * k,
          224,
          k / 2 - 2,
          94,
          i >= 12 ? salmon : mint,
          3,
        );
      line(x + k * budget, 177, x + k * budget, 365, ivory, 3);
      text("24" + unit, x + k * budget, 143, 32, ivory);
      label(T("Poids", "Weights"), 378, 375, sky, 33);
      if (j > 1) label("+ 3" + unit, 780, 375, gold, 32);
      if (j >= 3) label("KV × " + kv, 971, 375, mint, 31, 171);
      text(
        "≈ " + num(total, 2) + unit,
        640,
        464,
        48,
        total > 24 ? salmon : ivory,
      );
    }
    function latency() {
      const search = Math.round(
        mix([200, 200, 200, 200, 100][j], [200, 200, 200, 100, 500][j], p),
      );
      const m = AtlasMetrics.trace(search);
      const X = (t) => 334 + 0.89 * t;
      for (let k = 0; k < 10; k++) {
        const x = X(100 * k);
        line(x, 133, x, 414, "#b6dce82a", 1.5);
        if (!(k % 2)) label(k * 100, x, 119, pale, 26);
      }
      [
        T("Recherche", "Search"),
        T("Catalogue", "Catalog"),
        T("Génération", "Generation"),
      ].forEach((name, k) => {
        if (j === 1 && k === 2) return;
        const y = k * 96 + 184,
          col = [sky, gold, mint][k],
          start = k === 2 ? m.start : 0,
          len = [search, 300, 400][k];
        const w = 0.89 * len * (j === 1 || (j === 2 && k === 2) ? p : 1);
        text(name, 73, y, 33, ivory, "left", 239);
        rect(X(start), y - 27, w, 54, col, 9);
        if (w > 66) text(len, X(start) + w / 2, y, 30, ink);
      });
      if (j >= 2) line(X(m.start), 142, X(m.start), 414, ivory, 2);
      label(
        j === 1
          ? T("Départ simultané", "Simultaneous start")
          : "max(" + search + ", 300) + 400 = " + m.end + " ms",
        640,
        473,
        ivory,
        38,
        1040,
      );
    }
    c.save();
    c.lineJoin = "round";
    c.lineCap = "round";
    const cover = j === 0 || j === 5;
    skyScene(cover);
    if (cover) {
      const offset = 18 * (1 - ease(t / 1.1));
      text("ATLAS   /   " + two(n + 1), 72, 87, 28, gold, "left");
      line(72, 127, 253, 127, gold, 2);
      star(271, 127, 9, gold);
      text(category.toUpperCase(), 72, 209, 31, a, "left", 657);
      const title = chapters[j].title;
      c.font = "700 72px FR,Georgia,serif";
      let lines = [title];
      if (c.measureText(title).width > 638) {
        const words = title.split(" ");
        let split = 1;
        for (let i = 1; i < words.length; i++)
          if (
            Math.abs(words.slice(0, i).join(" ").length - title.length / 2) <
            Math.abs(words.slice(0, split).join(" ").length - title.length / 2)
          )
            split = i;
        lines = [words.slice(0, split).join(" "), words.slice(split).join(" ")];
      }
      lines.forEach((s, i) =>
        text(
          s,
          72,
          326 + offset + (i - (lines.length - 1) / 2) * 84,
          72,
          ivory,
          "left",
          657,
          true,
        ),
      );
      line(72, 457, 72 + 323 * (0.44 + 0.56 * ease(t / 1.6)), 457, a, 2);
    } else {
      text(chapters[j].title, 69, 67, 46, ivory, "left", 905, true);
      for (let k = 1; k <= 4; k++)
        star(1005 + k * 42, 66, k === j ? 16 : 9, k <= j ? a : "#516477");
      [
        gate,
        ranking,
        surge,
        geometry,
        claims,
        payment,
        threshold,
        attention,
        lora,
        memory,
        gate,
        latency,
      ][n]();
    }
    if (j && t < 0.42)
      rect(0, 0, 1280, 540, "#081926" + twoHex(1 - ease(t / 0.42)));
    if (j < 5 && end < 0.26)
      rect(0, 0, 1280, 540, "#081926" + twoHex(1 - ease(end / 0.26)));
    c.restore();
  }
  function twoHex(n) {
    return Math.round(255 * clamp(n))
      .toString(16)
      .padStart(2, "0");
  }
  // Short, original modal score. Synthesize only after a listener opts in.
  const rate = 24000;
  function score(n) {
    const data = new Float32Array(rate * duration);
    const root = [50, 53, 48, 55, 50, 45][n % 6];
    function note(at, key, length, strength, pad = false) {
      const offset = Math.round(at * rate),
        total = Math.min(Math.floor(length * rate), data.length - offset);
      const step = (tau * 440 * 2 ** ((root + key - 69) / 12)) / rate;
      const fall = Math.exp(-(pad ? 1.8 : 5.5) / (rate * length));
      const attack = Math.round(rate * (pad ? 0.43 : 0.009));
      for (const [h, weight] of pad
        ? [
            [1, 1],
            [2, 0.19],
          ]
        : [
            [1, 1],
            [2, 0.25],
            [3.005, 0.13],
            [4.01, 0.04],
          ]) {
        const sn = Math.sin(step * h),
          cs = Math.cos(step * h);
        let x = 0,
          y = strength * weight;
        for (let i = 0; i < total; i++) {
          data[offset + i] +=
            x * Math.min(1, i / attack, (total - i) / (rate * 0.35));
          const tmp = x;
          x = (x * cs + y * sn) * fall;
          y = (y * cs - tmp * sn) * fall;
        }
      }
    }
    const harmony = [
      [0, 7, 12, 15, 19],
      [0, 7, 14, 15, 22],
      [-4, 3, 12, 15, 19],
      [-2, 5, 10, 14, 17],
      [-5, 2, 10, 14, 19],
      [0, 7, 12, 15, 19],
    ];
    starts.forEach((at, i) => {
      const chord = harmony[i],
        span = (starts[i + 1] ?? duration) - at;
      note(at, chord[0] - 12, span + 0.25, 0.098, true);
      note(at + 0.12, chord[1], span - 0.1, 0.048, true);
      const pattern =
        i === 5
          ? [0, 1, 2, 4, 3, 2]
          : [
              [1, 2, 4, 3, 1, 2],
              [0, 3, 2, 4, 3, 1],
              [2, 4, 3, 1, 2, 3],
            ][(n + i) % 3];
      pattern.forEach((idx, k) =>
        note(
          at + [0, 0.5, 1.25, 2.5, 3, 4][k],
          chord[idx] + (k === 0 ? 12 : 0),
          k === 5 ? 2.8 : 2.1,
          [0.105, 0.076, 0.064, 0.071, 0.044, 0.058][k],
        ),
      );
    });
    return data;
  }
  return { info, paint, ids, starts, duration, shot, score, rate };
})();
