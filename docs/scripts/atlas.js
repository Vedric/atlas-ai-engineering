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
  arrow: "M3 12h17m-6-6 6 6-6 6",
  diagram: "M3 20h18M5 17V9m7 8v-5m7 5V6M4 5l8 3 8-6",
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
    tr("Parcours", "Path"),
    tr("Laboratoires", "Labs"),
    tr("Entretiens", "Interviews"),
    tr("Lexique", "Glossary"),
    tr("Schémas interactifs", "Interactive diagrams"),
  ],
  pages = ["parcours", "labos", "entretiens", "lexique", "schemas"],
  navI = ["book", "lab", "msg", "library", "diagram"],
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
      m.defs.map(([t, d, x, note], j) => ({
        t,
        d,
        x,
        note,
        i,
        id: j < 5 ? i * 5 + j : 45 + 2 * i + j - 5,
      })),
    )
    .sort((a, b) => a.t.localeCompare(b.t, tr("fr", "en")));
const myth = EN
  ? english.map((unit) => unit.myth)
  : [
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
    `<div class="mythBody"><img src="${art[i]}" alt=""><p>${story}</p><div class="example"><strong>${course[i].title}</strong>${prompt}</div><div class="act"><a href="#module/${i}" class="btn">${I("book", 18)}${location.hash === "#module/" + i ? tr("Revenir au module", "Back to module") : tr("Ouvrir le module", "Open module")}</a><button class="btn soft" data-do="gallery">${tr("Voir les emblèmes", "View emblems")}</button></div></div>`,
  );
}
function gallery() {
  popup(
    tr("Les emblèmes de l’Olympe", "Emblems of Olympus"),
    `<p>${tr("Chaque symbole grec rappelle une idée du cours. Sélectionne une illustration pour découvrir le lien.", "Each emblem represents a course concept. Select one to discover its story.")}</p><div class="row gap"><strong>${state.done.length} ${tr("sur 9", "of 9")}</strong><small>${tr("Un emblème par test réussi", "Earn an emblem for every quiz you pass")}</small></div><div class="mythGrid">${join(myth.map(([title], i) => `<button data-do="emblem:${i}" class="mythCard"><img alt="" src="${art[i]}"><b>${title}</b><small>${course[i].title}</small>${state.done.includes(i) ? `<span class="obtained" aria-label="${tr("Obtenu", "Earned")}">${I("check", 16)}</span>` : ""}</button>`))}</div>`,
  );
}

let state = { done: [], marks: [], votes: {}, last: null, list: false },
  persistent = true,
  level = tr("Tous les niveaux", "All levels"),
  topic = -1,
  filter = tr("Toutes", "All"),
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
  const stored = JSON.parse(localStorage.getItem("atlas-ia-v1") || "{}");
  const valid = (i) => Number.isInteger(i) && i >= 0 && i < course.length;
  const ids = (a) =>
    Array.isArray(a) ? Array.from(new Set(a.filter(valid))) : [];
  state.done = ids(stored.done);
  state.marks = ids(stored.marks);
  state.list = stored.list === true;
  if (valid(stored.last)) state.last = stored.last;
  for (const { id } of qs) {
    const value = stored.votes?.[id];
    if (value === "À revoir" || value === "Review")
      state.votes[id] = tr("À revoir", "Review");
    if (value === "Acquises" || value === "Confident")
      state.votes[id] = tr("Acquises", "Confident");
  }
} catch {
  persistent = false;
}
function save() {
  try {
    localStorage.setItem(
      "atlas-ia-v1",
      JSON.stringify({
        ...state,
        votes: Object.fromEntries(
          Object.entries(state.votes).map(([id, v]) => [
            id,
            v === filters[3] ? "Acquises" : "À revoir",
          ]),
        ),
      }),
    );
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
    (on
      ? tr("Retirer des favoris le module ", "Remove bookmark for ")
      : tr("Ajouter aux favoris le module ", "Bookmark module ")) +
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
  const prior = $("#nav [aria-current]")?.getBoundingClientRect();
  const brief = [
    names[0],
    tr("Labos", "Labs"),
    names[2],
    names[3],
    tr("Schémas", "Diagrams"),
  ];
  $("#nav").innerHTML = join(
    [0, 4, 1, 2, 3].map(
      (i) =>
        `<a class="navlink" aria-label="${names[i]}" ${i == p ? 'aria-current="page"' : ""} href="#${pages[i]}">${I(navI[i], 18)}${names[i] === brief[i] ? names[i] : `<span class="longNav">${names[i]}</span><span class="briefNav">${brief[i]}</span>`}</a>`,
    ),
  );
  const current = $("#nav [aria-current]");
  if (prior && current?.animate && !reduced()) {
    const rect = current.getBoundingClientRect();
    const marker = document.createElement("i");
    marker.className = "underline";
    current.append(marker);
    marker.animate(
      [
        {
          transform: `translateX(${prior.left - rect.left}px) scaleX(${prior.width / (rect.width || 1)})`,
        },
        { transform: "none" },
      ],
      { duration: 330, easing: "cubic-bezier(.2,.8,.2,1)" },
    ).onfinish = () => marker.remove();
  }
  $("#right").innerHTML =
    `<a class="language" href="?lang=${tr("en", "fr")}${e(location.hash)}" hreflang="${tr("en", "fr")}" lang="${tr("en", "fr")}" aria-label="${tr("View in English", "Voir en français")}" title="${tr("View in English", "Voir en français")}">${tr("EN", "FR")}</a>` +
    iconBtn(
      "search",
      tr("Rechercher (Ctrl ou ⌘ K)", "Search (Ctrl or ⌘ K)"),
      "search",
    ) +
    iconBtn(
      "mark",
      tr("Modules favoris", "Bookmarks"),
      "favorites",
      state.marks.length ? "saved" : "",
    ) +
    `<span class="divider"></span><button aria-label="${tr("Ma progression", "My progress")}" title="${tr("Ma progression", "My progress")}" data-do="profile" class="avatar">${I("chart", 20)}</button>`;
}
const levels = [
  tr("Tous les niveaux", "All levels"),
  tr("Fondamentaux", "Fundamentals"),
  tr("Avancé", "Advanced"),
  "Expert",
  tr("À terminer", "Incomplete"),
  tr("Terminés", "Completed"),
  tr("Favoris", "Bookmarked"),
];
// Content starts visible. Only animate on entry, then stop observing it.
const reduced = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
let railResize;
const entrances =
  "IntersectionObserver" in window
    ? new IntersectionObserver((entries, watcher) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          watcher.unobserve(entry.target);
          if (reduced() || entry.boundingClientRect.bottom < 0) continue;
          entry.target.style.setProperty(
            "--delay",
            Math.min(3, order++) * 48 + "ms",
          );
          entry.target.classList.add("arrived");
        }
      })
    : null;
function revealOnScroll(root = main) {
  if (!entrances || reduced()) return;
  root
    .querySelectorAll(
      ".guide,.tile,.stack>.panel,.stack>.acc,.report,.player,.predict,.fieldgrid>.panel,.reels a,.labgrid>.panel,.versions a",
    )
    .forEach((el) => entrances.observe(el));
}
function moveTo(el, block = "start") {
  el.scrollIntoView({ block, behavior: reduced() ? "instant" : "smooth" });
}
function sky() {
  return `<svg class="constellation" aria-hidden="true" viewBox="0 0 160 110" fill="none">
    <path stroke="currentColor" opacity=".48" stroke-width=".7" pathLength="1" d="M22 73L50 35L89 49L113 15L138 39L111 88L89 49"/>
    ${[
      [22, 73],
      [50, 35],
      [89, 49],
      [113, 15],
      [138, 39],
      [111, 88],
    ]
      .map(
        ([x, y], i) =>
          `<g transform="translate(${x} ${y})"><path fill="currentColor" style="--i:${i}" d="M0 -7L1 -1L6 0L1 1L0 7L-1 1L-6 0L-1 -1Z"/></g>`,
      )
      .join("")}
  </svg>`;
}

// Each miniature describes a different mechanism, with no background timer.
const diagrams = [
  [
    "Similarité cosinus",
    "Cosine similarity",
    "#173e58",
    "M9 85H103M17 85A39 39 0 0 1 95 85M56 34V94",
    "M56 85H95M56 85L79 53.5",
    "M79 54V85",
    79,
    54,
  ],
  [
    "Fidélité aux sources",
    "Grounding in evidence",
    "#15534e",
    "M15 20H68V94H15ZM25 34H58M25 47H52M25 60H45M25 73H40",
    "M71 50A20 20 0 1 1 70.9 50M85 84L101 100",
    "M62 70L68 76L79 64",
    74,
    71,
  ],
  [
    "Idempotence",
    "Idempotency",
    "#703829",
    "M10 28H28Q39 28 39 40V72Q39 84 28 84H10M68 56H98",
    "M10 28H26Q36 28 39 40L42 46Q47 56 60 56H95M10 84H26Q36 84 39 72L42 66Q47 56 60 56",
    "M86 46L96 56L86 66",
    10,
    28,
  ],
  [
    "Seuil de classification",
    "Classification threshold",
    "#2f4569",
    "M14 19V94H103M15 44H102M15 69H102",
    "M23 32L39 49L51 39L65 73L80 57L95 85",
    "M15 58H101",
    65,
    73,
  ],
  [
    "Attention",
    "Attention",
    "#544066",
    "M17 56L80 21M17 56H80M17 56L80 91M83 11V101",
    "M17 56L80 21M17 56H80M17 56L80 91",
    "M82 21H90M82 56H102M82 91H87",
    17,
    56,
  ],
  [
    "Rang LoRA",
    "LoRA rank",
    "#24514b",
    "M12 27H49V84H12ZM23 27V84M36 27V84M12 46H49M12 65H49",
    "M62 28H71V84H62ZM78 28H103V37H78Z",
    "M85 55H97M91 49V61",
    54,
    56,
  ],
  [
    "Mémoire GPU",
    "GPU memory",
    "#6a3d25",
    "M12 25H100V87H12ZM23 17V25M42 17V25M61 17V25M80 17V25M23 87V95M42 87V95M61 87V95M80 87V95",
    "M24 39H86M24 56H72M24 73H52",
    "M82 32V80",
    88,
    73,
  ],
  [
    "Contrôle d’accès",
    "Access control",
    "#253d5e",
    "M55 11L98 28V56Q98 82 55 103Q13 82 13 56V28Z",
    "M55 21L88 34V56Q88 76 55 92Q23 76 23 56V34Z",
    "M40 55L51 66L72 43",
    55,
    21,
  ],
  [
    "Chemin critique",
    "Critical path",
    "#154d50",
    "M13 21V96M35 21V96M56 21V96M78 21V96M100 21V96",
    "M13 30H90M22 48H49M22 65H64M64 82H90",
    "M64 50V90",
    64,
    65,
  ],
];

function preview(i) {
  const [, , , grid, line, accent, x, y] = diagrams[i];
  return `<svg class="mini" aria-hidden="true" viewBox="0 0 112 112" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="56" cy="56" r="52" stroke-dasharray="1 6" opacity=".36"/>
    <path d="${grid}" opacity=".45" stroke-width="1.5"/>
    <path class="ink" d="${line}" pathLength="1" stroke-width="${[4, 6, 8].includes(i) ? 4 : 2.6}"/>
    <path class="foil" d="${accent}" stroke="#ffce88" stroke-width="2.8" ${[0, 3, 6, 8].includes(i) ? 'stroke-dasharray="3 5"' : ""}/>
    <circle cx="${x}" cy="${y}" r="4" fill="#ffce88" stroke="none"/>
  </svg>`;
}
function guideCards(cases, full) {
  return diagrams
    .map(([fr, en, color], i) => {
      const story = fieldCases[i];
      const label = cases ? story.sector.split(" · ")[0] : course[i].title;
      const title = cases ? story.title : tr(fr, en);
      return `<a class="guide" href="#${cases ? "terrain" : "schemas"}/${i}" style="--sea:${color}">
      <div class="guideBody"><small>0${i + 1} · ${label}</small><h3>${title}</h3>
      ${full ? `<p>${cases ? course[i].title : scenes[i].title}</p>` : ""}
      <span class="guideAction">${cases ? tr("Décider", "Make a decision") : tr("Explorer", "Explore")} ${I("arrow", 17)}</span></div>
      ${cases ? `<img src="${art[i]}" alt="">` : preview(i)}</a>`;
    })
    .join("");
}
function galleryPage(cases) {
  main.innerHTML =
    intro(
      cases ? tr("Cas d’entreprise", "Business cases") : names[4],
      cases
        ? tr(
            "Choisis un scénario, prends une décision et compare ses conséquences à celles des autres options.",
            "Pick a scenario, make a decision and compare the consequences of each option.",
          )
        : tr(
            "Explore chaque mécanisme en quatre étapes. Modifie un paramètre et vérifie ta prédiction sur le schéma.",
            "Explore each mechanism in four steps. Change one input and test your prediction in the diagram.",
          ),
    ) + `<div class="guideGrid">${guideCards(cases, true)}</div>`;
}
let showCases = false;
function showcase() {
  const tabs = [
    tr("Schémas", "Diagrams"),
    tr("Cas d’entreprise", "Business cases"),
  ];
  const title = tr("À explorer", "Explore");
  return `<section class="showcase" aria-label="${title}" aria-roledescription="${tr("carrousel", "carousel")}">
    <div class="showHead"><div class="showTabs" role="group" aria-label="${tr("Contenu", "Content")}">
    ${tabs.map((name, i) => `<button class="showTab" aria-controls="guides" aria-pressed="${+showCases === i}">${name}</button>`).join("")}</div>
    <a class="showAll" href="#${showCases ? "terrain" : "schemas"}">${tr("Tout voir", "View all")} ${I("arrow", 16)}</a>
    <div class="arrows"><button aria-controls="guides" aria-label="${tr("Précédent", "Previous")}" disabled>${I("back")}</button><button aria-controls="guides" aria-label="${tr("Suivant", "Next")}">${I("chev")}</button></div></div>
    <div class="guides" id="guides" aria-label="${tabs[+showCases]}" role="group" tabindex="0">${guideCards(showCases, false)}</div>
    <div class="ruler" aria-hidden="true"><i></i></div></section>`;
}
function wireShowcase() {
  const rail = $("#guides"),
    bar = $(".ruler i"),
    [back, next] = document.querySelectorAll(".arrows button");
  const unit = () => rail.children[1].offsetLeft - rail.children[0].offsetLeft;
  function sync() {
    const total = rail.scrollWidth,
      width = rail.clientWidth,
      left = Math.max(0, Math.min(total - width, rail.scrollLeft));
    back.disabled = left <= 1;
    next.disabled = left >= total - width - 1;
    bar.style.transform = `translateX(${(100 * left) / (total || 1)}%) scaleX(${width / (total || 1)})`;
  }
  let destination = null;
  function move(direction) {
    const step = unit();
    if (!step) return;
    const max = rail.scrollWidth - rail.clientWidth;
    destination = Math.max(
      0,
      Math.min(
        max,
        (Math.round((destination ?? rail.scrollLeft) / step) + direction) *
          step,
      ),
    );
    rail.scrollTo({
      left: destination,
      behavior: reduced() ? "instant" : "smooth",
    });
  }
  back.onclick = () => move(-1);
  next.onclick = () => move(1);
  rail.onkeydown = (ev) => {
    if (ev.target !== rail) return;
    const dir = { ArrowLeft: -1, ArrowRight: 1, Home: -9, End: 9 }[ev.key];
    if (dir) {
      ev.preventDefault();
      move(dir);
    }
  };
  rail.onscroll = () => {
    if (Math.abs(rail.scrollLeft - destination) < 1) destination = null;
    sync();
  };
  rail.onpointerdown =
    rail.onwheel =
    rail.onscrollend =
      () => {
        destination = null;
      };
  all(
    ".showTab",
    (tab, i) =>
      (tab.onclick = () => {
        if (+showCases === i) return;
        showCases = Boolean(i);
        all(".showTab", (b, j) => b.setAttribute("aria-pressed", j === i));
        $(".showAll").href = showCases ? "#terrain" : "#schemas";
        rail.setAttribute("aria-label", tab.textContent);
        if (entrances)
          for (const card of rail.children) entrances.unobserve(card);
        rail.innerHTML = guideCards(showCases, false);
        destination = null;
        rail.scrollLeft = 0;
        sync();
        revealOnScroll(rail);
      }),
  );
  railResize?.disconnect();
  if ("ResizeObserver" in window) {
    railResize = new ResizeObserver(sync);
    railResize.observe(rail);
  }
  sync();
}

function home() {
  let next =
    state.last != null && !state.done.includes(state.last)
      ? state.last
      : course.findIndex((m, i) => !state.done.includes(i));
  main.innerHTML = `<section class="hero">${sky()}<div class="eyebrow"><svg width="26" height="24" viewBox="0 0 32 30" fill="currentColor" aria-hidden="true"><g id="bough"><path d="M15.7 26.4C7 24.9 2.4 15 7.8 6.6M15.7 26.4l3.6 1.9" stroke="currentColor" stroke-width="1.15" fill="none" stroke-linecap="round"/><path d="M7.1 8.7Q7.9 3.2 13.5 2q-1.6 5-6.4 6.7M5.2 13.7Q1.5 10 4 5q2.9 3 1.2 8.7M5.8 14.5q.7-5.3 6-6.2-2 4.8-6 6.2M6.5 19.7Q1 19 1 13q4.7 2.1 5.5 6.7M7.4 19.7q-1.2-4.8 3.5-7.3.2 4.1-3.5 7.3M11.5 25q-5.7.6-8.3-4.3 5.6-.1 8.3 4.3M12.1 24.5Q8 21 12 16.9q2.2 4.4.1 7.6"/></g><use href="#bough" transform="translate(32 0) scale(-1 1)"/></svg>${tr("Carnet de formation", "Field guide")}</div><h1>AI Engineering</h1><p>${tr("Du RAG aux agents IA, expérimente et résous des incidents de production.", "From RAG to AI agents, test your decisions against real-world production scenarios.")}</p>
<div class="facts"><span>${I("layers", 17)}9 modules</span><span>${I("book", 17)}${tr("63 notions", "63 concepts")}</span><span>${I("msg", 17)}72 questions</span></div>
<a class="btn" href="${next < 0 ? "#entretiens" : "#module/" + next}">${I("play", 16)}${next < 0 ? tr("Préparer un entretien", "Practice for an interview") : state.last === null ? tr("Commencer le parcours", "Start learning") : tr("Reprendre le parcours", "Continue learning")}</a></section>
${showcase()}
${careerGuide()}<div class="row sections"><div class="pair"><h2>${tr("Modules de formation", "Course modules")}</h2>${state.done.length ? `<span class="badge">${state.done.length} / 9</span>` : ""}</div>
<div class="rail">${selector("level", levels, level, tr("Filtrer les modules", "Filter modules"), true)}<div class="switch">${["grid", "list"].map((x, i) => `<button aria-label="${i ? tr("Vue liste", "List view") : tr("Vue grille", "Grid view")}" title="${i ? tr("Vue liste", "List view") : tr("Vue grille", "Grid view")}" aria-pressed="${state.list == Boolean(i)}" data-do="layout:${i}">${I(x, 18)}</button>`).join("")}</div></div></div><div id="grid"></div>`;
  wireShowcase();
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
  if (entrances) for (const card of grid.children) entrances.unobserve(card);
  grid.className = list.length ? "grid" + (state.list ? " list" : "") : "";
  grid.innerHTML = list.length
    ? join(
        list.map(
          ({ m, i }) =>
            `<article class="tile" style="--c:${colors[i]}"><div class="cover"><img class="tileArt" src="${art[i]}" alt="${myth[i][0]}">${mark(i)}</div><div class="copy"><h3><a href="#module/${i}">${m.title}</a></h3><p>${m.desc}</p></div><div class="by"><div class="logoRow">${join(m.logos.map(logo))}</div>${state.done.includes(i) ? `<span class="icontext done">${I("check", 16)}${tr("Terminé", "Completed")}</span>` : `<span class="level"><b aria-hidden="true">${[1, 2, 3].map((k) => `<i style="height:${3 + k * 4}px;${k > levels.indexOf(m.level) ? "background:#d7dbde" : ""}"></i>`).join("")}</b>${m.level}</span>`}</div></article>`,
        ),
      )
    : empty(
        tr(
          "Aucun module dans cette sélection",
          "No modules match your selection",
        ),
        level == tr("Favoris", "Bookmarked")
          ? tr(
              "Utilise le marque-page sur un module pour le retrouver ici.",
              "Bookmark a module to find it here.",
            )
          : tr("Essaie un autre filtre.", "Try another filter."),
        `<button class="btn" data-do="resetHome">${tr("Tous les modules", "All modules")}</button>`,
      );
  revealOnScroll(grid);
}
const labs = [
  tr("Recherche RAG", "RAG retrieval"),
  tr("Fidélité des réponses", "Answer faithfulness"),
  tr("Classification", "Classification"),
  tr("Mémoire GPU", "GPU memory"),
  tr("Décisions d’un agent", "Agent decisions"),
  tr("Rang LoRA", "LoRA rank"),
];
function refs(m) {
  return join(
    m.refs.map(
      ([t, u]) =>
        `<a class="source" href="${u}" rel="noreferrer" target="_blank">${t} ${I("external", 16)}</a>`,
    ),
  );
}
function definition([t, d, x, note], open = false) {
  return `<details ${open ? "open" : ""}><summary>${t} ${I("plus")}</summary><div class="ans"><p>${d}</p><div class="example"><strong>${tr("En pratique", "In practice")}</strong>${x}</div><p class="footnote"><em>* ${note}</em></p></div></details>`;
}
function moduleView(i) {
  active = i;
  state.last = i;
  save();
  let m = course[i],
    done = state.done.includes(i);
  main.innerHTML = `<div class="row"><a class="link" href="#parcours">${I("back")}${tr("Tous les modules", "All modules")}</a>${mark(i)}</div><div class="modHero"><img alt="" src="${art[i]}"><div><div class="pair mythMeta"><div class="over">${m.level}</div><button data-do="emblem:${i}" class="emblemLink">${myth[i][0]} ${I("plus", 14)}</button></div><h1>${m.title}</h1><p class="leader">${m.desc}</p></div></div>
<div class="reading"><div class="stack"><div class="jump"><a href="#schemas/${i}">${I("play", 18)}<span><small>${tr("Schéma interactif", "Interactive diagram")}</small>${scenes[i].title}</span></a><a href="#terrain/${i}">${I("flow", 21)}<span><small>${tr("Décision en entreprise", "Business decision")}</small>${fieldCases[i].title}</span></a></div>
<section class="panel case"><div class="over">${tr("Cas pratique", "Case study")}</div><h2>${m.story[0]}</h2><p>${m.story[1]}</p><p><strong>${tr("Piste de résolution.", "One approach.")} </strong>${m.story[2]}</p></section>
<section class="panel"><h2>${tr("Schéma interactif", "Interactive diagram")}</h2><p>${tr("Sélectionne une étape pour examiner son rôle.", "Select a step to see how it works.")}</p><div class="steps">${join(m.steps.map(([t], j) => `<button class="step" data-do="step:${j}">${I(["result", "layers", "flow", "check"][j], 23)}${t}</button>`))}</div><div class="legend"><span>${key("#df5624")} ${tr("Étape sélectionnée", "Selected step")}</span><span>${key("#b3bfc9")} ${tr("Ordre du flux", "Flow direction")}</span></div><div id="stepDetail" class="example" aria-live="polite"></div></section>
<h2 class="smH">${tr("Les sept notions à retenir", "Seven key concepts")}</h2><div class="acc">${join(m.defs.map((d, j) => definition(d, j === 0)))}</div>
${practicePanel(i)}<section class="panel quiz" id="quiz"><div class="over">${tr("Test de compréhension", "Check your understanding")}</div><h3>${m.quiz[0]}</h3><div class="gap">${join(m.quiz.slice(1, 4).map((ans, j) => `<button class="opt" aria-pressed="false" data-do="quiz:${j}">${I("circle")}${ans}</button>`))}</div><div aria-live="polite" id="feedback">${done ? nextLesson(i) : ""}</div></section></div>
<aside class="stack"><div class="panel"><h3>${tr("Pour t’exercer", "Practice")}</h3><div class="act"><a href="#labos/${m.lab}" class="btn">${I("lab", 18)}${labs[m.lab]}</a><a href="#entretiens/${i}" class="btn soft">${I("msg", 18)}${tr("8 questions corrigées", "8 sample answers")}</a></div><button class="link gap" id="toCode">${I("result", 18)}${tr("Atelier de code", "Coding workshop")}</button><div class="dividerH"></div><button class="link" data-do="toquiz">${I(done ? "check" : "circle", 18)}${done ? tr("Refaire le test du module", "Retake quiz") : tr("Passer le test", "Take the quiz")}</button></div><div class="panel"><h3>${tr("Outils du module", "Tools in this module")}</h3><div class="tools">${join(m.logos.map((k) => `<div class="tool">${logo(k)}${logos[k][0]}</div>`))}</div><h3 class="gap">${tr("Documentation", "Documentation")}</h3>${refs(m)}</div></aside></div><div class="postscript"><em>* ${fieldCases[i].note}</em>${fieldCases[i].reading ? refs({ refs: [fieldCases[i].reading] }) : ""}</div>`;
  step(0);
  setupPractice(i);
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
  return `<div class="next"><strong class="icontext done">${I("check")}${tr("Module validé (", "Module complete (")}${state.done.length} ${tr("sur 9)", "of 9)")}</strong><button class="win" data-do="emblem:${i}"><img src="${art[i]}" alt=""><span><small>${tr("Emblème obtenu", "Emblem earned")}</small><b>${myth[i][0]}</b></span>${I("plus", 18)}</button><a class="btn" href="${next == null ? "#entretiens" : "#module/" + next}">${next == null ? tr("Préparer un entretien", "Practice for an interview") : tr("Continuer avec ", "Continue with ") + course[next].title}</a></div>`;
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
    `<div class="response ${ok ? "good" : "bad"}"><strong>${ok ? tr("Bonne réponse. ", "Correct. ") : tr("À revoir. ", "Try again. ")}</strong>${q[5]} ${ok ? "" : tr("Essaie une autre réponse.", "Choose another answer.")}</div>${ok ? nextLesson(active) : ""}`;
}
const intro = (t, d) => `<div class="intro"><h1>${t}</h1><p>${d}</p></div>`,
  field = (id, ph, v) =>
    `<label class="field">${I("search")}<input type="search" autocomplete="off" id="${id}" aria-label="${ph}" placeholder="${ph}" value="${e(v)}"></label>`;
function topicSelect(id, n) {
  let a = [
    tr("Tous les modules", "All modules"),
    ...course.map((m) => m.title),
  ];
  return selector(id, a, a[n + 1], tr("Thème", "Topic"), true);
}
function lex() {
  main.innerHTML =
    intro(
      tr("Lexique", "Glossary"),
      tr(
        "63 notions illustrées par des cas d’usage. Ouvre une définition pour la replacer dans son module.",
        "Explore 63 concepts through practical examples. Open a definition to find the related module.",
      ),
    ) +
    `<div class="bar">${field("lex", tr("Rechercher une notion", "Find a concept"), lexQ)}${topicSelect("lexTopic", lexTopic)}</div><div id="lexItems"></div>`;
  lexItems();
}
function lexItems() {
  let a = terms.filter(
    (t) =>
      (lexTopic < 0 || t.i == lexTopic) &&
      fold([t.t, t.d, t.x, t.note].join(" ")).includes(fold(lexQ)),
  );
  $("#lexItems").innerHTML = a.length
    ? `<div class="acc">${join(a.map((t) => definition([t.t, t.d, t.x + `<div class="act"><a class="link" href="#module/${t.i}">${I("book", 18)} ${course[t.i].title}</a></div>`, t.note], t.id === tid)))}</div>`
    : empty(
        tr("Aucune définition trouvée", "No matching definitions"),
        tr(
          "Essaie un mot plus court ou un autre module.",
          "Try a shorter search term or a different module.",
        ),
      );
}

let filters = [
  tr("Toutes", "All"),
  tr("À travailler", "Unrated"),
  tr("À revoir", "Review"),
  tr("Acquises", "Confident"),
];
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
  return `<div class="act">${[2, 3].map((n) => `<button data-do="vote:${o.id}:${n}" class="btn ${state.votes[o.id] === filters[n] ? "" : "soft"}">${I(n == 2 ? "repeat" : "check", 17)}${n === 2 ? tr("À revoir", "Review") : tr("Acquise", "Confident")}</button>`).join("")}</div>`;
}
function interviews() {
  mode = "browse";
  main.innerHTML = `<div class="sub">${intro(tr("Entretiens techniques", "Technical interviews"), tr("72 questions avec des réponses formulées pour l’oral. Filtre les sujets ou entraîne-toi en conditions d’entretien.", "72 questions with sample spoken answers. Choose a topic or start a mock interview."))}<button class="btn" data-do="start" id="start">${I("play", 16)}${tr("Mode entretien", "Mock interview")}</button></div><div class="bar">${field("q", tr("Chercher une question", "Find a question"), query)}${topicSelect("topic", topic)}</div><div id="qItems"></div>`;
  qItems();
}
function qItems() {
  let a = matching();
  $("#start").disabled = !a.length;
  $("#qItems").innerHTML =
    `<div class="row gap">${buttons(filters, filter, "filter")}<span class="muted small" role="status">${a.length} question${a.length == 1 ? "" : "s"}</span></div>` +
    (a.length
      ? `<div class="acc">${join(a.map((o) => `<details id="q${o.id}" ${qid === o.id ? "open" : ""}><summary><span><span class="cat">${course[o.i].title} ${state.votes[o.id] ? " (" + (state.votes[o.id] == tr("Acquises", "Confident") ? tr("Acquise", "Confident") : tr("À revoir", "Review")) + ")" : ""}</span>${o.q}</span>${I("plus")}</summary><div class="ans"><p>${o.a}</p>${voteBtns(o)}</div></details>`))}</div>`
      : empty(
          tr(
            "Aucune question pour ces filtres",
            "No questions match these filters",
          ),
          tr(
            "Les questions que tu évalues restent accessibles dans la banque.",
            "Your rated questions are still in the question bank.",
          ),
          `<button class="btn" data-do="resetQ">${tr("Voir les 72 questions", "View all 72 questions")}</button>`,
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
    rev = deck.filter((t) => state.votes[t.id] == tr("À revoir", "Review"));
  showAnswer = false;
  main.innerHTML = `<button class="link" data-do="end">${I("back")}${tr("Banque de questions", "Question bank")}</button><div class="trainer panel">${!o ? `<div class="over">${tr("Session terminée", "Session complete")}</div><h2>${deck.length - rev.length} ${tr("sur", "of")} ${deck.length} ${tr("acquise", "mastered")}${!EN && deck.length - rev.length > 1 ? "s" : ""}</h2><p>${rev.length ? tr("Reprends les réponses à consolider pendant cette session.", "Go over the questions you flagged during this session.") : tr("Tu as marqué toutes les questions de cette série comme acquises.", "You marked every question in this set as mastered.")}</p><div class="act">${rev.length ? `<button class="btn" data-do="retry">${tr("Revoir les", "Review")} ${rev.length} question${rev.length > 1 ? "s" : ""}</button>` : ""}<button class="btn soft" data-do="end">${tr("Terminer", "Finish")}</button></div>` : `<div class="row"><span class="badge">${course[o.i].title}</span>${cursor + 1} / ${deck.length}</div><div class="progress gap"><i style="width:${(100 * cursor) / deck.length}%"></i></div><h2>${o.q}</h2><textarea id="draft" placeholder="${tr("Ta réponse (facultative, non enregistrée)", "Your answer (optional, never saved)")}" aria-label="${tr("Ta réponse", "Your answer")}"></textarea><div id="corr"><button class="btn" data-do="reveal">${tr("Voir le corrigé", "Show sample answer")}</button></div>`}</div>`;
}
function reveal() {
  let o = deck[cursor];
  showAnswer = true;
  $("#corr").innerHTML =
    `<div class="example"><strong>${tr("Proposition de réponse", "Sample answer")}</strong>${o.a}</div><p class="notice">${tr("Compare les points clés puis évalue ta réponse pour continuer.", "Compare the key points, then rate your answer to continue.")}</p>${voteBtns(o)}`;
  moveTo($("#corr"), "nearest");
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
    say(
      n == 2
        ? tr("Question à revoir", "Flagged for review")
        : tr("Question acquise", "Marked as mastered"),
    );
  }
}
function popup(title, body) {
  modal.innerHTML = `<div class="row modalhead"><h2 id="modalName">${title}</h2>${iconBtn("close", tr("Fermer", "Close"), "close")}</div><div class="inside">${body}</div>`;
  modal.showModal();
  modal.scrollTop = 0;
}
function favorites() {
  popup(
    tr("Modules favoris", "Bookmarks"),
    state.marks.length
      ? join(
          state.marks.map(
            (i) =>
              `<div class="pair" style="flex-wrap:nowrap"><a class="hit" href="#module/${i}"><img src="${art[i]}" alt="">${course[i].title}${I("chev")}</a>${mark(i)}</div>`,
          ),
        )
      : empty(
          tr("Aucun favori", "No bookmarks yet"),
          tr(
            "Sélectionne le marque-page d’un module pour le retrouver ici.",
            "Bookmark a module to find it here.",
          ),
        ),
  );
}
function profile() {
  let n = state.done.length,
    good = Object.values(state.votes).filter((v) => v == filters[3]).length,
    rev = Object.values(state.votes).length - good;
  popup(
    tr("Ma progression", "My progress"),
    `<div class="progressPanel"><p>${tr("Réussis le test de chaque module et évalue tes réponses d’entretien pour enregistrer ta progression.", "Pass the module quizzes and rate your interview answers to track your progress.")}</p>${[
      [tr("Modules validés", "Modules completed"), n, 9],
      [tr("Questions acquises", "Questions mastered"), good, qs.length],
      [tr("Questions à revoir", "Questions for review"), rev, qs.length],
    ]
      .map(
        ([l, x, max]) =>
          `<div class="row"><b>${l}</b>${x} / ${max}</div><div class="progress"><i style="width:${(x * 100) / max}%"></i></div>`,
      )
      .join(
        "",
      )}</div><div class="act">${rev ? tr('<button class="btn" data-do="review">Revoir mes questions</button>', '<button class="btn" data-do="review">Review my questions</button>') : ""}<button class="btn soft" data-do="gallery">${tr("Mes emblèmes (", "My emblems (")}${n}/9)</button><button class="btn soft" data-do="favorites">${tr("Mes favoris (", "My bookmarks (")}${state.marks.length})</button></div><p id="offlineInfo" class="notice">${document.documentElement.dataset.offline || ""}</p><p class="notice">${persistent ? tr("Progression et favoris restent dans ce navigateur. Ils ne sont pas synchronisés entre appareils.", "Your progress and bookmarks stay in this browser. They do not sync across devices.") : tr("Le stockage local est indisponible. Tes choix resteront en mémoire uniquement pendant cette session.", "Local storage is unavailable. Your choices will only last for this session.")}</p>`,
  );
}
function search() {
  popup(
    tr("Rechercher", "Search"),
    field(
      "search",
      tr("Notion, question ou outil", "Concept, question or tool"),
      "",
    ) + '<div id="hits"></div>',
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
      tr("Schéma interactif", "Interactive diagram"),
      "schemas/" + i,
      names[4] + " " + course[i].title + " " + s.lead + " " + diagrams[i][+EN],
    ]),
    ...fieldCases.map((s, i) => [
      s.title,
      tr("Situation en entreprise", "Business scenario"),
      "terrain/" + i,
      s.sector + " " + course[i].title,
    ]),
    ...terms.map((t) => [
      t.t,
      tr("Notion du module ", "Concept in module ") + course[t.i].title,
      "lexique/" + t.id,
      "",
    ]),
    ...labs.map((s, i) => [s, tr("Laboratoire", "Lab"), "labos/" + i, ""]),
    ...qs.map((o) => [
      o.q,
      tr("Entretien sur ", "Interview on ") + course[o.i].title,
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
    : `<p class="gap">${tr("Aucun résultat. Essaie « LoRA » ou « rappel ».", "No matches. Try “LoRA” or “recall”.")}</p>`;
}
function credits() {
  popup(
    tr("Sources et crédits", "Sources and credits"),
    `<p>${tr("Les cas et données chiffrées sont des exemples pédagogiques. Les niveaux indiquent la difficulté des modules. Ils ne constituent pas une évaluation de tes compétences.", "The scenarios and figures are teaching examples. Levels describe module difficulty. They do not assess your skills.")}</p><div class="gap acc">${join(course.map((m) => `<details><summary>${m.title}${I("plus")}</summary><div class="ans">${refs(m)}</div></details>`))}</div><h3>${tr("Logos des technologies", "Technology logos")}</h3><div class="toolbox">${join(Object.keys(logos).map((k) => `<a class="tool" href="${logos[k][2]}" target="_blank" rel="noreferrer">${logo(k)} ${logos[k][0]}</a>`))}</div><p class="notice">${tr("Les marques appartiennent à leurs titulaires. Les liens donnent accès aux fichiers d’origine, issus des sites et dépôts des projets, et de leurs profils officiels. Les illustrations ont été créées pour Atlas avec un outil de génération d’images. Les scénarios sont fictifs, les retours publiés sont identifiés et sourcés.", "Trademarks belong to their owners. Each link points to a source file from an official project website, repository or profile. Atlas illustrations were created with an image generation tool. Simulations are fictional. Published reports are labeled and linked to their sources.")}</p><details class="gap"><summary>${tr("Licences OFL de DM Sans et Fraunces", "DM Sans and Fraunces OFL licenses")}</summary><div class="footText">${e(licenses)}</div></details>`,
  );
}
const key = (k) => `<i class="key" style="--k:${k}"></i>`;
function go(loc) {
  modal.close();
  if (location.hash === "#" + loc) render();
  else location.hash = loc;
}
function render() {
  entrances?.disconnect();
  railResize?.disconnect();
  Theatre.stop();
  if (modal.open) modal.close();
  mode = "browse";
  let [p, n] = (location.hash.slice(1) || "parcours").split("/"),
    t = pages.indexOf(p === "animations" ? "schemas" : p);
  header(Math.max(0, t));
  window.scrollTo(0, 0);
  if (p === "module" && course[+n]) moduleView(+n);
  else if (t === 4 && p === "schemas" && !scenes[+n]) galleryPage(false);
  else if (t === 4) Theatre.view(scenes[+n] ? +n : 0);
  else if (p === "terrain" && !fieldCases[+n]) galleryPage(true);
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
      : t === 4 && scenes[+n]
        ? diagrams[+n][+EN]
        : names[t] ||
          (p === "terrain"
            ? tr("Décisions en entreprise", "Business decisions")
            : p === "journal"
              ? tr("Journal de bord", "Changelog")
              : tr("Parcours", "Path"))) + " | Atlas AI Engineering";
  main.focus({ preventScroll: true });
  revealOnScroll();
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
      else
        say(
          had
            ? tr("Module retiré des favoris", "Bookmark removed")
            : tr("Module ajouté aux favoris", "Module bookmarked"),
        );
      if ($("#grid") && level === levels[6]) tiles();
      else
        all(`main .mark[data-do="mark:${n}"]`, (b) => {
          const title =
            (had
              ? tr("Ajouter aux favoris le module ", "Bookmark module ")
              : tr("Retirer des favoris le module ", "Remove bookmark for ")) +
            course[n].title;
          b.classList.toggle("saved", !had);
          b.title = title;
          b.setAttribute("aria-label", title);
        });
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
      $("#level").selectedIndex = 0;
      tiles();
      break;
    case "step":
      step(n);
      break;
    case "quiz":
      quiz(n);
      break;
    case "toquiz":
      moveTo($("#quiz"), "center");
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
  if (b.matches("#settings input")) calc();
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
  if (b.matches("#settings select")) calc();
});
window.addEventListener("hashchange", render);

const scenarios = [
  [
    tr("Combien de passages conserver ?", "How many passages should you keep?"),
    tr(
      "Trois documents sur dix contiennent une preuve. Change la profondeur de recherche et le classement pour observer le compromis entre précision et rappel.",
      "Three of ten documents contain evidence. Change retrieval depth and ranking to explore the trade-off between precision and recall.",
    ),
  ],
  [
    tr("La synthèse est-elle fidèle ?", "Does the summary stick to the facts?"),
    tr(
      "Le rapport indique 12 M€ de chiffre d’affaires, une hausse de 8 % et une marge stable. La source ne précise ni la cause de la hausse ni les prévisions.",
      "The report shows revenue of €12 million, growth of 8% and a stable margin. It gives no reason for the growth and makes no forecast.",
    ),
  ],
  [
    tr(
      "Quel seuil pour les alertes ?",
      "Which threshold should trigger an alert?",
    ),
    tr(
      "Sur un jeu fictif de 20 demandes, cinq nécessitent une intervention urgente. Une alerte est émise si le score atteint le seuil choisi.",
      "Five of twenty fictional requests require urgent intervention. A score at or above the threshold triggers an alert.",
    ),
  ],
  [
    tr(
      "La charge tient-elle en mémoire ?",
      "Will this workload fit in memory?",
    ),
    tr(
      "Estime le volume des poids et du cache KV. Le modèle d’exemple utilise 32 couches, 8 têtes KV de dimension 128 et un cache à 2 octets par valeur.",
      "Estimate the size of the weights and KV cache. The example uses 32 layers, 8 KV heads of dimension 128 and two bytes per cache value.",
    ),
  ],
  [
    tr("Comment traiter un remboursement ?", "How should a refund be handled?"),
    tr(
      "Simule les règles d’une boutique fictive. Au-delà de 100 €, un conseiller doit valider. Toute reprise réutilise la même référence métier.",
      "Try a fictional store’s policy. A staff member must approve refunds over €100. Every retry uses the same business reference.",
    ),
  ],
  [
    tr(
      "Combien de paramètres entraîner ?",
      "How many parameters will you train?",
    ),
    tr(
      "Pour une projection carrée de dimension d, compare les d² poids initiaux aux deux matrices de rang r. Ici, toutes les projections choisies ont la même dimension.",
      "For a square projection of dimension d, compare the original d² weights with the two factors of a rank-r adapter. Every selected projection has the same dimensions.",
    ),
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
      range(0, tr("Passages conservés", "Passages to keep"), 1, 10, 1, 4) +
      choose(1, tr("Classement", "Ranking"), [
        tr("Recherche initiale", "Initial retrieval"),
        tr("Après reclassement", "After reranking"),
      ]),
    () =>
      choose(0, tr("Chiffre d’affaires", "Revenue"), [
        tr("12 M€", "€12m"),
        tr("21 M€", "€21m"),
        tr("Non mentionné", "Omitted"),
      ]) +
      choose(1, tr("Progression", "Growth"), [
        "8 %",
        "18 %",
        tr("Non mentionnée", "Omitted"),
      ]) +
      choose(2, tr("Marge", "Margin"), [
        tr("Stable", "Stable"),
        tr("En hausse", "Increasing"),
        tr("Non mentionnée", "Omitted"),
      ]) +
      choose(
        3,
        tr("Cause de la hausse", "Reason for growth"),
        [
          tr("Aucune attribution", "None given"),
          tr("Marché allemand", "German market"),
          tr("Nouveau produit", "New product"),
        ],
        1,
      ),
    () =>
      range(0, tr("Seuil", "Threshold"), 0, 100, 5, 50, " %") +
      range(
        1,
        tr("Coût d’une fausse alerte", "Cost per false alert"),
        1,
        20,
        1,
        4,
        " €",
      ) +
      range(
        2,
        tr("Coût d’un cas manqué", "Cost per missed case"),
        1,
        50,
        1,
        15,
        " €",
      ),
    () =>
      range(0, tr("Paramètres", "Parameters"), 1, 70, 1, 8, tr(" Md", " B")) +
      choose(
        1,
        tr("Précision des poids", "Weight precision"),
        ["4 bits", "8 bits", "16 bits"],
        2,
      ) +
      range(
        2,
        tr("Tokens par séquence", "Tokens per sequence"),
        512,
        16384,
        512,
        4096,
      ) +
      range(3, tr("Séquences actives", "Active sequences"), 1, 32, 1, 8) +
      range(
        4,
        tr("Mémoire disponible", "Memory available"),
        8,
        96,
        1,
        32,
        tr(" Gio", " GiB"),
      ) +
      range(
        5,
        tr("Réserve du moteur", "Runtime reserve"),
        0,
        12,
        1,
        3,
        tr(" Gio", " GiB"),
      ),
    () =>
      choose(0, tr("Accès à la commande", "Order access"), [
        tr("Autorisé", "Granted"),
        tr("Refusé", "Denied"),
      ]) +
      range(1, tr("Montant", "Amount"), 10, 500, 10, 150, " €") +
      choose(2, tr("Décision du conseiller", "Staff decision"), [
        tr("En attente", "Pending"),
        tr("Approuvée", "Approved"),
        tr("Refusée", "Rejected"),
      ]) +
      choose(3, tr("État de la transaction", "Transaction status"), [
        tr("Nouvelle", "New"),
        tr("Déjà exécutée", "Already processed"),
        tr("Statut inconnu", "Unknown"),
      ]),
    () =>
      choose(
        0,
        tr("Dimension d", "Dimension d"),
        ["1024", "2048", "4096", "8192"],
        2,
      ) +
      choose(
        1,
        tr("Rang r", "Rank r"),
        ["2", "4", "8", "16", "32", "64", "128"],
        2,
      ) +
      range(
        2,
        tr("Projections par couche", "Projections per layer"),
        1,
        4,
        1,
        2,
      ) +
      range(3, tr("Couches ciblées", "Target layers"), 1, 80, 1, 32),
  ];
  main.innerHTML =
    intro(
      tr("Laboratoires", "Labs"),
      tr(
        "Six expériences interactives sur données fictives. Les résultats se calculent dans ton navigateur.",
        "Six interactive experiments with synthetic data. All calculations run in your browser.",
      ),
    ) +
    buttons(labs, labs[i], "lab") +
    `<div class="gap panel case"><h2>${scenarios[i][0]}</h2><p>${scenarios[i][1]}</p></div><div class="labgrid"><section class="panel" id="settings"><div class="row"><h3>${tr("Paramètres", "Parameters")}</h3>${iconBtn("repeat", tr("Réinitialiser le laboratoire", "Reset lab"), "resetLab")}</div>${settings[i]()}</section><section class="panel calc" id="results" aria-live="polite"></section></div><div class="act">${join(course.map((m, j) => (m.lab === i ? `<a class="btn soft" href="#module/${j}">${I("book", 17)}${m.title}</a>` : "")))}</div>`;
  calc();
}
const fmt = (x, n = 1) =>
    Number(x).toLocaleString(tr("fr-FR", "en-US"), {
      maximumFractionDigits: n,
    }),
  pct = (x, n = 1) =>
    Number.isFinite(x) ? fmt(x * 100, n) + " %" : tr("n.d.", "N/A"),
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
    html = `<h2>${tr("Passages par rang", "Passages by rank")}</h2>${stats([
      [tr("Précision à ", "Precision@") + k, pct(r / k)],
      [tr("Rappel à ", "Recall@") + k, pct(r / 3)],
      [
        tr("Rang réciproque à ", "Reciprocal rank@") + k,
        fmt(rank > k ? 0 : 1 / rank, 2),
      ],
    ])}<div class="blocks">${order.map((n, j) => `<div title="Document ${n}${tr(", rang", ", rank")} ${j + 1}" class="block ${useful.includes(n) ? (j < k ? "ok" : "miss") : j < k ? "in" : ""}">${n}</div>`).join("")}</div>${legend(
      [
        [green, tr("Preuve retenue", "Selected evidence")],
        ["#dce7f1", tr("Bruit retenu", "Selected noise")],
        ["#ededed", tr("Hors sélection", "Excluded")],
      ],
    )}<p class="notice">${tr("Les numéros identifient les documents. Le meilleur rang est à gauche. Un contour pointillé signale une preuve manquée.", "Numbers identify documents. The best match is on the left. A dashed outline marks missed evidence.")}</p>${explain(r + tr(" preuve", " relevant passage") + (r > 1 || (EN && r === 0) ? "s" : "") + tr(" sur 3", " of 3"), `${tr("La précision vaut", "Precision is")} ${r}/${k}${tr(", le rappel", ", recall is")} ${r}/3. ${r == 3 ? tr("Les trois preuves sont présentes. Essaie de réduire k en gardant ce rappel.", "All three relevant passages are present. Try reducing k while maintaining recall.") : tr("Observe le premier rang auquel les trois preuves sont toutes retenues.", "Find the smallest k that includes all three relevant passages.")} ${tr("Le MRR serait la moyenne des rangs réciproques sur plusieurs requêtes.", "MRR averages reciprocal rank across queries.")}`)}`;
  } else if (active === 1) {
    let labels = [
        tr("Chiffre d’affaires", "Revenue"),
        tr("Progression", "Growth"),
        tr("Marge", "Margin"),
        tr("Cause", "Cause"),
      ],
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
    html = `<h2>${tr("Vérification des affirmations", "Claim check")}</h2>${stats(
      [
        [tr("Fidélité", "Faithfulness"), pct(h / n)],
        [tr("Couverture des 3 faits", "Coverage of 3 facts"), pct(h / 3)],
      ],
    )}<div class="chart">${rows.map(([t, v, _, good]) => `<div class="response ${good ? "good" : "bad"}"><strong>${t} (${v})</strong><br>${good ? tr("Confirmé par le rapport", "Supported by the report") : t === tr("Cause", "Cause") ? tr("Cause non documentée", "Unsubstantiated cause") : tr("Contredit le rapport", "Contradicts the report")}</div>`).join("")}</div>${explain(n ? `${h} ${tr("affirmation(s) étayée(s) sur", "supported claims out of")} ${n}` : tr("Aucune affirmation à noter", "No claims to assess"), n ? tr("La fidélité divise les affirmations justifiées par les affirmations émises. La couverture compte les faits attendus effectivement restitués. Supprime un fait exact pour observer la différence.", "Faithfulness divides supported claims by all claims made. Coverage measures how many expected facts appear. Remove one correct fact to see the difference.") : tr("La fidélité reste indéfinie lorsque le dénominateur est nul. Une réponse vide ne reçoit pas automatiquement une note parfaite.", "Faithfulness is undefined when the denominator is zero. An empty answer does not earn a perfect score."))}`;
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
    html = `<h2>${tr("Matrice de confusion", "Confusion matrix")}</h2>${stats([
      [tr("Précision", "Precision"), pct(tp / (tp + fp))],
      [tr("Rappel", "Recall"), pct(tp / 5)],
      [tr("F1", "F1"), pct((2 * tp) / (2 * tp + fn + fp))],
      [tr("Coût", "Cost"), cost(a[0]) + " €"],
    ])}<div class="matrix"><div>${tr("Réalité", "Actual")}</div><div>${tr("Alerte", "Alert")}</div><div>${tr("Sans alerte", "No alert")}</div><div>${tr("Urgent", "Urgent")}</div><div class="yes"><b>${tp}</b>${tr("Vrais positifs", "True positives")}</div><div class="no"><b>${fn}</b>${tr("Faux négatifs", "False negatives")}</div><div>${tr("Ordinaire", "Routine")}</div><div class="no"><b>${fp}</b>${tr("Faux positifs", "False positives")}</div><div class="yes"><b>${tn}</b>${tr("Vrais négatifs", "True negatives")}</div></div>${legend(
      [
        ["#bde3cd", tr("Classement correct", "Correct decision")],
        ["#f5c99d", tr("Erreur", "Error")],
      ],
    )}${thresholdChart(counts, a[0])}${explain(tr("Seuil optimal observé à ", "Best observed threshold at ") + best + " %", `${fp} ${tr("fausses alertes ×", "false alerts ×")} ${a[1]} € + ${fn} ${tr("cas manqués ×", "missed cases ×")} ${a[2]} € = ${cost(a[0])} ${tr("€. Le coût minimal par pas de 5 points est", "€. The minimum cost across five-point steps is")} ${cost(best)} ${tr("€. Teste ensuite le seuil sur des données indépendantes. Sans alerte, la précision est indéfinie.", "€. Validate the threshold on independent data. Precision is undefined when there are no alerts.")}`)}`;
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
      gb = (n) => fmt(n, 2) + tr(" Gio", " GiB");
    html = `<h2>${tr("Budget mémoire estimé", "Estimated memory budget")}</h2>${stats(
      [
        [tr("Total", "Total"), gb(total)],
        [tr("Capacité", "Capacity"), gb(a[4])],
        [
          left >= 0 ? tr("Marge", "Margin") : tr("Dépassement", "Over budget"),
          gb(Math.abs(left)),
        ],
      ],
    )}<div class="chart">${bar(tr("Poids du modèle", "Model weights"), gb(weights), weights / max, blue)}${bar(tr("Cache KV", "KV cache"), gb(kv), kv / max, green)}${bar(tr("Réserve", "Reserve"), gb(a[5]), a[5] / max, orange)}${bar(tr("Total", "Total"), gb(total), total / max, left > 0 ? green : orange)}${bar(tr("Capacité", "Capacity"), gb(a[4]), a[4] / max, "#40505f")}</div>${explain(left > 0 ? tr("Sous la limite théorique", "Within the estimate") : tr("Peu ou pas de marge", "Little or no headroom"), `${tr("Les poids valent paramètres × bits / 8. Le cache occupe ici 128 Kio par token actif, soit", "Weight size in bytes equals parameters × bits / 8. This KV cache uses 128 KiB per active token across")} ${fmt(a[2] * a[3])} ${tr("tokens en tout. Le graphique utilise la même échelle pour toutes les barres.", "tokens in total. The bars use the same scale.")}`)}<p class="notice">${tr("1 Gio = 2³⁰ octets. Simulation d’inférence sans partage de préfixe. La réserve est une hypothèse pour le moteur, les métadonnées et les buffers. Seul un test réel confirme la capacité.", "1 GiB = 2³⁰ bytes. This inference simulation assumes no prefix sharing. The allowance for runtime overhead, metadata and buffers is an estimate. Verify capacity under real load.")}</p>`;
  } else if (active === 4) {
    let steps = [
        [
          tr("Identité", "Identity"),
          idx[0]
            ? tr("Refus d’accès", "Access denied")
            : tr("Accès autorisé", "Access granted"),
          idx[0] === 0,
        ],
        [
          tr("Transaction", "Transaction"),
          [
            tr("Nouvelle opération", "New operation"),
            tr(
              "Déjà remboursé, rendre le reçu existant",
              "Already refunded, return the existing receipt",
            ),
            tr(
              "Vérifier le statut côté paiement",
              "Check status with the payment service",
            ),
          ][idx[3]],
          idx[3] === 0,
        ],
        [
          tr("Politique", "Policy"),
          a[1] <= 100
            ? tr("Sous le seuil ou à la limite", "At or below the limit")
            : [
                tr("Attendre une décision humaine", "Wait for human approval"),
                tr("Approbation enregistrée", "Approval recorded"),
                tr("Demande refusée", "Request rejected"),
              ][idx[2]],
          a[1] <= 100 || idx[2] === 1,
        ],
        [
          tr("Service", "Service"),
          tr("Simuler un remboursement de ", "Simulate a refund of ") +
            a[1] +
            tr(" € avec une clé stable", " € with a stable key"),
          true,
        ],
      ],
      stop = steps.findIndex((s) => !s[2]);
    html =
      tr("<h2>Trace de décision</h2>", "<h2>Decision trace</h2>") +
      steps
        .map(
          ([t, d], j) =>
            `<div class="response ${j === stop ? "bad" : stop < 0 || j < stop ? "good" : ""}"><strong>${t}</strong><br>${stop >= 0 && j > stop ? tr("Non exécuté", "Skipped") : d}</div>`,
        )
        .join("") +
      legend([
        ["#bde3cd", tr("Validé", "Passed")],
        ["#f5c99d", tr("Arrêt du flux", "Stopped")],
        ["#eee", tr("Ignoré", "Skipped")],
      ]) +
      explain(
        tr("Décision simulée", "Simulated decision"),
        stop < 0
          ? tr(
              "Les conditions de cet exercice sont réunies. Aucune transaction réelle n’est lancée.",
              "All conditions in this example are met. No funds are transferred.",
            )
          : tr(
              "Le premier contrôle bloquant interrompt la suite. Modifie ses paramètres pour comprendre quelle décision peut être prise.",
              "Processing stops at the first blocking check. Change the inputs to see which action is allowed.",
            ),
      );
  } else {
    const d = a[0],
      r = a[1],
      { num, base, add } = AtlasMetrics.lora(d, r, a[2], a[3]);
    html = `<h2>${tr("Paramètres des projections", "Projection parameters")}</h2>${stats(
      [
        [tr("Base gelée", "Frozen base"), fmt(base / 1e6, 2) + " M"],
        [tr("Adaptateurs", "Adapters"), fmt(add / 1e6, 3) + " M"],
        [tr("Rapport LoRA / base", "LoRA / base ratio"), pct(add / base, 3)],
      ],
    )}<div class="chart">${bar(tr("Poids de base", "Base weights"), fmt(base), 1, blue)}${bar(tr("Poids ajoutés", "Added weights"), fmt(add), add / base, orange)}</div>${explain(tr("Deux matrices par projection", "Two matrices per projection"), `${tr("Pour chaque projection, on apprend A de taille", "For each projection, learn a matrix A of size")} ${r} × ${d} ${tr("et B de taille", "and a matrix B of size")} ${d} × ${r}${tr(". Soit", ". This gives")} ${fmt(2 * d * r)} ${tr("poids ×", "weights ×")} ${num} projections = ${fmt(add)} ${tr("paramètres ajoutés. Doubler le rang double ce nombre.", "added parameters. Doubling the rank doubles this count.")}`)}<p class="notice">${tr("Échelle linéaire commune. M signifie million. Le rapport compare les matrices ciblées uniquement, hors biais et autres couches. Il ne représente ni la mémoire totale ni le gain de qualité.", "Shared linear scale. M means million. The ratio compares targeted matrices only, excluding biases and other layers. It tells you neither total memory consumption nor quality improvement.")}</p>`;
  }
  const previous = Array.from(
    document.querySelectorAll("#results .chartBar i"),
    (bar) => parseFloat(bar.style.width),
  );
  $("#results").innerHTML = html;
  if (!reduced() && previous.length)
    all("#results .chartBar i", (bar, i) => {
      const width = parseFloat(bar.style.width);
      if (width > 0 && previous[i] !== width)
        bar.animate?.(
          [
            { transform: `scaleX(${(previous[i] || 0) / width})` },
            { transform: "none" },
          ],
          { duration: 250, easing: "ease-out" },
        );
    });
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
  return `<div class="plot"><strong>${tr("Effet du seuil de décision", "Effect of the decision threshold")}</strong><svg viewBox="0 0 390 216" role="img" aria-label="${tr("Précision et rappel selon le seuil de classification. Les points indiquent le seuil sélectionné.", "Precision and recall by classification threshold. Dots mark the selected threshold.")}"><g font-family="DM, sans-serif" font-size="15" fill="#41586b">${[0, 0.25, 0.5, 0.75, 1].map((y) => `<line x1="50" y1="${Y(y)}" x2="363" y2="${Y(y)}" stroke="#d7dee2"/><text x="42" y="${Y(y) + 5}" text-anchor="end">${100 * y}%</text><text x="${X(y * 100)}" y="185" text-anchor="middle">${y * 100}</text>`).join("")}<text x="206" y="209" text-anchor="middle">${tr("Seuil (%)", "Threshold (%)")}</text></g><line x1="${X(t)}" x2="${X(t)}" y1="10" y2="164" stroke="#455667" stroke-width="2" stroke-dasharray="4 4"/>${line(1, orange)}${line(2, blue)}</svg>${legend(
    [
      [orange, tr("Précision", "Precision")],
      [blue, tr("Rappel", "Recall")],
      ["#455667", tr("Seuil choisi", "Selected threshold")],
    ],
  )}<p class="notice">${tr("Mesures tous les 5 points. À 100 %, aucune alerte n’est émise et la précision est indéfinie.", "Measured in five-point steps. At 100% no alerts fire and precision is undefined.")}</p></div>`;
}
