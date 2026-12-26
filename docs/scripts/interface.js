// Set the palette before loading styles. Storage is optional.
const AtlasUI = (() => {
  const root = document.documentElement;
  const system = window.matchMedia?.("(prefers-color-scheme: dark)");
  const modes = ["auto", "light", "dark"];
  let mode = "auto";
  try {
    const stored = localStorage.getItem("atlas-theme");
    if (modes.includes(stored)) mode = stored;
  } catch {}
  function apply() {
    const dark = mode === "dark" || (mode === "auto" && system?.matches);
    root.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]').content = dark
      ? "#0e1b29"
      : "#fcfbf8";
  }
  apply();
  system?.addEventListener?.("change", apply);
  const external = (href, label) =>
    `<a href="${href}" rel="noreferrer" target="_blank">${label} ${I("external", 14)}</a>`;
  function appearance() {
    const labels = [
      tr("Système", "System"),
      tr("Clair", "Light"),
      tr("Sombre", "Dark"),
    ];
    popup(
      tr("Apparence", "Appearance"),
      `<div class="palettes">${modes.map((value, i) => `<button data-mode="${value}" aria-pressed="${mode === value}"><span class="swatch">${I(["monitor", "sun", "moon"][i], 24)}</span>${labels[i]} ${I("check", 15)}</button>`).join("")}</div><p class="notice">${tr("Le mode Système suit le réglage de ton appareil. Atlas respecte aussi sa préférence de réduction des animations.", "System follows your device’s color scheme. Atlas also respects your reduced motion setting.")}</p>`,
    );
    all(
      "[data-mode]",
      (btn) =>
        (btn.onclick = () => {
          mode = btn.dataset.mode;
          apply();
          all("[data-mode]", (el) =>
            el.setAttribute("aria-pressed", String(el === btn)),
          );
          try {
            localStorage.setItem("atlas-theme", mode);
          } catch {
            say(
              tr(
                "Thème actif pour cette session",
                "Theme set for this session",
              ),
            );
          }
        }),
    );
  }
  function status(i) {
    const done = Learn.covered(i),
      active = state.visited.includes(i);
    return `<span class="lessonState ${done ? "complete" : active ? "underway" : ""}">${I(done ? "check" : active ? "play" : "circle", 13)} ${done ? tr("Terminé", "Completed") : active ? tr("En cours", "In progress") : tr("À commencer", "Not started")}</span>`;
  }
  const repo = "https://github.com/Vedric/atlas-ai-engineering";
  function pages() {
    const linkedEdition = location.hostname.endsWith(".chatgpt.site");
    const title = tr("Informations et utilisation", "About and terms");
    return {
      about: [
        title,
        [
          [
            tr("Le projet", "The project"),
            tr(
              "Atlas AI Engineering est un parcours gratuit, accessible sans compte, sans paiement et sans abonnement. Aucune certification professionnelle n’est délivrée. Les emblèmes indiquent les tests réussis dans ce navigateur.",
              "Atlas AI Engineering is a free course. No account, payment or subscription is required. Emblems reflect quizzes passed in this browser and do not confer a professional credential.",
            ),
          ],
          [
            tr("Publication et hébergement", "Publication and hosting"),
            linkedEdition ? tr(
              "Cette édition publique est hébergée via ChatGPT Sites. Le projet de référence est le dépôt public Vedric sur GitHub ; les versions déployées peuvent temporairement différer.",
              "This public edition is hosted via ChatGPT Sites. The reference project is the public Vedric GitHub repository; deployed versions may temporarily differ.",
            ) : tr(
              "Le projet est maintenu sur le profil GitHub public Vedric et hébergé sur GitHub Pages par GitHub, Inc.",
              "The course is maintained under the public Vedric GitHub profile and hosted on GitHub Pages by GitHub, Inc.",
            ),
            [
              ["https://github.com/Vedric", "Vedric"],
              [repo, tr("Code source", "Source code")],
              [
                "https://support.github.com/contact",
                tr("Contacter GitHub", "Contact GitHub"),
              ],
            ],
          ],
          [
            tr("Utilisation des contenus", "Using this material"),
            tr(
              "Les exercices utilisent des données fictives. Vérifie les tarifs, les droits d’accès et la documentation de ta version avant tout déploiement. Les liens externes suivent les conditions de leurs éditeurs. Les marques restent la propriété de leurs titulaires. Vérifie la licence de chaque ressource avant réutilisation.",
              "Exercises use synthetic data. Check pricing, permissions and the documentation for your version before deploying. External sites have their own terms. Trademarks belong to their owners. Check each resource’s license before reusing it.",
            ),
            [
              [
                repo + "/blob/main/CREDITS.md",
                tr("Crédits et origines", "Attribution"),
              ],
              ["./assets/micropython.txt", "MicroPython · MIT"],
              ["./assets/engine-js.txt", "QuickJS · MIT"],
              ["./assets/engine-sql.txt", "SQLite"],
            ],
          ],
        ],
      ],
      privacy: [
        tr("Confidentialité", "Privacy"),
        [
          [
            tr("Sur ton appareil", "On your device"),
            tr(
              "Atlas mémorise la langue, le thème, la vue, les favoris, les leçons lues, les positions de lecture, les tests réussis, les autoévaluations et le meilleur état de complétion des missions de production et des projets de la Forge dans le stockage local du navigateur. Le cache conserve les cours hors connexion. Les voix et visuels documentaires sont mis en cache à la demande. Ces données ne sont pas synchronisées entre appareils.",
              "Atlas stores language, theme, layout, bookmarks, finished lessons, reading positions, quiz completions, self-assessments and best production-drill and Forge project completion status in browser storage. The cache keeps lessons offline and stores narration and documentary images on demand. There is no cross-device sync.",
            ),
          ],
          [
            tr("Réponses et code", "Answers and code"),
            tr(
              "Les brouillons des exercices de raisonnement sont effacés en quittant la leçon. Les brouillons d’entretien, les décisions des missions de production et le code modifié restent en mémoire dans la page. Python, JavaScript et SQL s’exécutent localement. Les brouillons disparaissent au rechargement. Ne saisis aucun secret. Seul un partage volontaire, par exemple un collage dans un assistant externe, transmet ton texte à ce service.",
              "Reasoning exercises clear your scratchpad when you leave the lesson. Interview drafts, production-drill decisions and edits stay in page memory. Python, JavaScript and SQL run locally. Drafts disappear on reload. Never enter secrets. Pasting content into an external assistant shares it with that service.",
            ),
          ],
          [
            tr("Réseau et hébergeur", "Network and hosting"),
            linkedEdition ? tr(
              "Atlas n’intègre ni outil de mesure d’audience ni publicité. La connexion à cette édition utilise les services de ChatGPT Sites. Consulte les politiques de confidentialité de l’hébergeur et des sites externes.",
              "Atlas includes no analytics or ads. Connecting to this edition uses ChatGPT Sites services. Consult the hosting provider’s and external sites’ privacy policies.",
            ) : tr(
              "Atlas n’intègre ni outil de mesure d’audience ni publicité. GitHub Pages enregistre l’adresse IP des visiteurs à des fins de sécurité. Les liens externes et les signalements publics sur GitHub relèvent des politiques des sites concernés.",
              "Atlas includes no analytics or ads. GitHub Pages logs visitors’ IP addresses for security. External links and public issues on GitHub are subject to those sites’ policies.",
            ),
            [
              [
                linkedEdition ? "https://openai.com/policies/privacy-policy/" : "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages",
                linkedEdition ? tr("Confidentialité de l’hébergeur", "Host privacy") : "GitHub Pages",
              ],
              [
                "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
                tr("Confidentialité GitHub", "GitHub privacy"),
              ],
            ],
          ],
          [
            tr("Effacer mes données", "Clearing your data"),
            tr(
              "Pour tout retirer, ferme les onglets Atlas et supprime les données de cette édition du site dans les paramètres de ton navigateur. La progression et la copie hors connexion seront perdues. Les fichiers téléchargés sont à supprimer séparément.",
              "To remove saved data, close Atlas tabs and clear site data for this edition in browser settings. This removes progress and the offline copy. Delete downloaded files separately.",
            ),
          ],
        ],
      ],
      help: [
        tr("Aide et accessibilité", "Help and accessibility"),
        [
          [
            tr("Reprendre le parcours", "Resume learning"),
            tr(
              "Sélectionne les notions dans le schéma. Ouvre « Flux technique » pour suivre les échanges, puis « Terminer la leçon » pour avancer. Les quiz et cas pratiques sont facultatifs. La progression reste dans ce navigateur.",
              "Select concepts in the diagram. Open “Technical flow” to follow the exchanges, then “Finish lesson” to advance. Quizzes and cases are optional. Progress stays in this browser.",
            ),
          ],
          [
            tr("Clavier et affichage", "Keyboard and display"),
            tr(
              "Utilise Tab pour avancer, Maj + Tab pour revenir et Échap pour fermer une fenêtre. Ctrl ou ⌘ + K ouvre la recherche. Dans les schémas, utilise les flèches du clavier ou les commandes de lecture. Réduis les animations dans les réglages de ton appareil.",
              "Use Tab to move forward, Shift + Tab to go back and Escape to close a dialog. Ctrl or ⌘ + K opens search. Use arrow keys or playback controls in diagrams. Reduce motion in your device settings.",
            ),
          ],
          [
            tr("Disponibilité sur cet appareil", "Availability on this device"),
            root.dataset.offline ||
              tr(
                "La disponibilité hors connexion n’est pas confirmée. Ouvre Atlas en ligne pour préparer le cache. Les liens externes restent en ligne.",
                "Offline readiness is unconfirmed. Open Atlas online to prepare the cache. External links require a connection.",
              ),
          ],
          [
            tr("Une erreur dans le cours ?", "Found a mistake?"),
            tr(
              "Indique la page, la langue et le résultat attendu. Le signalement est public. N’inclus aucune donnée sensible. Pour un problème de sécurité, consulte la procédure du projet.",
              "Include the page, language and expected result. Issues are public. Omit sensitive information. For security concerns, follow the project’s reporting process.",
            ),
            [
              [repo + "/issues", tr("Signaler une erreur", "Report an issue")],
              [repo + "/blob/main/SECURITY.md", tr("Sécurité", "Security")],
            ],
          ],
        ],
      ],
    };
  }
  function info(id) {
    const [title, blocks] = pages()[id];
    main.innerHTML = `<article class="infoPage"><a class="link" href="#accueil">${I("back")}Atlas</a><h1>${title}</h1>${blocks.map(([h, p, links = []], i) => `<section><span>0${i + 1}</span><div><h2>${h}</h2><p>${e(p)}</p>${links.length ? `<div class="act">${links.map((link) => external(...link)).join("")}</div>` : ""}${i === 2 && id === "help" ? '<small id="liveCache"></small>' : ""}</div></section>`).join("")}</article>`;
  }
  function footer() {
    const foot = document.querySelector("footer");
    const link = (where, label) => `<a href="#${where}">${label}</a>`;
    const action = (where, label) =>
      `<button data-do="${where}">${label}</button>`;
    const group = (title, items) =>
      `<section><h2>${title}</h2>${items.join("")}</section>`;
    foot.innerHTML = `<div class="wrap"><div class="colophon">
    <div class="signature"><a href="#accueil" class="brand">${$("header .brand").innerHTML}</a><p>${tr("Un carnet de terrain pour comprendre, construire et exploiter des systèmes d’IA.", "A field guide to understanding, building and running AI systems.")}</p><button id="connected" data-do="network"></button></div>
    ${group(tr("Apprendre", "Learn"), [link("modules", tr("Parcours", "Learning path")), link("cloud", "Cloud"), link("schemas", tr("Schémas interactifs", "Interactive diagrams")), link("lexique", tr("Lexique", "Glossary"))])}
    ${group(tr("Pratiquer", "Practice"), [link("ateliers", tr("Ateliers d’ingénierie", "Engineering workshops")), link("forge", tr("La Forge", "The Forge")), link("operations", tr("Salle des opérations", "Operations room")), link("python", tr("Ateliers Python", "Python labs")), link("labos", tr("Laboratoires", "Labs")), link("terrain", tr("Cas d’entreprise", "Business cases")), link("entretiens", tr("Entretiens", "Interview practice"))])}
    ${group(tr("Mon espace", "My learning"), [action("profile", tr("Progression", "Progress")), action("favorites", tr("Favoris", "Bookmarks")), action("gallery", tr("Emblèmes de l’Olympe", "Emblems of Olympus")), action("appearance", tr("Apparence", "Appearance"))])}
    ${group(tr("Ressources", "Resources"), [link("journal", tr("Journal de bord", "Changelog")), action("credits", tr("Sources et crédits", "Sources and credits")), link("help", tr("Aide et accessibilité", "Help and accessibility")), external(repo, "GitHub")])}
    </div><div class="footline"><strong>Atlas AI Engineering</strong>${location.hostname.endsWith(".chatgpt.site")?`<a href="https://ai.atlaspath.dev/">${tr("Site officiel : ai.atlaspath.dev", "Official site: ai.atlaspath.dev")}</a>`:""}${link("about", pages().about[0])}${link("privacy", pages().privacy[0])}<button data-do="up">${tr("Haut de page", "Back to top")} ↑</button></div></div>`;
    foot.hidden = false;
    function connection() {
      const online = navigator.onLine !== false;
      $("#connected").classList.toggle("offline", !online);
      $("#connected").textContent = online
        ? tr("Navigateur en ligne", "Browser online")
        : tr("Hors connexion", "Browser offline");
    }
    connection();
    window.addEventListener("online", connection);
    window.addEventListener("offline", connection);
    new MutationObserver(() => {
      if ($("#liveCache"))
        $("#liveCache").previousElementSibling.textContent =
          root.dataset.offline;
    }).observe(root, { attributes: true, attributeFilter: ["data-offline"] });
  }
  return { appearance, status, footer, info, pages };
})();
