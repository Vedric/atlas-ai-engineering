const $ = (q) => document.querySelector(q),
  main = $("#main"),
  modal = $("#modal"),
  join = (a) => a.join(""),
  e = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  fold = (s) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim(),
  all = (q, fn) => document.querySelectorAll(q).forEach(fn);
const glyph = {
  book: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  lab: "M9 3h6M10 3v7L3.8 19Q3 21 5 21h14q2 0 1.2-2L14 10V3M7 15h10",
  msg: "M9 17H5l-3 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v2M12 10h8a2 2 0 0 1 2 2v10l-3-3h-7a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z",
  library: "M3 4v16M7 4v16M11 4v16M15 5l5 14",
  search: "M20.5 20.5 16 16M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0",
  mark: "M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-5-7 5Z",
  play: "M6 4c0-1 .9-1.6 1.8-1L21 11c.8.5.8 1.5 0 2L7.8 21c-.9.6-1.8 0-1.8-1Z",
  filter:
    "M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13",
  down: "m6 9 6 6 6-6",
  back: "m15 6-6 6 6 6",
  chev: "m9 6 6 6-6 6",
  plus: "M4 12h16M12 4v16",
  close: "M5 5l14 14M19 5 5 19",
  layers: "m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  check: "m4 12 5 5L20 6",
  circle: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
  external: "M13 4h7v7M20 4 9 15M9 5H4v15h15v-5",
  result: "M5 3h14v18H5zM8 8h8M8 12h8M8 16h4",
  flow: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
  chart: "M4 20V4m0 16h17M8 16v-5m5 5V6m5 10V9",
  repeat: "M3 4v6h6M3 10a9 9 0 1 1 2 8",
};
function I(n, w = 20) {
  return `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="${n == "play" ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${n == "play" ? 0 : 1.75}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyph[n]}"/></svg>`;
}
const names = [
    "Parcours",
    "Laboratoires",
    "Entretiens",
    "Lexique",
    "Animations",
  ],
  pages = ["parcours", "labos", "entretiens", "lexique", "animations"],
  navI = ["book", "lab", "msg", "library", "play"],
  colors = [
    "#2a50be",
    "#dc4826",
    "#127662",
    "#773bb0",
    "#b12a5d",
    "#b9550b",
    "#2d54a8",
    "#107568",
    "#394d82",
  ];
const qs = course.flatMap((m, i) =>
    m.qa.map(([q, a], j) => ({
      q,
      a,
      i,
      id: j < 6 ? i * 6 + j : 54 + 2 * i + j - 6,
    })),
  ),
  terms = course
    .flatMap((m, i) =>
      m.defs.map(([t, d, x], j) => ({
        t,
        d,
        x,
        i,
        id: j < 5 ? i * 5 + j : 45 + 2 * i + j - 5,
      })),
    )
    .sort((a, b) => a.t.localeCompare(b.t, "fr"));
const myth = [
  [
    "Le fil d’Ariane",
    "Ariane donne à Thésée un fil pour retrouver la sortie du labyrinthe. Pour vérifier une réponse, pars de chaque affirmation et remonte jusqu’au passage qui la justifie.",
    "Peux-tu retrouver la clause exacte qui justifie le délai annoncé ?",
  ],
  [
    "La balance de Thémis",
    "La balance de Thémis invite à peser les preuves. Une réponse peut être agréable à lire et contenir une affirmation sans fondement. Évalue séparément la clarté, la fidélité aux sources et l’exactitude.",
    "Que vaut un bon score moyen si le modèle invente un chiffre décisif ?",
  ],
  [
    "Les sandales d’Hermès",
    "Hermès porte les messages des dieux. Quand un agent transmet une demande à un outil, vérifie le destinataire, les paramètres et les droits de la personne qui a confié la tâche.",
    "Comment prouver qu’une demande rejouée ne produit qu’un seul remboursement ?",
  ],
  [
    "Le labyrinthe de Dédale",
    "À force de parcourir le même labyrinthe, on peut finir par en mémoriser le chemin. Pour savoir si ton modèle a appris une règle générale, présente des situations qu’il n’a jamais rencontrées.",
    "Quels exemples garderas-tu à l’écart jusqu’au test final ?",
  ],
  [
    "La chouette d’Athéna",
    "La chouette d’Athéna évoque la sagesse. Pour examiner ce qu’un réseau a appris, change un détail de la phrase et observe si sa prédiction évolue dans le sens attendu.",
    "Le modèle comprend-il la différence entre « paiement accepté » et « paiement non accepté » ?",
  ],
  [
    "La lyre d’Apollon",
    "Une lyre s’accorde en réglant la tension de ses cordes. Avec LoRA, on ajuste un petit ensemble de paramètres tout en conservant les poids du modèle de base.",
    "Quel est le rang minimal qui préserve la qualité sur des exemples inédits ?",
  ],
  [
    "Le feu de Prométhée",
    "Le feu que Prométhée apporte aux humains évoque la puissance de calcul. Pour savoir combien de demandes un GPU peut servir, mesure la mémoire occupée et le temps d’attente à plusieurs niveaux de charge.",
    "Le délai vient-il de la file d’attente ou de la génération des tokens ?",
  ],
  [
    "L’égide d’Athéna",
    "L’égide protège Athéna. Pour un agent, la protection se joue à chaque appel d’outil. Le service vérifie que l’utilisateur a bien le droit d’agir sur la ressource demandée.",
    "Quand un droit est révoqué, que deviennent les réponses déjà en cache ?",
  ],
  [
    "Les yeux d’Argos",
    "Selon le mythe, Héra place les yeux d’Argos sur les plumes du paon. Pour comprendre un incident, rassemble plusieurs points de vue en reliant les traces techniques aux résultats obtenus par les utilisateurs.",
    "Que révèlent les tickets rouverts quand toutes les requêtes HTTP réussissent ?",
  ],
];
function emblem(i) {
  let [title, story, prompt] = myth[i];
  popup(
    title,
    `<div class="mythBody"><img src="${art[i]}" alt=""><p>${story}</p><div class="example"><strong>${course[i].title}</strong>${prompt}</div><div class="act"><a href="#module/${i}" class="btn">${I("book", 18)}${location.hash === "#module/" + i ? "Revenir au module" : "Ouvrir le module"}</a><button class="btn soft" data-do="gallery">Voir les emblèmes</button></div></div>`,
  );
}
function gallery() {
  popup(
    "Les emblèmes de l’Olympe",
    `<p>Chaque symbole grec rappelle une idée du cours. Sélectionne une illustration pour découvrir le lien.</p><div class="row gap"><strong>${state.done.length} sur 9</strong><small>Un emblème par test réussi</small></div><div class="mythGrid">${join(myth.map(([title], i) => `<button data-do="emblem:${i}" class="mythCard"><img alt="" src="${art[i]}"><b>${title}</b><small>${course[i].title}</small>${state.done.includes(i) ? `<span class="obtained" aria-label="Obtenu">${I("check", 16)}</span>` : ""}</button>`))}</div>`,
  );
}

let state = { done: [], marks: [], votes: {}, last: null, list: false },
  persistent = true,
  level = "Tous les niveaux",
  topic = -1,
  filter = "Toutes",
  query = "",
  lexQ = "",
  lexTopic = -1,
  active = 0,
  deck = [],
  cursor = 0,
  timer,
  showAnswer = false,
  mode = "browse",
  qid = -1,
  tid = -1;
try {
  Object.assign(state, JSON.parse(localStorage.getItem("atlas-ia-v1") || "{}"));
} catch {
  persistent = false;
}
function save() {
  try {
    localStorage.setItem("atlas-ia-v1", JSON.stringify(state));
  } catch {
    persistent = false;
  }
}
function say(s) {
  clearTimeout(timer);
  $("#toast").textContent = s;
  $("#toast").className = "toast active";
  timer = setTimeout(() => ($("#toast").className = "toast"), 2100);
}
function iconBtn(n, label, act, cl = "") {
  return `<button type="button" class="square ${cl}" aria-label="${label}" title="${label}" data-do="${act}">${I(n, 22)}</button>`;
}
function selector(id, arr, v, label, ic = false) {
  return `<div class="sel">${ic ? I("filter", 17) : ""}<select aria-label="${label}" id="${id}">${join(arr.map((a) => `<option ${a == v ? "selected" : ""}>${a}</option>`))}</select>${I("down", 16)}</div>`;
}
function buttons(a, val, act) {
  return `<div class="pills">${join(a.map((x, j) => `<button data-do="${act}:${j}" aria-pressed="${x === val}">${x}</button>`))}</div>`;
}
function mark(i) {
  let on = state.marks.includes(i);
  return iconBtn(
    "mark",
    (on ? "Retirer des favoris le module " : "Ajouter aux favoris le module ") +
      course[i].title,
    "mark:" + i,
    "mark " + (on ? "saved" : ""),
  );
}
function logo(k) {
  let [label, src] = logos[k];
  return `<img class="${["ml", "learn"].includes(k) ? "wide" : ""}" src="${src}" alt="${label}" title="${label}">`;
}
function header(p) {
  $("#nav").innerHTML = join(
    [0, 4, 1, 2, 3].map(
      (i) =>
        `<a class="navlink" aria-label="${names[i]}" ${i == p ? 'aria-current="page"' : ""} href="#${pages[i]}">${I(navI[i], 18)}${names[i]}</a>`,
    ),
  );
  $("#right").innerHTML =
    iconBtn("search", "Rechercher (Ctrl ou ⌘ K)", "search") +
    iconBtn(
      "mark",
      "Modules favoris",
      "favorites",
      state.marks.length ? "saved" : "",
    ) +
    `<span class="divider"></span><button aria-label="Ma progression" title="Ma progression" data-do="profile" class="avatar">${I("chart", 20)}</button>`;
}
const levels = [
  "Tous les niveaux",
  "Fondamentaux",
  "Avancé",
  "Expert",
  "À terminer",
  "Terminés",
  "Favoris",
];
function home() {
  let next =
    state.last != null && !state.done.includes(state.last)
      ? state.last
      : course.findIndex((m, i) => !state.done.includes(i));
  main.innerHTML = `<section class="hero"><div class="eyebrow"><svg width="26" height="24" viewBox="0 0 32 30" fill="currentColor" aria-hidden="true"><g id="bough"><path d="M15.7 26.4C7 24.9 2.4 15 7.8 6.6M15.7 26.4l3.6 1.9" stroke="currentColor" stroke-width="1.15" fill="none" stroke-linecap="round"/><path d="M7.1 8.7Q7.9 3.2 13.5 2q-1.6 5-6.4 6.7M5.2 13.7Q1.5 10 4 5q2.9 3 1.2 8.7M5.8 14.5q.7-5.3 6-6.2-2 4.8-6 6.2M6.5 19.7Q1 19 1 13q4.7 2.1 5.5 6.7M7.4 19.7q-1.2-4.8 3.5-7.3.2 4.1-3.5 7.3M11.5 25q-5.7.6-8.3-4.3 5.6-.1 8.3 4.3M12.1 24.5Q8 21 12 16.9q2.2 4.4.1 7.6"/></g><use href="#bough" transform="translate(32 0) scale(-1 1)"/></svg>Carnet de formation</div><h1>AI Engineering</h1><p>Explore le fonctionnement de l’IA et résous des problèmes rencontrés en entreprise.</p>
<div class="facts"><span>${I("layers", 17)}9 modules</span><span>${I("book", 17)}63 notions</span><span>${I("msg", 17)}72 questions</span></div>
<a class="btn" href="${next < 0 ? "#entretiens" : "#module/" + next}">${I("play", 16)}${next < 0 ? "Préparer un entretien" : state.last === null ? "Commencer le parcours" : "Reprendre le parcours"}</a></section>
<div class="quickPaths"><a href="#animations/0">${I("play", 17)}<span>9 animations</span></a><a href="#terrain/0">${I("flow", 19)}<span>9 cas d’entreprise</span></a><a href="#journal">${I("layers", 18)}<span>Journal de bord</span></a></div>
<div class="row sections"><div class="pair"><h2>Modules de formation</h2>${state.done.length ? `<span class="badge">${state.done.length} / 9</span>` : ""}</div>
<div class="rail">${selector("level", levels, level, "Filtrer les modules", true)}<div class="switch">${["grid", "list"].map((x, i) => `<button aria-label="Vue ${i ? "liste" : "grille"}" title="Vue ${i ? "liste" : "grille"}" aria-pressed="${state.list == Boolean(i)}" data-do="layout:${i}">${I(x, 18)}</button>`).join("")}</div></div></div><div id="grid"></div>`;
  tiles();
}
function empty(t, d = "", action = "") {
  return `<div class="empty"><h3>${t}</h3><p>${d}</p>${action}</div>`;
}
function tiles() {
  let list = course
    .map((m, i) => ({ m, i }))
    .filter(
      ({ m, i }) =>
        [
          true,
          m.level == level,
          m.level == level,
          m.level == level,
          !state.done.includes(i),
          state.done.includes(i),
          state.marks.includes(i),
        ][levels.indexOf(level)],
    );
  let grid = $("#grid");
  grid.className = list.length ? "grid" + (state.list ? " list" : "") : "";
  grid.innerHTML = list.length
    ? join(
        list.map(
          ({ m, i }) =>
            `<article class="tile" style="--c:${colors[i]}"><div class="cover"><img class="tileArt" src="${art[i]}" alt="${myth[i][0]}">${mark(i)}</div><div class="copy"><h3><a href="#module/${i}">${m.title}</a></h3><p>${m.desc}</p></div><div class="by"><div class="logoRow">${join(m.logos.map(logo))}</div>${state.done.includes(i) ? `<span class="icontext done">${I("check", 16)}Terminé</span>` : `<span class="level"><b aria-hidden="true">${[1, 2, 3].map((k) => `<i style="height:${3 + k * 4}px;${k > levels.indexOf(m.level) ? "background:#d7dbde" : ""}"></i>`).join("")}</b>${m.level}</span>`}</div></article>`,
        ),
      )
    : empty(
        "Aucun module dans cette sélection",
        level == "Favoris"
          ? "Utilise le marque-page sur un module pour le retrouver ici."
          : "Essaie un autre filtre.",
        `<button class="btn" data-do="resetHome">Tous les modules</button>`,
      );
}
const labs = [
  "Recherche RAG",
  "Fidélité des réponses",
  "Classification",
  "Mémoire GPU",
  "Décisions d’un agent",
  "Rang LoRA",
];
function refs(m) {
  return join(
    m.refs.map(
      ([t, u]) =>
        `<a class="source" href="${u}" rel="noreferrer" target="_blank">${t} ${I("external", 16)}</a>`,
    ),
  );
}
function definition([t, d, x], open = false) {
  return `<details ${open ? "open" : ""}><summary>${t} ${I("plus")}</summary><div class="ans"><p>${d}</p><div class="example"><strong>En pratique</strong>${x}</div></div></details>`;
}
function moduleView(i) {
  active = i;
  state.last = i;
  save();
  let m = course[i],
    done = state.done.includes(i);
  main.innerHTML = `<div class="row"><a class="link" href="#parcours">${I("back")}Tous les modules</a>${mark(i)}</div><div class="modHero"><img alt="" src="${art[i]}"><div><div class="pair mythMeta"><div class="over">${m.level}</div><button data-do="emblem:${i}" class="emblemLink">${myth[i][0]} ${I("plus", 14)}</button></div><h1>${m.title}</h1><p class="leader">${m.desc}</p></div></div>
<div class="reading"><div class="stack"><div class="jump"><a href="#animations/${i}">${I("play", 18)}<span><small>Animation</small>${scenes[i].title}</span></a><a href="#terrain/${i}">${I("flow", 21)}<span><small>Décision en entreprise</small>${fieldCases[i].title}</span></a></div>
<section class="panel case"><div class="over">Cas pratique</div><h2>${m.story[0]}</h2><p>${m.story[1]}</p><p><strong>Piste de résolution. </strong>${m.story[2]}</p></section>
<section class="panel"><h2>Schéma interactif</h2><p>Sélectionne une étape pour examiner son rôle.</p><div class="steps">${join(m.steps.map(([t], j) => `<button class="step" data-do="step:${j}">${I(["result", "layers", "flow", "check"][j], 23)}${t}</button>`))}</div><div class="legend"><span>${key("#df5624")} Étape sélectionnée</span><span>${key("#b3bfc9")} Ordre du flux</span></div><div id="stepDetail" class="example" aria-live="polite"></div></section>
<h2 class="smH">Les sept notions à retenir</h2><div class="acc">${join(m.defs.map((d, j) => definition(d, j === 0)))}</div>
<section class="panel quiz" id="quiz"><div class="over">Test de compréhension</div><h3>${m.quiz[0]}</h3><div class="gap">${join(m.quiz.slice(1, 4).map((ans, j) => `<button class="opt" aria-pressed="false" data-do="quiz:${j}">${I("circle")}${ans}</button>`))}</div><div aria-live="polite" id="feedback">${done ? nextLesson(i) : ""}</div></section></div>
<aside class="stack"><div class="panel"><h3>Pour t’exercer</h3><div class="act"><a href="#labos/${m.lab}" class="btn">${I("lab", 18)}${labs[m.lab]}</a><a href="#entretiens/${i}" class="btn soft">${I("msg", 18)}8 questions corrigées</a></div><div class="dividerH"></div><button class="link" data-do="toquiz">${I(done ? "check" : "circle", 18)}${done ? "Refaire le test du module" : "Passer le test"}</button></div><div class="panel"><h3>Outils du module</h3><div class="tools">${join(m.logos.map((k) => `<div class="tool">${logo(k)}${logos[k][0]}</div>`))}</div><h3 class="gap">Documentation</h3>${refs(m)}</div></aside></div><div class="postscript"><em>${fieldCases[i].note}</em>${fieldCases[i].reading ? refs({ refs: [fieldCases[i].reading] }) : ""}</div>`;
  step(0);
}
function step(n) {
  all(".step", (b, j) => {
    b.classList.toggle("on", j === n);
    b.setAttribute("aria-pressed", j === n);
  });
  let [t, d] = course[active].steps[n];
  $("#stepDetail").innerHTML = `<strong>${t}</strong>${d}`;
}
function nextLesson(i) {
  let next = Array.from({ length: 9 }, (_, j) => (i + 1 + j) % 9).find(
    (n) => !state.done.includes(n),
  );
  return `<div class="next"><strong class="icontext done">${I("check")}Module validé (${state.done.length} sur 9)</strong><button class="win" data-do="emblem:${i}"><img src="${art[i]}" alt=""><span><small>Emblème obtenu</small><b>${myth[i][0]}</b></span>${I("plus", 18)}</button><a class="btn" href="${next == null ? "#entretiens" : "#module/" + next}">${next == null ? "Préparer un entretien" : "Continuer avec " + course[next].title}</a></div>`;
}
function quiz(j) {
  let q = course[active].quiz,
    ok = +q[4] === j;
  all(".opt", (b, k) => {
    b.classList.toggle("on", k == j);
    b.setAttribute("aria-pressed", k == j);
    b.innerHTML = I(k == j ? "check" : "circle") + q[k + 1];
  });
  if (ok && !state.done.includes(active)) {
    state.done.push(active);
    save();
  }
  $("#feedback").innerHTML =
    `<div class="response ${ok ? "good" : "bad"}"><strong>${ok ? "Bonne réponse. " : "À revoir. "}</strong>${q[5]} ${ok ? "" : "Essaie une autre réponse."}</div>${ok ? nextLesson(active) : ""}`;
}
const intro = (t, d) => `<div class="intro"><h1>${t}</h1><p>${d}</p></div>`,
  field = (id, ph, v) =>
    `<label class="field">${I("search")}<input type="search" autocomplete="off" id="${id}" aria-label="${ph}" placeholder="${ph}" value="${e(v)}"></label>`;
function topicSelect(id, n) {
  let a = ["Tous les modules", ...course.map((m) => m.title)];
  return selector(id, a, a[n + 1], "Thème", true);
}
function lex() {
  main.innerHTML =
    intro(
      "Lexique",
      "63 notions illustrées par des cas d’usage. Ouvre une définition pour la replacer dans son module.",
    ) +
    `<div class="bar">${field("lex", "Rechercher une notion", lexQ)}${topicSelect("lexTopic", lexTopic)}</div><div id="lexItems"></div>`;
  lexItems();
}
function lexItems() {
  let a = terms.filter(
    (t) =>
      (lexTopic < 0 || t.i == lexTopic) &&
      fold([t.t, t.d, t.x].join(" ")).includes(fold(lexQ)),
  );
  $("#lexItems").innerHTML = a.length
    ? `<div class="acc">${join(a.map((t) => definition([t.t, t.d, t.x + `<div class="act"><a class="link" href="#module/${t.i}">${I("book", 18)} ${course[t.i].title}</a></div>`], t.id === tid)))}</div>`
    : empty(
        "Aucune définition trouvée",
        "Essaie un mot plus court ou un autre module.",
      );
}

let filters = ["Toutes", "À travailler", "À revoir", "Acquises"];
function matching() {
  return qs.filter(
    (o) =>
      (topic < 0 || o.i === topic) &&
      (filter == filters[0] ||
        (filter == filters[1] && !state.votes[o.id]) ||
        filter == state.votes[o.id]) &&
      fold(o.q + " " + o.a + " " + course[o.i].title).includes(fold(query)),
  );
}
function voteBtns(o) {
  return `<div class="act">${[2, 3].map((n) => `<button data-do="vote:${o.id}:${n}" class="btn ${state.votes[o.id] === filters[n] ? "" : "soft"}">${I(n == 2 ? "repeat" : "check", 17)}${n === 2 ? "À revoir" : "Acquise"}</button>`).join("")}</div>`;
}
function interviews() {
  mode = "browse";
  main.innerHTML = `<div class="sub">${intro("Entretiens techniques", "72 questions avec des réponses formulées pour l’oral. Filtre les sujets ou entraîne-toi en conditions d’entretien.")}<button class="btn" data-do="start" id="start">${I("play", 16)}Mode entretien</button></div><div class="bar">${field("q", "Chercher une question", query)}${topicSelect("topic", topic)}</div><div id="qItems"></div>`;
  qItems();
}
function qItems() {
  let a = matching();
  $("#start").disabled = !a.length;
  $("#qItems").innerHTML =
    `<div class="row gap">${buttons(filters, filter, "filter")}<span class="muted small" role="status">${a.length} question${a.length == 1 ? "" : "s"}</span></div>` +
    (a.length
      ? `<div class="acc">${join(a.map((o) => `<details id="q${o.id}" ${qid === o.id ? "open" : ""}><summary><span><span class="cat">${course[o.i].title} ${state.votes[o.id] ? " (" + (state.votes[o.id] == "Acquises" ? "Acquise" : "À revoir") + ")" : ""}</span>${o.q}</span>${I("plus")}</summary><div class="ans"><p>${o.a}</p>${voteBtns(o)}</div></details>`))}</div>`
      : empty(
          "Aucune question pour ces filtres",
          "Les questions que tu évalues restent accessibles dans la banque.",
          `<button class="btn" data-do="resetQ">Voir les 72 questions</button>`,
        ));
}
function start(arr) {
  deck = [...arr];
  for (let i = deck.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  cursor = 0;
  mode = "train";
  train();
}
function train() {
  scrollTo(0, 0);
  let o = deck[cursor],
    rev = deck.filter((t) => state.votes[t.id] == "À revoir");
  showAnswer = false;
  main.innerHTML = `<button class="link" data-do="end">${I("back")}Banque de questions</button><div class="trainer panel">${!o ? `<div class="over">Session terminée</div><h2>${deck.length - rev.length} sur ${deck.length} acquise${deck.length - rev.length > 1 ? "s" : ""}</h2><p>${rev.length ? "Reprends les réponses à consolider pendant cette session." : "Tu as marqué toutes les questions de cette série comme acquises."}</p><div class="act">${rev.length ? `<button class="btn" data-do="retry">Revoir les ${rev.length} question${rev.length > 1 ? "s" : ""}</button>` : ""}<button class="btn soft" data-do="end">Terminer</button></div>` : `<div class="row"><span class="badge">${course[o.i].title}</span>${cursor + 1} / ${deck.length}</div><div class="progress gap"><i style="width:${(100 * cursor) / deck.length}%"></i></div><h2>${o.q}</h2><textarea id="draft" placeholder="Ta réponse (facultative, non enregistrée)" aria-label="Ta réponse"></textarea><div id="corr"><button class="btn" data-do="reveal">Voir le corrigé</button></div>`}</div>`;
}
function reveal() {
  let o = deck[cursor];
  showAnswer = true;
  $("#corr").innerHTML =
    `<div class="example"><strong>Proposition de réponse</strong>${o.a}</div><p class="notice">Compare les points clés puis évalue ta réponse pour continuer.</p>${voteBtns(o)}`;
  $("#corr").scrollIntoView({ block: "nearest" });
}
function vote(id, n) {
  state.votes[id] = filters[n];
  save();
  if (mode == "train") {
    cursor++;
    train();
  } else {
    qid = id;
    qItems();
    say(n == 2 ? "Question à revoir" : "Question acquise");
  }
}
function popup(title, body) {
  modal.innerHTML = `<div class="row modalhead"><h2 id="modalName">${title}</h2>${iconBtn("close", "Fermer", "close")}</div><div class="inside">${body}</div>`;
  modal.showModal();
  modal.scrollTop = 0;
}
function favorites() {
  popup(
    "Modules favoris",
    state.marks.length
      ? join(
          state.marks.map(
            (i) =>
              `<div class="pair" style="flex-wrap:nowrap"><a class="hit" href="#module/${i}"><img src="${art[i]}" alt="">${course[i].title}${I("chev")}</a>${mark(i)}</div>`,
          ),
        )
      : empty(
          "Aucun favori",
          "Sélectionne le marque-page d’un module pour le retrouver ici.",
        ),
  );
}
function profile() {
  let n = state.done.length,
    good = Object.values(state.votes).filter((v) => v == filters[3]).length,
    rev = Object.values(state.votes).length - good;
  popup(
    "Ma progression",
    `<div class="progressPanel"><p>Réussis le test de chaque module et évalue tes réponses d’entretien pour enregistrer ta progression.</p>${[
      ["Modules validés", n, 9],
      ["Questions acquises", good, qs.length],
      ["Questions à revoir", rev, qs.length],
    ]
      .map(
        ([l, x, max]) =>
          `<div class="row"><b>${l}</b>${x} / ${max}</div><div class="progress"><i style="width:${(x * 100) / max}%"></i></div>`,
      )
      .join(
        "",
      )}</div><div class="act">${rev ? '<button class="btn" data-do="review">Revoir mes questions</button>' : ""}<button class="btn soft" data-do="gallery">Mes emblèmes (${n}/9)</button><button class="btn soft" data-do="favorites">Mes favoris (${state.marks.length})</button></div><p id="offlineInfo" class="notice">${document.documentElement.dataset.offline || ""}</p><p class="notice">${persistent ? "Progression et favoris restent dans ce navigateur. Ils ne sont pas synchronisés entre appareils." : "Le stockage local est indisponible. Tes choix resteront en mémoire uniquement pendant cette session."}</p>`,
  );
}
function search() {
  popup(
    "Rechercher",
    field("search", "Notion, question ou outil", "") + '<div id="hits"></div>',
  );
  $("#search").focus();
  hits("");
}
function hits(q) {
  let a = fold(q);
  let h = [
    ...course.map((m, i) => [
      m.title,
      "Module",
      "module/" + i,
      m.logos.map((k) => logos[k][0]).join(" "),
    ]),
    ...scenes.map((s, i) => [
      s.title,
      "Animation",
      "animations/" + i,
      course[i].title + " " + s.lead,
    ]),
    ...fieldCases.map((s, i) => [
      s.title,
      "Situation en entreprise",
      "terrain/" + i,
      s.sector + " " + course[i].title,
    ]),
    ...terms.map((t) => [
      t.t,
      "Notion du module " + course[t.i].title,
      "lexique/" + t.id,
      "",
    ]),
    ...labs.map((s, i) => [s, "Laboratoire", "labos/" + i, ""]),
    ...qs.map((o) => [
      o.q,
      "Entretien sur " + course[o.i].title,
      "entretiens/q" + o.id,
      "",
    ]),
  ].filter((v) => fold(v[0] + " " + v[3]).includes(a));
  $("#hits").innerHTML = h.length
    ? join(
        h
          .slice(0, a ? 110 : 9)
          .map(
            (v) =>
              `<a class="hit" href="#${v[2]}"><span><small>${v[1]}</small>${v[0]}</span>${I("chev", 16)}</a>`,
          ),
      )
    : `<p class="gap">Aucun résultat. Essaie « LoRA » ou « rappel ».</p>`;
}
function credits() {
  popup(
    "Sources et crédits",
    `<p>Les cas et données chiffrées sont des exemples pédagogiques. Les niveaux indiquent la difficulté des modules. Ils ne constituent pas une évaluation de tes compétences.</p><div class="gap acc">${join(course.map((m) => `<details><summary>${m.title}${I("plus")}</summary><div class="ans">${refs(m)}</div></details>`))}</div><h3>Logos des technologies</h3><div class="toolbox">${join(Object.keys(logos).map((k) => `<a class="tool" href="${logos[k][2]}" target="_blank" rel="noreferrer">${logo(k)} ${logos[k][0]}</a>`))}</div><p class="notice">Les marques appartiennent à leurs titulaires. Les liens donnent accès aux fichiers d’origine, issus des sites et dépôts des projets, et de leurs profils officiels. Les illustrations ont été créées pour Atlas avec un outil de génération d’images. Les scénarios sont fictifs, les retours publiés sont identifiés et sourcés.</p><details class="gap"><summary>Licences OFL de DM Sans et Fraunces</summary><div class="footText">${e(licenses)}</div></details>`,
  );
}
const key = (k) => `<i class="key" style="--k:${k}"></i>`;
function go(loc) {
  modal.close();
  if (location.hash === "#" + loc) render();
  else location.hash = loc;
}
function render() {
  Theatre.stop();
  if (modal.open) modal.close();
  mode = "browse";
  let [p, n] = (location.hash.slice(1) || "parcours").split("/"),
    t = pages.indexOf(p);
  header(Math.max(0, t));
  window.scrollTo(0, 0);
  if (p === "module" && course[+n]) moduleView(+n);
  else if (t === 4) Theatre.view(scenes[+n] ? +n : 0);
  else if (p === "terrain") fieldView(fieldCases[+n] ? +n : 0);
  else if (p === "journal") journal();
  else if (t === 1) labView(labs[+n] ? +n : 0);
  else if (t === 2) {
    qid =
      n?.startsWith("q") && qs.find((o) => o.id === +n.slice(1))
        ? +n.slice(1)
        : -1;
    topic = course[+n] ? +n : qid >= 0 ? qs.find((o) => o.id === qid).i : -1;
    query = qid >= 0 ? qs.find((o) => o.id === qid).q : "";
    filter = filters[0];
    interviews();
  } else if (t === 3) {
    tid = terms.find((v) => v.id === +n)?.id ?? -1;
    lexQ = terms.find((v) => v.id === tid)?.t || "";
    lexTopic = -1;
    lex();
  } else home();
  document.title =
    (p === "module" && course[+n]
      ? course[+n].title
      : names[t] ||
        (p === "terrain"
          ? "Décisions en entreprise"
          : p === "journal"
            ? "Journal de bord"
            : "Parcours")) + " | Atlas AI Engineering";
  main.focus({ preventScroll: true });
}
modal.onclick = (ev) => {
  if (ev.target === modal) {
    let r = modal.getBoundingClientRect();
    if (
      ev.clientX < r.left ||
      ev.clientY < r.top ||
      ev.clientX > r.right ||
      ev.clientY > r.bottom
    )
      modal.close();
  }
};
document.addEventListener("keydown", (ev) => {
  if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
    ev.preventDefault();
    search();
  }
});
document.addEventListener("click", (ev) => {
  let link = ev.target.closest('a[href^="#"]');
  if (link && link.hash !== "#main" && !ev.ctrlKey && !ev.metaKey) {
    if (modal.open) modal.close();
    if (link.hash === location.hash) {
      ev.preventDefault();
      render();
    }
    return;
  }
  let btn = ev.target.closest("button[data-do]");
  if (!btn) return;
  let [cmd, v, w] = btn.dataset.do.split(":"),
    n = +v;
  switch (cmd) {
    case "close":
      modal.close();
      break;
    case "credits":
      credits();
      break;
    case "profile":
      profile();
      break;
    case "emblem":
      emblem(n);
      break;
    case "gallery":
      gallery();
      break;
    case "search":
      search();
      break;
    case "favorites":
      favorites();
      break;
    case "mark": {
      let had = state.marks.includes(n);
      state.marks = had
        ? state.marks.filter((x) => x != n)
        : [...state.marks, n];
      save();
      if (modal.open) favorites();
      else say(had ? "Module retiré des favoris" : "Module ajouté aux favoris");
      if ($("#grid")) tiles();
      else all("main .mark", (b) => (b.outerHTML = mark(n)));
      $("#right [data-do=favorites]").classList.toggle(
        "saved",
        !!state.marks.length,
      );
      break;
    }
    case "layout":
      state.list = !!n;
      save();
      all(".switch button", (b, j) => b.setAttribute("aria-pressed", j === n));
      tiles();
      break;
    case "resetHome":
      level = levels[0];
      home();
      break;
    case "step":
      step(n);
      break;
    case "quiz":
      quiz(n);
      break;
    case "toquiz":
      $("#quiz").scrollIntoView({ block: "center" });
      break;
    case "filter":
      filter = filters[n];
      qid = -1;
      qItems();
      break;
    case "resetQ":
      go("entretiens");
      break;
    case "start":
      start(matching());
      break;
    case "reveal":
      reveal();
      break;
    case "vote":
      vote(n, +w);
      break;
    case "end":
      qid = -1;
      interviews();
      scrollTo(0, 0);
      break;
    case "review":
      modal.close();
      filter = filters[2];
      topic = -1;
      query = "";
      qid = -1;
      header(2);
      try {
        history.replaceState(null, "", "#entretiens");
      } catch {}
      interviews();
      scrollTo(0, 0);
      break;
    case "retry":
      start(deck.filter((t) => state.votes[t.id] === filters[2]));
      break;
    case "lab":
      go("labos/" + n);
      break;
    case "resetLab":
      labView(active);
      break;
  }
});
document.addEventListener("input", (ev) => {
  let b = ev.target;
  if (b.id == "search") hits(b.value);
  if (b.id == "q") {
    query = b.value;
    qid = -1;
    qItems();
  }
  if (b.id == "lex") {
    lexQ = b.value;
    tid = -1;
    lexItems();
  }
  if (b.closest("#settings")) calc();
});
document.addEventListener("change", (ev) => {
  let b = ev.target;
  if (b.id == "level") {
    level = b.value;
    tiles();
  }
  if (b.id == "topic") {
    topic = b.selectedIndex - 1;
    qid = -1;
    qItems();
  }
  if (b.id == "lexTopic") {
    lexTopic = b.selectedIndex - 1;
    tid = -1;
    lexItems();
  }
  if (b.closest("#settings")) calc();
});
window.addEventListener("hashchange", render);

const scenarios = [
  [
    "Combien de passages conserver ?",
    "Trois documents sur dix contiennent une preuve. Change la profondeur de recherche et le classement pour observer le compromis entre précision et rappel.",
  ],
  [
    "La synthèse est-elle fidèle ?",
    "Le rapport indique 12 M€ de chiffre d’affaires, une hausse de 8 % et une marge stable. La source ne précise ni la cause de la hausse ni les prévisions.",
  ],
  [
    "Quel seuil pour les alertes ?",
    "Sur un jeu fictif de 20 demandes, cinq nécessitent une intervention urgente. Une alerte est émise si le score atteint le seuil choisi.",
  ],
  [
    "La charge tient-elle en mémoire ?",
    "Estime le volume des poids et du cache KV. Le modèle d’exemple utilise 32 couches, 8 têtes KV de dimension 128 et un cache à 2 octets par valeur.",
  ],
  [
    "Comment traiter un remboursement ?",
    "Simule les règles d’une boutique fictive. Au-delà de 100 €, un conseiller doit valider. Toute reprise réutilise la même référence métier.",
  ],
  [
    "Combien de paramètres entraîner ?",
    "Pour une projection carrée de dimension d, compare les d² poids initiaux aux deux matrices de rang r. Ici, toutes les projections choisies ont la même dimension.",
  ],
];
function range(i, t, min, max, step, v, u = "") {
  return `<label class="range"><span class="row"><span>${t}</span><b id="val${i}"></b></span><input type="range" id="r${i}" min="${min}" max="${max}" step="${step}" value="${v}" data-unit="${u}"></label>`;
}
function choose(i, t, opts, j = 0) {
  return `<label class="small">${t}${selector("r" + i, opts, opts[j], t)}</label>`;
}
function labView(i) {
  active = i;
  let settings = [
    () =>
      range(0, "Passages conservés", 1, 10, 1, 4) +
      choose(1, "Classement", ["Recherche initiale", "Après reclassement"]),
    () =>
      choose(0, "Chiffre d’affaires", ["12 M€", "21 M€", "Non mentionné"]) +
      choose(1, "Progression", ["8 %", "18 %", "Non mentionnée"]) +
      choose(2, "Marge", ["Stable", "En hausse", "Non mentionnée"]) +
      choose(
        3,
        "Cause de la hausse",
        ["Aucune attribution", "Marché allemand", "Nouveau produit"],
        1,
      ),
    () =>
      range(0, "Seuil", 0, 100, 5, 50, " %") +
      range(1, "Coût d’une fausse alerte", 1, 20, 1, 4, " €") +
      range(2, "Coût d’un cas manqué", 1, 50, 1, 15, " €"),
    () =>
      range(0, "Paramètres", 1, 70, 1, 8, " Md") +
      choose(1, "Précision des poids", ["4 bits", "8 bits", "16 bits"], 2) +
      range(2, "Tokens par séquence", 512, 16384, 512, 4096) +
      range(3, "Séquences actives", 1, 32, 1, 8) +
      range(4, "Mémoire disponible", 8, 96, 1, 32, " Gio") +
      range(5, "Réserve du moteur", 0, 12, 1, 3, " Gio"),
    () =>
      choose(0, "Accès à la commande", ["Autorisé", "Refusé"]) +
      range(1, "Montant", 10, 500, 10, 150, " €") +
      choose(2, "Décision du conseiller", [
        "En attente",
        "Approuvée",
        "Refusée",
      ]) +
      choose(3, "État de la transaction", [
        "Nouvelle",
        "Déjà exécutée",
        "Statut inconnu",
      ]),
    () =>
      choose(0, "Dimension d", ["1024", "2048", "4096", "8192"], 2) +
      choose(1, "Rang r", ["2", "4", "8", "16", "32", "64", "128"], 2) +
      range(2, "Projections par couche", 1, 4, 1, 2) +
      range(3, "Couches ciblées", 1, 80, 1, 32),
  ];
  main.innerHTML =
    intro(
      "Laboratoires",
      "Six expériences interactives sur données fictives. Les résultats se calculent dans ton navigateur.",
    ) +
    buttons(labs, labs[i], "lab") +
    `<div class="gap panel case"><h2>${scenarios[i][0]}</h2><p>${scenarios[i][1]}</p></div><div class="labgrid"><section class="panel" id="settings"><div class="row"><h3>Paramètres</h3>${iconBtn("repeat", "Réinitialiser le laboratoire", "resetLab")}</div>${settings[i]()}</section><section class="panel calc" id="results" aria-live="polite"></section></div><div class="act">${join(course.map((m, j) => (m.lab === i ? `<a class="btn soft" href="#module/${j}">${I("book", 17)}${m.title}</a>` : "")))}</div>`;
  calc();
}
const fmt = (x, n = 1) =>
    Number(x).toLocaleString("fr-FR", { maximumFractionDigits: n }),
  pct = (x, n = 1) => (Number.isFinite(x) ? fmt(x * 100, n) + " %" : "n.d."),
  stats = (arr) =>
    `<div class="metrics">${join(arr.map(([a, b]) => `<div class="stat"><small>${a}</small><b>${b}</b></div>`))}</div>`,
  legend = (a) =>
    `<div class="legend">${join(a.map(([col, t]) => `<span>${key(col)} ${t}</span>`))}</div>`,
  explain = (t, d) => `<div class="example"><strong>${t}</strong>${d}</div>`,
  bar = (label, value, fraction, c) =>
    `<div class="chartLine"><div class="row"><span>${label}</span><b>${value}</b></div><div class="chartBar"><i style="--k:${c};width:${Math.max(0, Math.min(fraction, 1)) * 100}%"></i></div></div>`,
  green = "#066b58",
  blue = "#315e9d",
  orange = "#d45825";
function calc() {
  let a = [],
    idx = [],
    texts = [],
    html = "";
  all("#settings input,#settings select", (b) => {
    let i = +b.id.slice(1);
    texts[i] = b.value;
    a[i] = +b.value;
    idx[i] = b.selectedIndex;
    if (b.type === "range") {
      $("#val" + i).textContent = fmt(+b.value) + b.dataset.unit;
      b.setAttribute("aria-valuetext", $("#val" + i).textContent);
    }
  });
  if (active === 0) {
    const k = a[0],
      { order, useful, r, rank } = AtlasMetrics.retrieval(k, idx[1] === 1);
    html = `<h2>Passages par rang</h2>${stats([
      ["Précision à " + k, pct(r / k)],
      ["Rappel à " + k, pct(r / 3)],
      ["Rang réciproque à " + k, fmt(rank > k ? 0 : 1 / rank, 2)],
    ])}<div class="blocks">${order.map((n, j) => `<div title="Document ${n}, rang ${j + 1}" class="block ${useful.includes(n) ? (j < k ? "ok" : "miss") : j < k ? "in" : ""}">${n}</div>`).join("")}</div>${legend(
      [
        [green, "Preuve retenue"],
        ["#dce7f1", "Bruit retenu"],
        ["#ededed", "Hors sélection"],
      ],
    )}<p class="notice">Les numéros identifient les documents. Le meilleur rang est à gauche. Un contour pointillé signale une preuve manquée.</p>${explain(r + " preuve" + (r > 1 ? "s" : "") + " sur 3", `La précision vaut ${r}/${k}, le rappel ${r}/3. ${r == 3 ? "Les trois preuves sont présentes. Essaie de réduire k en gardant ce rappel." : "Observe le premier rang auquel les trois preuves sont toutes retenues."} Le MRR serait la moyenne des rangs réciproques sur plusieurs requêtes.`)}`;
  } else if (active === 1) {
    let labels = ["Chiffre d’affaires", "Progression", "Marge", "Cause"],
      rows = labels
        .map((t, i) => [
          t,
          texts[i],
          i === 3 ? idx[i] === 0 : idx[i] === 2,
          i < 3 && idx[i] === 0,
        ])
        .filter((v) => !v[2]),
      n = rows.length,
      h = rows.filter((v) => v[3]).length;
    html = `<h2>Vérification des affirmations</h2>${stats([
      ["Fidélité", pct(h / n)],
      ["Couverture des 3 faits", pct(h / 3)],
    ])}<div class="chart">${rows.map(([t, v, _, good]) => `<div class="response ${good ? "good" : "bad"}"><strong>${t} (${v})</strong><br>${good ? "Confirmé par le rapport" : t === "Cause" ? "Cause non documentée" : "Contredit le rapport"}</div>`).join("")}</div>${explain(n ? `${h} affirmation(s) étayée(s) sur ${n}` : "Aucune affirmation à noter", n ? "La fidélité divise les affirmations justifiées par les affirmations émises. La couverture compte les faits attendus effectivement restitués. Supprime un fait exact pour observer la différence." : "La fidélité reste indéfinie lorsque le dénominateur est nul. Une réponse vide ne reçoit pas automatiquement une note parfaite.")}`;
  } else if (active === 2) {
    const counts = AtlasMetrics.classify,
      [tp, fp, fn, tn] = counts(a[0]),
      cost = (t) => {
        let [, x, y] = counts(t);
        return a[1] * x + a[2] * y;
      },
      best = Array.from({ length: 21 }, (_, j) => 5 * j).sort(
        (a, b) => cost(a) - cost(b),
      )[0];
    html = `<h2>Matrice de confusion</h2>${stats([
      ["Précision", pct(tp / (tp + fp))],
      ["Rappel", pct(tp / 5)],
      ["F1", pct((2 * tp) / (2 * tp + fn + fp))],
      ["Coût", cost(a[0]) + " €"],
    ])}<div class="matrix"><div>Réalité</div><div>Alerte</div><div>Sans alerte</div><div>Urgent</div><div class="yes"><b>${tp}</b>Vrais positifs</div><div class="no"><b>${fn}</b>Faux négatifs</div><div>Ordinaire</div><div class="no"><b>${fp}</b>Faux positifs</div><div class="yes"><b>${tn}</b>Vrais négatifs</div></div>${legend(
      [
        ["#bde3cd", "Classement correct"],
        ["#f5c99d", "Erreur"],
      ],
    )}${thresholdChart(counts, a[0])}${explain("Seuil optimal observé à " + best + " %", `${fp} fausses alertes × ${a[1]} € + ${fn} cas manqués × ${a[2]} € = ${cost(a[0])} €. Le coût minimal par pas de 5 points est ${cost(best)} €. Teste ensuite le seuil sur des données indépendantes. Sans alerte, la précision est indéfinie.`)}`;
  } else if (active === 3) {
    const { weights, kv, total } = AtlasMetrics.memory(
        a[0],
        [4, 8, 16][idx[1]],
        a[2],
        a[3],
        a[5],
      ),
      max = Math.max(total, a[4]),
      left = a[4] - total,
      gb = (n) => fmt(n, 2) + " Gio";
    html = `<h2>Budget mémoire estimé</h2>${stats([
      ["Total", gb(total)],
      ["Capacité", gb(a[4])],
      [left >= 0 ? "Marge" : "Dépassement", gb(Math.abs(left))],
    ])}<div class="chart">${bar("Poids du modèle", gb(weights), weights / max, blue)}${bar("Cache KV", gb(kv), kv / max, green)}${bar("Réserve", gb(a[5]), a[5] / max, orange)}${bar("Total", gb(total), total / max, left > 0 ? green : orange)}${bar("Capacité", gb(a[4]), a[4] / max, "#40505f")}</div>${explain(left > 0 ? "Sous la limite théorique" : "Peu ou pas de marge", `Les poids valent paramètres × bits / 8. Le cache occupe ici 128 Kio par token actif, soit ${fmt(a[2] * a[3])} tokens en tout. Le graphique utilise la même échelle pour toutes les barres.`)}<p class="notice">1 Gio = 2³⁰ octets. Simulation d’inférence sans partage de préfixe. La réserve est une hypothèse pour le moteur, les métadonnées et les buffers. Seul un test réel confirme la capacité.</p>`;
  } else if (active === 4) {
    let steps = [
        ["Identité", idx[0] ? "Refus d’accès" : "Accès autorisé", idx[0] === 0],
        [
          "Transaction",
          [
            "Nouvelle opération",
            "Déjà remboursé, rendre le reçu existant",
            "Vérifier le statut côté paiement",
          ][idx[3]],
          idx[3] === 0,
        ],
        [
          "Politique",
          a[1] <= 100
            ? "Sous le seuil ou à la limite"
            : [
                "Attendre une décision humaine",
                "Approbation enregistrée",
                "Demande refusée",
              ][idx[2]],
          a[1] <= 100 || idx[2] === 1,
        ],
        [
          "Service",
          "Simuler un remboursement de " + a[1] + " € avec une clé stable",
          true,
        ],
      ],
      stop = steps.findIndex((s) => !s[2]);
    html =
      "<h2>Trace de décision</h2>" +
      steps
        .map(
          ([t, d], j) =>
            `<div class="response ${j === stop ? "bad" : stop < 0 || j < stop ? "good" : ""}"><strong>${t}</strong><br>${stop >= 0 && j > stop ? "Non exécuté" : d}</div>`,
        )
        .join("") +
      legend([
        ["#bde3cd", "Validé"],
        ["#f5c99d", "Arrêt du flux"],
        ["#eee", "Ignoré"],
      ]) +
      explain(
        "Décision simulée",
        stop < 0
          ? "Les conditions de cet exercice sont réunies. Aucune transaction réelle n’est lancée."
          : "Le premier contrôle bloquant interrompt la suite. Modifie ses paramètres pour comprendre quelle décision peut être prise.",
      );
  } else {
    const d = a[0],
      r = a[1],
      { num, base, add } = AtlasMetrics.lora(d, r, a[2], a[3]);
    html = `<h2>Paramètres des projections</h2>${stats([
      ["Base gelée", fmt(base / 1e6, 2) + " M"],
      ["Adaptateurs", fmt(add / 1e6, 3) + " M"],
      ["Rapport LoRA / base", pct(add / base, 3)],
    ])}<div class="chart">${bar("Poids de base", fmt(base), 1, blue)}${bar("Poids ajoutés", fmt(add), add / base, orange)}</div>${explain("Deux matrices par projection", `Pour chaque projection, on apprend A de taille ${r} × ${d} et B de taille ${d} × ${r}. Soit ${fmt(2 * d * r)} poids × ${num} projections = ${fmt(add)} paramètres ajoutés. Doubler le rang double ce nombre.`)}<p class="notice">Échelle linéaire commune. M signifie million. Le rapport compare les matrices ciblées uniquement, hors biais et autres couches. Il ne représente ni la mémoire totale ni le gain de qualité.</p>`;
  }
  $("#results").innerHTML = html;
}
render();

function thresholdChart(counts, t) {
  let X = (x) => 50 + x * 3.13,
    Y = (y) => 164 - 146 * y,
    pts = Array.from({ length: 21 }, (_, j) => 5 * j).map((x) => {
      let [a, b] = counts(x);
      return [x, a / (a + b), a / 5];
    });
  let line = (k, col) => {
    let path = pts
        .filter((p) => isFinite(p[k]))
        .map((p) => X(p[0]) + "," + Y(p[k]))
        .join(" "),
      v = pts[t / 5][k];
    return `<polyline fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" points="${path}"/>${isFinite(v) ? `<circle cx="${X(t)}" cy="${Y(v)}" r="5" fill="${col}" stroke="white" stroke-width="1.5"/>` : ""}`;
  };
  return `<div class="plot"><strong>Effet du seuil de décision</strong><svg viewBox="0 0 390 216" role="img" aria-label="Précision et rappel selon le seuil de classification. Les points indiquent le seuil sélectionné."><g font-family="DM, sans-serif" font-size="15" fill="#41586b">${[0, 0.25, 0.5, 0.75, 1].map((y) => `<line x1="50" y1="${Y(y)}" x2="363" y2="${Y(y)}" stroke="#d7dee2"/><text x="42" y="${Y(y) + 5}" text-anchor="end">${100 * y}%</text><text x="${X(y * 100)}" y="185" text-anchor="middle">${y * 100}</text>`).join("")}<text x="206" y="209" text-anchor="middle">Seuil (%)</text></g><line x1="${X(t)}" x2="${X(t)}" y1="10" y2="164" stroke="#455667" stroke-width="2" stroke-dasharray="4 4"/>${line(1, orange)}${line(2, blue)}</svg>${legend(
    [
      [orange, "Précision"],
      [blue, "Rappel"],
      ["#455667", "Seuil choisi"],
    ],
  )}<p class="notice">Mesures tous les 5 points. À 100 %, aucune alerte n’est émise et la précision est indéfinie.</p></div>`;
}
