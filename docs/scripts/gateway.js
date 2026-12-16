// Illustrative policy, independent of LiteLLM defaults. No network calls.
const GatewayLab = (() => {
  const T = tr;
  const modes = [
    [
      T("Réponse normale", "Healthy response"),
      T(
        "Le proxy valide la clé, applique les limites et sollicite A. L’application contrôle la réponse avant affichage.",
        "The proxy validates the key, enforces limits and calls A. The app checks the reply before displaying it.",
      ),
    ],
    [
      T("Quota local épuisé", "Local limit reached"),
      T(
        "Le plafond commun de l’équipe est atteint. Aucun appel n’est parti vers Azure. Attends la prochaine fenêtre ou réduis le débit. Changer de cible ne corrige pas cette limite.",
        "The team-wide cap has been reached. No call went to Azure. Wait for the next window or reduce traffic. Changing targets cannot fix this limit.",
      ),
    ],
    [
      T("429 du fournisseur", "Provider 429"),
      T(
        "La cible A manque de capacité. Elle demande une attente de 400 ms. Notre politique réserve aussi 250 ms pour B. Une seconde tentative n’est possible que sur une cible approuvée avec assez de temps.",
        "Deployment A has no capacity and requests a 400 ms wait. Our policy reserves 250 ms for B as well. A second attempt requires an approved target and enough time.",
      ),
    ],
    [
      T("Flux interrompu", "Stream interrupted"),
      T(
        "Des fragments sont déjà visibles. Le client signale que la réponse est incomplète. Une nouvelle génération pourrait répéter ou contredire le début reçu.",
        "Some chunks are already visible. The client flags the response as incomplete. A new generation could repeat or contradict earlier output.",
      ),
    ],
    [
      T("Cache autorisé", "Approved cache hit"),
      T(
        "La même demande publique a une réponse encore valide dans le périmètre autorisé. Le proxy vérifie les droits puis réutilise la sortie sans lancer d’inférence.",
        "This identical public request has valid cached output within the permitted scope. The proxy checks access, then reuses that output without inference.",
      ),
    ],
  ];
  const wait = 400,
    reserve = 250;
  function decide(mode, remaining, approved) {
    if (mode === 1)
      return { hits: 0, path: [0, 1], decision: T("429 local", "Local 429") };
    if (mode === 4)
      return {
        hits: 0,
        path: [0, 1, 2],
        decision: T("Réponse en cache", "Cached response"),
      };
    if (mode === 3)
      return {
        hits: 1,
        path: [0, 1, 3],
        decision: T("Flux incomplet", "Partial stream"),
      };
    if (mode === 2) {
      if (!approved)
        return {
          hits: 1,
          path: [0, 1, 3],
          decision: T(
            "Bascule interdite par la politique de données",
            "Data policy blocks failover",
          ),
        };
      if (remaining < wait + reserve)
        return {
          hits: 1,
          path: [0, 1, 3],
          decision: T(
            "Temps insuffisant pour la bascule",
            "Insufficient time to fail over",
          ),
        };
      return {
        hits: 2,
        path: [0, 1, 3, 4],
        decision: T(
          "Bascule vers la cible approuvée",
          "Route to approved backup",
        ),
      };
    }
    return {
      hits: 1,
      path: [0, 1, 3],
      decision: T("Réponse de la cible principale", "Primary response"),
    };
  }
  const details =
    () => `<section class="gatewayBook"><div class="over">LiteLLM · 6 ${T("chapitres", "chapters")}</div>
<h2>${T("Du premier appel à la production", "From first call to production")}</h2>
<p>${T("Commence par le SDK, puis ajoute chaque composant quand une contrainte le justifie. Chaque chapitre couvre quatre décisions.", "Start with the SDK. Add components when a constraint calls for them. Each chapter explores four decisions.")}</p>
${gatewayTopics.map((part, i) => `<details class="topicGroup"><summary><span>0${i + 1}</span>${part.title}</summary>${part.topics.map((t) => `<article><h3>${t.title}</h3><p>${t.body}</p>${Architecture.ref(t.url, t.title)}</article>`).join("")}</details>`).join("")}
<small><em>${T("* Documentation consultée le 17 décembre 2026. Vérifie la version, l’édition, les intégrations et les conditions du fournisseur. Les options évoluent indépendamment.", "* Documentation checked on December 17, 2026. Confirm your version, edition, integrations and provider terms. Options evolve independently.")}</em></small></section>`;
  const diagram =
    () => `<section class="routerDemo"><div class="over">${T("Architecture partagée · Simulation locale", "Shared architecture · Local simulation")}</div><h2>${T("Où la requête s’arrête-t-elle ?", "Where does the request stop?")}</h2>
<p>${T("Une équipe de support utilise deux déploiements Azure. Choisis une situation et observe les composants sollicités. Les règles et durées sont celles de cet exercice.", "A support team uses two Azure deployments. Pick a situation to see which components participate. Timings and policies belong to this exercise.")}</p>
<div class="branchModes">${modes.map(([n], i) => `<button type="button" aria-controls="routeResult" data-mode="${i}">${n}</button>`).join("")}</div>
<div class="serviceBranch">${[
      ["fastapi", "FastAPI", T("Messages et alias", "Messages and alias")],
      [
        "litellm",
        "LiteLLM",
        T("Clé, limites et Router", "Key, limits and Router"),
      ],
      [null, "Redis", T("Cache de réponses", "Response cache")],
      [
        "azure-ai-search",
        "Azure · A",
        T("Cible principale", "Primary deployment"),
      ],
      [
        "azure-ai-search",
        "Azure · B",
        T("Cible de secours", "Backup deployment"),
      ],
    ]
      .map(
        ([k, name, desc]) =>
          `<div class="branchNode">${k ? Architecture.mark(k) : I("layers", 27)}<b>${name}</b><small>${desc}</small><span></span></div>`,
      )
      .join("")}</div>
<small>${T("Les numéros indiquent l’ordre des appels. Redis représente la lecture du cache de réponses. Des compteurs partagés peuvent aussi utiliser Redis sur les autres chemins. PostgreSQL conserve les clés virtuelles et les enregistrements persistants.", "Numbers show call order. Redis represents response cache access. Other paths may use Redis for shared counters too. PostgreSQL holds virtual keys and persistent records.")}</small>
<div id="backupPolicy" hidden><label for="remainingMs">${T("Temps restant après le 429", "Time left after the 429")} · <output id="timeLeft" for="remainingMs"></output></label><input id="remainingMs" type="range" min="0" max="1500" step="50" value="500">
<label><input id="approvedBackup" type="checkbox" checked> ${T("Région, données et modèle de secours autorisés", "Region, data and backup model are approved")}</label></div>
<div id="routeResult" class="archReadout" role="status"></div>
<small><em>${T("* Aucun appel réseau. La politique de délai simulée est distincte du fichier YAML de l’atelier.", "* No network calls. The simulated deadline policy is separate from the workshop YAML.")}</em></small></section>`;
  function bind() {
    const host = main.querySelector(".routerDemo");
    const modesUI = host.querySelectorAll("[data-mode]"),
      time = host.querySelector("#remainingMs"),
      allow = host.querySelector("#approvedBackup");
    let mode = 0;
    function refresh() {
      const ms = Number(time.value),
        r = decide(mode, ms, allow.checked);
      modesUI.forEach((b, j) => b.setAttribute("aria-pressed", j === mode));
      host.querySelector("#backupPolicy").hidden = mode !== 2;
      host.querySelector("#timeLeft").textContent = ms + " ms";
      host.querySelectorAll(".branchNode").forEach((el, i) => {
        const n = r.path.indexOf(i);
        el.classList.toggle("used", n >= 0);
        el.querySelector("span").textContent =
          n < 0 ? T("Inactif", "Idle") : T("Étape ", "Step ") + (n + 1);
      });
      host.querySelector("#routeResult").innerHTML =
        `<div class="over">${T("Appels au fournisseur", "Provider calls")} · ${r.hits}</div><h3>${r.decision}</h3><p>${modes[mode][1]}</p>${mode === 2 ? `<b>${wait} + ${reserve} = ${wait + reserve} ms · ${T("Marge", "Headroom")} ${ms - wait - reserve} ms</b>` : ""}`;
    }
    modesUI.forEach(
      (b, i) =>
        (b.onclick = () => {
          mode = i;
          refresh();
        }),
    );
    time.oninput = allow.onchange = refresh;
    refresh();
  }
  function exercise() {
    const script = `import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["ATLAS_VIRTUAL_KEY"],
    base_url="http://127.0.0.1:4000/v1",
    max_retries=0, timeout=25.0
)
reply = client.chat.completions.create(
    model="support",
    messages=[{"role":"user","content":"Reply with OK"}]
)
print(reply.choices[0].message.content)`;
    return `<section class="gatewayBook"><h2>${T("Valider une gateway de test", "Validate a test gateway")}</h2><p>${T("Le YAML ci-dessus désigne deux ressources Azure indépendantes. Remplace les noms de déploiement, injecte les variables et une base PostgreSQL de test. Utilise une version vérifiée du proxy. Garde le proxy sur la boucle locale et les secrets hors du dépôt.", "This YAML targets two independent Azure resources. Replace deployment names and inject variables and a test PostgreSQL database. Use a verified proxy release. Keep it on loopback and secrets outside your repository.")}</p>
${Architecture.code("Shell", "litellm --config config.yaml --host 127.0.0.1 --port 4000")}
<p>${T("Dans un autre terminal, vérifie la disponibilité locale. Une réponse 200 indique que le proxy est prêt. En cas de 503, vérifie sa connexion à la base et ses journaux expurgés.", "In another terminal check local readiness. HTTP 200 means the proxy is ready. For a 503 check database connectivity and sanitized logs.")}</p>
${Architecture.code("Shell", "curl -i --max-time 5 http://127.0.0.1:4000/health/readiness")}
<p>${T("Dans la console de test, crée une clé temporaire limitée à support avec un budget adapté. Fournis-la à ATLAS_VIRTUAL_KEY via ton gestionnaire de secrets. L’exemple Python utilise le client openai et peut déclencher une facturation. Une seule couche doit piloter les retries.", "Create a temporary key scoped to support with an appropriate budget in the test console. Supply ATLAS_VIRTUAL_KEY through your secrets manager. This Python example uses the openai client and can incur charges. Keep retries in one layer.")}</p>
${Architecture.code("Python", script)}
<p>${T("Attends une réponse textuelle, puis contrôle la cible réellement appelée et l’usage. Un 401 suggère de vérifier l’identité. Pour un 403, examine les droits sur l’alias. Pour un 429, détermine quelle couche impose la limite. Vérifie les chemins de secours avec des doubles de test avant tout trafic réel. Révoque la clé et arrête le proxy à la fin.", "Expect text, then check the actual deployment and usage. For 401 check identity. For 403 inspect alias permissions. For 429 locate the limiting layer. Test fallback paths with test doubles before live traffic. Revoke the key and stop the proxy afterward.")}</p>
${Architecture.ref("https://docs.litellm.ai/docs/proxy/ui", "Admin UI")} · ${Architecture.ref("https://docs.litellm.ai/docs/proxy/health", "Health checks")}</section>`;
  }
  return { modes, decide, details, diagram, bind, exercise };
})();
