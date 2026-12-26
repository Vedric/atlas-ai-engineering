// An explicit deep link takes precedence over the preference on this device.
const EN = (() => {
  let lang = new URLSearchParams(location.search).get("lang");
  try {
    if (lang === "en" || lang === "fr")
      localStorage.setItem("atlas-language", lang);
    else lang = localStorage.getItem("atlas-language");
  } catch {
    /* Private storage is optional. */
  }
  return lang === "en";
})();
const tr = (fr, en) => (EN ? en : fr);
document.documentElement.lang = tr("fr", "en");
const notes = [
  [
    "Le chevauchement peut faire ressortir la même preuve plusieurs fois. Déduplique les passages avant de mesurer la couverture.",
    "Les encodeurs des requêtes et des documents doivent produire des vecteurs compatibles. La dimension seule ne suffit pas.",
    "Il s’agit ici du RRF sans pondération. La taille des listes candidates et les poids éventuels modifient le résultat.",
    "Un reranker ne peut pas retrouver un passage absent de ses candidats. Mesure d’abord le recall de cette première sélection.",
    "Une relation extraite reste une affirmation à vérifier. Contrôle sa source, sa période de validité et son sens.",
    "Un score de similarité ne donne pas une probabilité calibrée d’exactitude.",
    "Le vecteur nul n’a pas de direction. Traite ce cas avant la division.",
  ],
  [
    "Réserve des exemples au test final. À force d’ajuster le prompt sur tous les cas, tu risques de surestimer les performances.",
    "Fixe la convention pour les requêtes sans document pertinent connu et précise la profondeur de recherche. Pour une requête avec preuve attendue, un échec vaut zéro en rang réciproque.",
    "Une réponse vide ne contient aucune affirmation à évaluer. Suis aussi la fréquence des abstentions.",
    "L’ordre des réponses, leur longueur et le modèle choisi peuvent influer sur le verdict. Fais relire les comparaisons sensibles.",
    "Une moyenne stable peut cacher une régression sur des cas rares. Examine chaque catégorie.",
    "Garde l’unité, le périmètre et la période avec chaque affirmation.",
    "Un fait répété ne compte qu’une fois. Si certains faits pèsent davantage, définis les poids avant le test.",
  ],
  [
    "Une boucle doit avoir une condition de sortie et un budget en temps et en appels.",
    "La conformité au schéma d’un outil ne donne aucun droit. Le service vérifie les permissions de l’appelant.",
    "Un nœud peut être rejoué à la reprise. Protège les opérations effectuées avant l’interruption.",
    "Vérifie la durée de validité et la portée de la clé ainsi que la concordance des paramètres. Le prestataire peut aussi mémoriser une erreur.",
    "Si un paramètre approuvé change, demande une nouvelle validation.",
    "L’absence d’une ligne dans un export différé ne prouve pas l’échec de la transaction.",
    "Conserve un identifiant métier entre les retries, même si les identifiants d’exécution changent.",
  ],
  [
    "Certains labels arrivent tard. Un client récent peut encore être dans la période d’observation.",
    "Même sans variable future, deux lignes du même client peuvent se retrouver de part et d’autre du split.",
    "Des folds aléatoires peuvent mélanger passé et futur. Reproduis les conditions d’usage du modèle.",
    "Annonce la convention retenue si un dénominateur est nul. Le F1 ne tient pas compte des vrais négatifs.",
    "Le biais statistique et les écarts de performance entre populations sont deux questions distinctes. Examine les deux.",
    "Choisis le seuil sur le jeu de validation. Garde le jeu de test à l’écart.",
    "Intègre la capacité de traitement et réévalue le coût si la charge change.",
  ],
  [
    "Le nombre de tokens dépend du tokenizer et du format des messages. Mesure l’entrée finale sérialisée.",
    "La profondeur seule renseigne peu sur la généralisation. Compare le réseau à une baseline.",
    "PyTorch accumule les gradients par défaut. Remets-les à zéro si tu ne souhaites pas les accumuler.",
    "Les poids d’attention seuls ne permettent pas d’attribuer une décision à un mot précis.",
    "Un excès de régularisation peut dégrader les résultats sur les jeux d’entraînement et de validation.",
    "Pour stabiliser le calcul, soustrais le score maximal à tous les scores avant l’exponentielle.",
    "Pour simplifier, l’animation associe un token par mot. Le découpage réel peut être différent.",
  ],
  [
    "Sépare les familles de produits ou les fournisseurs pour éviter de tester sur des quasi-doublons.",
    "Le rang et les modules ciblés influencent la qualité. Compare les configurations avec le même protocole.",
    "Les activations, les adaptateurs et les états de l’optimiseur consomment encore de la mémoire. Calcul et stockage peuvent utiliser des précisions différentes.",
    "Vérifie si les évaluateurs privilégient le ton ou la longueur au détriment de l’exactitude.",
    "On peut retrouver la base gelée. Le comportement peut néanmoins régresser quand l’adaptateur est actif.",
    "Le rang choisi borne le rang effectif de la mise à jour, qui peut être inférieur.",
    "Conserve la version précise du modèle de base, le tokenizer et la configuration nécessaires au chargement de l’adaptateur.",
  ],
  [
    "La file d’attente et le réseau peuvent augmenter la latence perçue indépendamment du calcul.",
    "Précise les bornes de mesure. Avec un seul token en sortie, la moyenne des intervalles suivants est indéfinie.",
    "Le partage de préfixes, les fenêtres glissantes et la quantification du cache modifient l’estimation.",
    "Le débit peut augmenter au prix d’une dégradation du p99 de latence. Rejoue des arrivées réalistes.",
    "Les facteurs d’échelle, les métadonnées, les kernels disponibles et la déquantification influencent la mémoire et le temps de calcul.",
    "Pour ce cache, compte les têtes KV. Leur nombre peut différer du nombre de têtes de requête.",
    "Exprime la capacité, les poids et le cache dans la même unité avant toute addition ou comparaison.",
  ],
  [
    "Le system prompt fait partie du dispositif. Les permissions doivent être imposées en dehors du modèle.",
    "Les identifiants techniques du service doivent préserver les restrictions de l’appelant.",
    "Une session ouverte peut perdre un droit en cours de conversation.",
    "Une clé de cache construite sur la seule question peut mélanger les résultats de plusieurs utilisateurs.",
    "Un identifiant pseudonyme peut encore permettre de retrouver une personne. Limite l’accès et la durée de conservation.",
    "Teste les timeouts, les attributs manquants et les refus explicites.",
    "Prévois un recours clair pour les utilisateurs légitimes tout en maintenant la politique d’accès.",
  ],
  [
    "Des spans parallèles peuvent se chevaucher. La somme de leurs durées surestime alors le temps écoulé.",
    "Définis le périmètre, les exclusions et la gestion des labels tardifs avant de comparer les versions.",
    "Avec zéro succès, le ratio est indéfini. Affiche la dépense totale et le nombre d’échecs.",
    "Une mise en production concomitante donne une piste. Reproduis l’incident ou mène une comparaison contrôlée avant de conclure.",
    "Une moyenne peut masquer un échec grave dans un petit groupe. Définis des conditions d’arrêt pour les cas critiques.",
    "Les files d’attente, les retries et les synchronisations peuvent déplacer le chemin critique.",
    "Évite de compter deux fois le temps des spans enfants inclus dans un span parent.",
  ],
];
if (EN) {
  applyEnglish();
  document.querySelector(".skip").textContent = "Skip to content";
  document.querySelector(".brand").setAttribute("aria-label", "Atlas, home");
  document.querySelector("#nav").setAttribute("aria-label", "Main navigation");
  document.querySelector("footer a").textContent = "Changelog";
  document.querySelector(".mythFoot").textContent = "Emblems of Olympus";
  document.querySelector('footer [data-do="credits"]').textContent =
    "Sources and credits";
  document.querySelector("meta[name=description]").content =
    "Learn AI engineering in 32 lessons with engineering workshops, worked examples, interactive labs, practice questions and explained solutions, from first principles to production.";
} else {
  course.forEach((m, i) => m.defs.forEach((d, j) => (d[3] = notes[i][j])));
}
