// Source links are attached to individual features, as support depends on version and provider.
const gatewayTopics = [
  {
    title: tr("Choisir une architecture", "Choose an architecture"),
    topics: [
      {
        url: "https://docs.litellm.ai/docs/python_sdk",
        title: tr("SDK Python", "Python SDK"),
        body: tr(
          "Un SDK est une bibliothèque chargée dans ton processus. completion adapte un appel de chat, acompletion permet de l’attendre sans bloquer une boucle asynchrone. Ce choix suffit souvent à un service Python isolé qui gère déjà ses secrets.",
          "An SDK runs inside your process. completion adapts a chat call and acompletion can be awaited without blocking the async loop. This often suits one Python service that already manages its own secrets.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/routing",
        title: tr("Router embarqué", "Embedded Router"),
        body: tr(
          "Le Router ajoute une politique de sélection à une liste de déploiements. Dans une seule application, tu peux répartir les appels et prévoir une reprise sans déployer de service HTTP supplémentaire. Chaque processus doit tout de même partager l’état nécessaire.",
          "The Router selects from configured deployments. A single app can distribute calls and handle failures without an extra HTTP service. Processes still need to coordinate any shared state.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/architecture",
        title: tr("Proxy partagé", "Shared proxy"),
        body: tr(
          "Trois équipes, deux fournisseurs et plusieurs langages justifient souvent un point d’accès commun. Le proxy authentifie, applique les règles, délègue au Router et collecte l’usage. Il ajoute un saut réseau et une dépendance dont la panne affecte plusieurs équipes.",
          "Three teams, two providers and several languages often warrant a shared endpoint. The proxy authenticates, applies policy, calls the Router and records usage. It adds a network hop and a failure domain shared by several teams.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/configs",
        title: tr("Alias et déploiement", "Alias and deployment"),
        body: tr(
          "model_name est le nom vu par le client. litellm_params.model identifie la cible réelle, par exemple un déploiement Azure. Plusieurs entrées avec le même nom logique forment un groupe. Changer les cibles sans modifier le client exige des tests du contrat de sortie.",
          "model_name is the client-facing name. litellm_params.model identifies the real target, such as an Azure deployment. Entries sharing a logical name form a group. Swapping targets without changing clients requires testing output contracts.",
        ),
      },
    ],
  },
  {
    title: tr("Rendre les clients compatibles", "Connect clients safely"),
    topics: [
      {
        url: "https://docs.litellm.ai/docs/supported_endpoints",
        title: tr("API et capacités", "APIs and capabilities"),
        body: tr(
          "Chat Completions échange des messages. Responses propose un autre contrat de sortie. Les embeddings renvoient des vecteurs. Audio, images, reranking et traitements par lots ont chacun leurs contraintes. Construis une matrice par fournisseur, modèle, API et version avant de promettre la portabilité.",
          "Chat Completions exchanges messages. Responses uses a different output contract. Embeddings return vectors. Audio, images, reranking and batch jobs have distinct constraints. Build a provider, model, API and version matrix before promising portability.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/completion/stream",
        title: tr("Streaming et async", "Streaming and async"),
        body: tr(
          "Le streaming livre des fragments avant la fin. L’asynchrone permet au processus d’attendre plusieurs opérations. Tu peux avoir l’un sans l’autre. Mesure premier fragment utile, fin du flux et déconnexions. Une réponse HTTP ouverte peut encore échouer.",
          "Streaming delivers chunks before completion. Async execution lets one process wait on several operations. Either can work independently. Measure first useful chunk, stream completion and disconnects. An open HTTP response can still fail.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/client_setup/overview",
        title: tr("Claude Code et Codex", "Claude Code and Codex"),
        body: tr(
          "Le client doit connaître la base URL, la clé limitée et les noms de modèles autorisés. Vérifie le protocole attendu, les tool calls et la consommation sur une tâche synthétique. Un IDE peut joindre des fichiers de travail. Applique une politique de données avant de le connecter.",
          "Clients need a base URL, scoped key and allowed model names. Check expected protocol, tool calls and usage on a synthetic task. An IDE may include workspace files. Establish a data policy before connecting it.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/mcp",
        title: tr("MCP et droits métier", "MCP and business permissions"),
        body: tr(
          "La gateway MCP centralise l’accès à des serveurs d’outils. Un API gateway général protège les routes HTTP, une LLM gateway gouverne l’inférence. Ces rôles peuvent coexister. Même si la clé autorise un outil, le service final doit vérifier la ressource et l’action.",
          "An MCP gateway centralizes access to tool servers. A general API gateway protects HTTP routes and an LLM gateway governs inference. These roles can coexist. Even if a key permits a tool, the final service must authorize the resource and action.",
        ),
      },
    ],
  },
  {
    title: tr("Isoler les équipes", "Isolate teams"),
    topics: [
      {
        url: "https://docs.litellm.ai/docs/proxy/virtual_keys",
        title: tr("Virtual keys et équipes", "Virtual keys and teams"),
        body: tr(
          "Crée une identité distincte par application et environnement. Une virtual key peut être rattachée à une équipe avec une liste de modèles et une expiration. La master key administre le proxy. Elle ne doit jamais être distribuée aux clients ni apparaître dans un navigateur public.",
          "Create a separate identity per app and environment. A virtual key can be tied to a team with model restrictions and expiration. The master key administers the proxy. Never distribute it to clients or place it in a public browser.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/secret_managers/overview",
        title: tr("Secrets fournisseur", "Provider secrets"),
        body: tr(
          "Une clé de gateway et une clé du fournisseur ont des fonctions différentes. Le backend présente la première. Le proxy récupère la seconde depuis un secret injecté ou un gestionnaire compatible. Prévois rotation, révocation, accès minimal et vérification après renouvellement.",
          "Gateway and provider keys serve different functions. The backend presents the former. The proxy obtains the latter from an injected secret or supported secret manager. Plan rotation, revocation, least privilege and verification after renewal.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/guardrails/quick_start",
        title: tr("Guardrails", "Guardrails"),
        body: tr(
          "Un contrôle avant appel peut refuser ou masquer des données. Un contrôle après appel peut examiner la réponse. Vérifie quand les fragments sont livrés en streaming. Des données déjà transmises ne peuvent plus être retirées. Mesure faux positifs, latence et comportement si le contrôle tombe.",
          "A pre-call check may block or mask data. A post-call check may inspect output. Verify when streaming chunks reach the client. Delivered content cannot be recalled. Measure false positives, latency and behavior when the check is unavailable.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/admin_ui_sso",
        title: tr("Console et SSO", "Console and SSO"),
        body: tr(
          "Sépare l’accès humain à la console et les appels machine. Associe les groupes de ton fournisseur d’identité à des rôles limités et teste le retrait d’un membre. Vérifie l’édition souscrite pour le SSO, les rôles avancés et les journaux d’audit.",
          "Separate human console access from machine requests. Map identity provider groups to limited roles and test member removal. Check the licensed edition for SSO, advanced roles and audit logging.",
        ),
      },
    ],
  },
  {
    title: tr("Réguler la charge", "Control traffic"),
    topics: [
      {
        url: "https://docs.litellm.ai/docs/proxy/load_balancing",
        title: tr("Répartition de charge", "Load balancing"),
        body: tr(
          "Dans un même groupe, simple-shuffle répartit les requêtes entre cibles éligibles. Une stratégie comme least-busy s’intéresse aux demandes en cours. Une courte question et un long résumé n’ont pas le même poids. Observe tokens, latence et saturation par cible.",
          "Within a group, simple-shuffle distributes requests among eligible targets. A strategy such as least-busy considers in-flight work. A short question and long summary differ in cost. Track tokens, latency and saturation by target.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/rate_limits",
        title: tr("RPM, TPM et concurrence", "RPM, TPM and concurrency"),
        body: tr(
          "RPM borne le nombre de demandes par minute. TPM borne les tokens par minute. La concurrence borne les demandes en vol. Quelques prompts longs peuvent épuiser les TPM avec peu de RPM. Distingue un refus local du proxy d’un refus remonté par le fournisseur.",
          "RPM limits requests per minute, TPM limits tokens per minute and concurrency limits in-flight calls. A few long prompts can exhaust TPM well below the RPM limit. Distinguish local throttling from a provider rejection.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/reliability",
        title: tr(
          "Retry, cooldown et fallback",
          "Retry, cooldown and fallback",
        ),
        body: tr(
          "Un retry relance une tentative. Le cooldown peut écarter temporairement une cible en échec. Un fallback sélectionne un autre groupe selon la configuration. Teste les règles spécifiques aux dépassements de contexte. Une bascule doit respecter les mêmes droits, régions et capacités.",
          "A retry attempts the call again. Cooldown can temporarily exclude a failing deployment. A fallback selects another configured group. Test context-window rules separately. Any failover must preserve permissions, regional policy and required capabilities.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/redis_requirements",
        title: tr("État distribué", "Distributed state"),
        body: tr(
          "Avec plusieurs workers, une limite comptée localement peut être consommée plusieurs fois. Redis partage notamment les compteurs et l’état de routage selon la configuration. PostgreSQL conserve les enregistrements persistants. Simule la perte de chaque dépendance séparément.",
          "With multiple workers a local limit can be spent multiple times. Redis shares counters and routing state according to configuration. PostgreSQL retains persistent records. Test failure of each dependency separately.",
        ),
      },
    ],
  },
  {
    title: tr("Coûts, cache et mesure", "Costs, caching and measurement"),
    topics: [
      {
        url: "https://docs.litellm.ai/docs/proxy/cost_tracking",
        title: tr("Attribution des dépenses", "Spend attribution"),
        body: tr(
          "Pour une tarification linéaire, multiplie séparément tokens entrants et sortants par leurs tarifs puis additionne. Intègre le cache et les modalités spécifiques. Compare les montants à la facture réelle, en particulier pour un alias personnalisé ou un hébergement privé.",
          "For linear pricing multiply input and output tokens by their respective rates and add them. Account for caching and special modalities. Reconcile estimates against invoices, especially for custom aliases or self-hosting.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/budgets",
        title: tr("Budget et période", "Budget period"),
        body: tr(
          "Un budget limite une dépense sur une période alors qu’un débit limite une vitesse. Vérifie son périmètre, sa remise à zéro et les demandes simultanées. La réservation de coût sur les demandes éligibles peut réduire le dépassement. Mesure le comportement sur ta version.",
          "Budgets cap spend over a period while rate limits govern speed. Check scope, resets and concurrent requests. Cost reservation for eligible calls can reduce overshoot. Measure behavior on your version.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/caching",
        title: tr("Cache de réponses", "Response caching"),
        body: tr(
          "Un hit peut renvoyer une sortie antérieure sans nouvelle génération. Vérifie isolation par tenant, droits, version de prompt, index, modèle et durée de validité. Pour des réponses dépendant des droits, désactive le partage si la séparation ne peut être démontrée.",
          "A hit can reuse earlier output without generation. Verify tenant separation, permissions, prompt version, index, model and lifetime. Disable sharing for permission-sensitive data unless separation can be demonstrated.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/completion/prompt_caching",
        title: tr("Préfixes et similarité", "Prefixes and similarity"),
        body: tr(
          "Le prompt caching fournisseur réutilise certains calculs sur un préfixe et peut quand même générer une suite nouvelle. Un cache sémantique rapproche des questions voisines. Un seul numéro de contrat différent peut invalider une réponse proche. Teste ces contre-exemples avant toute activation.",
          "Provider prompt caching reuses prefix computations while still generating new output. Semantic caching matches similar questions. A single changed contract ID can invalidate a close match. Test such counterexamples before enabling it.",
        ),
      },
    ],
  },
  {
    title: tr("Exploiter la plateforme", "Operate the platform"),
    topics: [
      {
        url: "https://docs.litellm.ai/docs/proxy/health",
        title: tr("Sondes et disponibilité", "Probes and availability"),
        body: tr(
          "/health/liveliness surveille le processus. /health/readiness indique son aptitude à servir selon les dépendances contrôlées. /health peut interroger les déploiements et engendrer du trafic facturé. Utilise des sondes distinctes et cadence les tests réels.",
          "/health/liveliness checks the process. /health/readiness reports readiness against checked dependencies. /health can probe deployments and incur billable traffic. Separate probes and schedule real tests carefully.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/prometheus",
        title: tr("Métriques et traces", "Metrics and traces"),
        body: tr(
          "Compte requêtes applicatives, tentatives fournisseur, erreurs, délais et tokens. Lie les événements avec un identifiant de corrélation dans les traces. Évite les identifiants individuels dans Prometheus et désactive la collecte de contenus sensibles dans chaque intégration.",
          "Count application requests, upstream attempts, failures, latency and tokens. Correlate events through trace IDs. Keep individual IDs out of Prometheus and disable sensitive payload capture in each integration.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/lens/prompt-management",
        title: tr("Versionner les prompts", "Version prompts"),
        body: tr(
          "Lorsque Lens est disponible, un prompt publié peut être versionné et associé à des paramètres. Conserve dans chaque évaluation le modèle réel, la version de prompt et le corpus. Une promotion doit prévoir un retour vers la dernière version validée.",
          "When Lens is available a published prompt can be versioned with settings. Preserve actual model, prompt revision and corpus for each evaluation. Plan rollback to the last approved version before promotion.",
        ),
      },
      {
        url: "https://docs.litellm.ai/docs/proxy/configuration/terraform",
        title: tr("Configuration et déploiement", "Configuration and rollout"),
        body: tr(
          "Choisis une source de vérité par ressource entre YAML, console, API de gestion et Terraform. Vérifie les ressources supportées par le provider et protège son état. Déploie d’abord une réplique de test et vérifie clés, métriques, migrations et retour arrière.",
          "Assign one source of truth per resource across YAML, UI, management API and Terraform. Check provider coverage and protect its state. Start with a test replica and verify keys, metrics, migrations and rollback.",
        ),
      },
    ],
  },
];
