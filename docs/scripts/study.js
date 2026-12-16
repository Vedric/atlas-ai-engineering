// Both study rooms draw from the translated course and use its stable item IDs.
const Study = (() => {
  const repeats = (n, make) =>
    Array.from({ length: n }, (_, i) => make(i)).join("");
  const labels = [
    tr("Toutes", "All"),
    tr("À travailler", "Unrated"),
    tr("À revoir", "Review"),
    tr("Acquises", "Confident"),
  ];
  const initial = (t) => fold(t.t)[0].toUpperCase();
  const shuffle = (items) => {
    const shuffled = [...items];
    for (let j = shuffled.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [shuffled[j], shuffled[k]] = [shuffled[k], shuffled[j]];
    }
    return shuffled;
  };

  // Decorative landscape. All text and controls live outside this SVG.
  function panorama(lex) {
    const paper = lex ? "#f8edd8" : "#10283b";
    const ink = lex ? "#173f42" : "#0a2031";
    const sun = lex ? "#ec7547" : "#ffcb79";
    const light = lex ? "#a64227" : "#ffdda0";
    return `<svg class="studyArt" aria-hidden="true" viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <linearGradient id="horizon" x2="0" y2="1">
          <stop stop-color="${paper}"/><stop offset=".57" stop-color="${lex ? "#f5d399" : "#405671"}"/>
          <stop offset=".81" stop-color="${lex ? "#fff1c9" : "#f59462"}"/><stop offset="1" stop-color="${ink}"/>
        </linearGradient>
        <linearGradient id="haze"><stop stop-color="${paper}"/><stop offset=".42" stop-color="${paper}" stop-opacity="0"/></linearGradient>
        <linearGradient id="shining" x2="0" y2="1"><stop stop-color="${sun}"/><stop offset="1" stop-color="${lex ? "#ffbb65" : "#ef6737"}"/></linearGradient>
        <pattern id="ripples" width="57" height="12" patternUnits="userSpaceOnUse"><path d="M0 1h14m6 0h9m-2 7h30" stroke="${light}" opacity=".28" stroke-width=".8"/></pattern>
        <g id="cypress" fill="${ink}"><path d="M0 0C-4 -4 -6 -11 -4 -18L-6 -15Q-7 -26 0 -49Q6 -29 5 -19L4 -21Q8 -8 0 0"/><path d="M-1 -16h2V5h-2Z"/><path stroke="${light}" d="M-3 -10q-2 -10 2 -24" opacity=".45"/></g>
      </defs>
      <path d="M0 0H640V300H0Z" fill="url(#horizon)"/>
      <g transform="translate(${lex ? 410 : 346} 144)">
        <g stroke="${light}" opacity=".7">
          <circle r="126" stroke-width=".6"/><circle r="113" stroke-dasharray="1 5" stroke-width="3"/>
          <circle r="97" stroke-width=".8"/>
          ${repeats(24, (j) => `<path d="M0 -119v-13" transform="rotate(${j * 15})"/>`)}
        </g>
        <circle class="studySun" r="79" fill="url(#shining)"/>
      </g>
      <g class="nightLights" fill="${light}">${repeats(39, (i) => `<circle cx="${((i * 143) % 510) + 120}" cy="${((i * i * 11) % 121) + 5}" r="${(i % 3) * 0.45 + 0.55}"/>`)}
        ${[
          [190, 47],
          [289, 88],
          [457, 32],
          [562, 61],
          [219, 93],
        ]
          .map(
            ([x, y]) =>
              `<path transform="translate(${x},${y})" d="M0 -6L1 -1L5 0L1 1L0 6L-1 1L-5 0L-1 -1Z"/>`,
          )
          .join("")}</g>
      <path d="M0 165L80 146L116 153L206 119L250 130L279 151L300 155L326 171L362 165L400 175L470 140L532 153L580 126L640 130V223H0Z" fill="${lex ? "#dd9962" : "#ab6155"}"/>
      <path d="M0 204L142 119L175 135L191 134L236 160L260 160L305 180L387 191L420 164L456 173L530 148L640 172V240H0Z" fill="${lex ? "#9d8760" : "#664757"}"/>
      <path d="M0 201L120 164L192 171L203 166L277 194L320 193L355 205L425 178L466 191L577 144L640 157V250H0Z" fill="${lex ? "#4d7464" : "#374359"}"/>
      <path d="M0 209H640V300H0Z" fill="${lex ? "#90aca0" : "#275069"}"/>
      <path d="M0 209H640V300H0Z" fill="url(#ripples)"/>
      <path stroke="${sun}" stroke-linecap="round" stroke-width="2" d="M232 210h165m-112 6h89m-95 4h27m7 0h42m-43 5h68m-93 5h30m10 3h26m-16 5h47m-102 5h40m7 2h30m-50 7h34m-11 5h51"/>
      <g class="gulls" stroke="${ink}" stroke-width="2" stroke-linecap="round">
        <path d="M211 86q8 -1 13 5 1 -7 10 -9m-52 21q6 -1 10 3 2 -6 8 -7m56 -34q7 -1 12 3 2 -5 9 -7"/>
      </g>
      ${lex ? libraryArt() : agoraArt()}
      <path d="M0 0H288V300H0Z" fill="url(#haze)" transform="scale(2.2 1)"/>
    </svg>`;
  }
  function agoraArt() {
    return `<path fill="#102536" d="M0 300V238L78 231L145 258L186 256L241 284L265 278L322 243L367 231L372 202L430 182L640 139V300Z"/>
      <path fill="#c77246" d="M222 300L315 254L374 236L396 197L503 192L405 204L384 242L354 243L369 251L309 261Z"/>
      <path fill="#1c4051" d="M382 263L399 221L470 199L439 232L548 197L534 260L640 186V300H229Z"/>
      <g transform="translate(397 55)">
        <path fill="#0d2737" d="M-22 136L13 57H168L190 136Z"/>
        <path fill="#734745" d="M32 65H142V131H32Z"/>
        ${repeats(
          8,
          (i) => `<g transform="translate(${22 * i} 0)">
        <path fill="#e1a56a" d="M3 52H16L18 134H1Z"/><path fill="#713f37" d="M10 55H16L18 134H10Z"/>
        <path d="M5 57L3 129M8 57V129" stroke="#ffe0a2" stroke-width="1.6"/>
        <path d="M-1 48H20V53H18L16 57H3L1 53H-1ZM0 131H19V136H0Z" fill="#febf74"/>
        </g>`,
        )}
        <path fill="#e19554" d="M-11 47L86 3L181 47V53H-11Z"/><path fill="#64383a" d="M-3 40L86 8L171 40Z"/>
        <path d="M-17 42L86 1L189 42M-12 44H183M-12 52H183M-14 136H187" stroke="#ffda92" stroke-width="3"/>
        <path fill="#af6044" d="M-9 45H181V50H-9Z"/><path stroke="#522f34" stroke-width="4" stroke-dasharray="4 7" d="M-7 47H182"/>
        <circle cx="86" cy="28" r="8" fill="#ec9651"/><path d="M52 34L75 28L56 25L32 35M121 34L98 28L116 25L140 35" fill="#cb7249"/>
      </g>
      <g stroke="#ffbf78" fill="#362f38" stroke-width="1.3">${repeats(7, (i) => `<path d="M${381 - i * 3} ${192 + i * 4}h${211 + i * 6}v4h-${211 + i * 6}Z"/>`)}</g>
      <path d="M640 178L590 189L553 222L477 241L453 266L334 279L276 300H640Z" fill="#0b1c2a"/>
      ${[
        [350, 228, 1.3],
        [365, 222, 2],
        [378, 209, 1.2],
        [595, 212, 2.4],
        [619, 201, 3.8],
        [638, 230, 2.2],
        [565, 240, 1.4],
        [166, 263, 1.6],
        [190, 271, 1.2],
      ]
        .map(
          ([x, y, s]) =>
            `<use href="#cypress" transform="translate(${x} ${y}) scale(${s})"/>`,
        )
        .join("")}
      <path d="M190 302Q430 233 660 289M133 301Q430 211 660 267M286 301Q469 259 650 311" fill="none" stroke="#c2885a" stroke-width="2"/>`;
  }
  function libraryArt() {
    return `<use href="#cypress" transform="translate(600 214) scale(2.6)"/><use href="#cypress" transform="translate(576 220) scale(1.7)"/>
      <path d="M191 283Q285 238 416 233L640 190V300H0Z" fill="#173f42"/>
      <path d="M191 300Q290 268 491 251L640 249V300Z" fill="#0a3039"/>
      <g transform="translate(385 229) rotate(-6)">
        <path d="M-161 8Q-90 -12 0 22Q84 -6 160 6L134 -92Q54 -93 0 -59Q-74 -108 -144 -88Z" fill="#a9452c" stroke="#402a2b" stroke-width="6"/>
        <path d="M-156 -2Q-78 -17 0 14Q80 -17 151 0L133 -95Q48 -99 0 -68Q-56 -104 -136 -96Z" fill="#d59650" stroke="#fdeeaf" stroke-width="4"/>
        ${[-1, 1]
          .map(
            (side) => `<g transform="scale(${side} 1)">
          <path d="M0 10Q66 -22 145 -8L130 -105Q53 -114 0 -70Z" fill="#fff1c5" stroke="#ba703c" stroke-width="2"/>
          <path d="M0 10Q49 -54 127 -44Q49 -61 0 2Z" fill="#dfaf6c" opacity=".6"/>
          <path d="M0 8Q39 -35 134 -20L117 -114Q50 -115 0 -70Z" fill="#ffe5ab" stroke="#c07941" stroke-width="2"/>
          <path d="M0 8Q16 -18 50 -25L42 -95Q17 -82 0 -70Z" fill="#854229" opacity=".12"/>
          ${repeats(10, (i) => `<path d="M13 ${-63 + i * 6}Q48 ${-87 + i * 6} ${107 + i} ${-90 + i * 6}" stroke="#8e4d35" stroke-width="${i === 0 ? 4 : 1.55}" opacity=".72"/>`)}
          <path d="M0 8L0 -70L4 -66L8 2Z" fill="#cf8b45"/>
        </g>`,
          )
          .join("")}
        <path d="M44 -9L65 -14L79 48L64 39L57 53Z" fill="#c03e21"/></g>
      <g transform="translate(521 226) rotate(25)">
        <path d="M-3 -31Q-56 -121 7 -229Q29 -186 23 -160L13 -146L29 -156Q34 -126 24 -106L10 -93L24 -98Q16 -56 -3 -31Z" fill="#194e50"/>
        <path d="M-6 3Q-7 -105 5 -209" stroke="#f8c56d" stroke-width="3"/>
        ${repeats(10, (i) => `<path d="M-19 ${-180 + i * 12}l${19 - i * 0.6} 16L18 ${-186 + i * 12}" stroke="#75a088" stroke-width="1.2"/>`)}
      </g>
      <path d="M503 229H541L545 245L557 254V278H486V254L498 244Z" fill="#184247" stroke="#e9b367" stroke-width="3"/><path d="M497 231H546M489 266H554M495 258H551" stroke="#ebaf56" stroke-width="4"/>`;
  }
  // Interface state is transient. Only the existing interview ratings are saved.
  let glossary,
    topic,
    search,
    rating,
    letter,
    target,
    items,
    batch,
    round,
    clock;
  function open(lex, n, review = false) {
    stop();
    glossary = lex;
    const match = lex
      ? terms.find((t) => String(t.id) === n)
      : qs.find((q) => "q" + q.id === n);
    target = match?.id;
    topic = !lex && n && course[Number(n)] ? Number(n) : -1;
    search = match ? (lex ? match.t : match.q) : "";
    rating = review ? 2 : 0;
    letter = "";
    batch = 5;
    browse();
  }
  function hero() {
    const eyebrow = glossary
      ? tr("La bibliothèque", "The library")
      : tr("L’agora", "The agora");
    const count = glossary
      ? terms.length + tr(" notions", " concepts")
      : qs.length + " questions";
    const title = glossary
      ? tr("Lexique de l’IA", "AI glossary")
      : tr("Entretiens techniques", "Technical interviews");
    const line = glossary
      ? tr(
          "Explore les cas d’usage ou teste ta mémoire avec les cartes de révision.",
          "Explore practical examples or test your memory with flashcards.",
        )
      : tr(
          "Réponds à voix haute, compare avec le corrigé et repère les questions à revoir.",
          "Answer out loud, compare with a sample answer and flag questions to revisit.",
        );
    return `<section class="studyHero ${glossary ? "library" : "agora"}">
      ${panorama(glossary)}
      <div class="studyCopy">
        <div class="over">${I(glossary ? "library" : "msg", 17)}${eyebrow} · ${count}</div>
        <h1>${title}</h1><p>${line}</p>
        <div class="studyLaunch">
          <button class="btn" id="start" data-study="start">${I(glossary ? "layers" : "play", 17)}${glossary ? tr("Réviser", "Study cards") : tr("S’entraîner", "Practice")}</button>
          <div class="sel"><select id="batch" aria-label="${tr("Taille de la série", "Session size")}"></select>${I("down", 16)}</div>
        </div>
      </div>
    </section>`;
  }
  const bankTitle = () =>
    glossary
      ? tr("Index des notions", "Concept index")
      : tr("Banque de questions", "Question bank");
  const emblem = (i) =>
    `<img class="studySeal" width="50" height="50" alt="" src="${art[i]}">`;
  const category = (i) =>
    `<span class="studyTopic" style="--tone:${colors[i]}">${course[i].title}</span>`;
  const clearBtn = () =>
    `<button class="link" data-study="clear">${I("repeat", 16)}${tr("Réinitialiser", "Reset")}</button>`;
  function browse() {
    round = null;
    const text = glossary
      ? tr("Rechercher une notion", "Find a concept")
      : tr("Chercher une question", "Find a question");
    main.innerHTML =
      hero() +
      `<section class="catalog" aria-labelledby="studyTitle">
      <div class="studyHeading"><h2 id="studyTitle">${bankTitle()}</h2>
      <span class="studyCount" id="studyCount" role="status"></span></div>
      <div class="bar">${field(glossary ? "lex" : "q", text, search)}${topicSelect(glossary ? "lexTopic" : "topic", topic)}
        ${glossary ? `<div class="sel initialFilter"><select id="initialFilter" aria-label="${tr("Initiale", "First letter")}"></select>${I("down", 16)}</div>` : ""}</div>
      <div class="studyChoices ${glossary ? "letters" : "ratings"}" id="studyChoices" role="group" aria-label="${glossary ? tr("Initiale", "First letter") : tr("Autoévaluation", "Self-assessment")}"></div>
      <div id="${glossary ? "lexItems" : "qItems"}"></div></section>`;
    const box = $(glossary ? "#lex" : "#q");
    box.oninput = () => {
      search = box.value;
      target = undefined;
      letter = "";
      refresh();
    };
    const topics = $(glossary ? "#lexTopic" : "#topic");
    topics.onchange = () => {
      topic = topics.selectedIndex - 1;
      target = undefined;
      letter = "";
      refresh();
    };
    if (glossary)
      $("#initialFilter").onchange = (event) => {
        letter = event.target.value;
        target = undefined;
        refresh();
      };
    $("#batch").onchange = (ev) => (batch = Number(ev.target.value));
    refresh();
  }
  function ratingOf(o) {
    return !state.votes[o.id] ? 1 : state.votes[o.id] === labels[3] ? 3 : 2;
  }
  function select(base, value, cmd, caption, count) {
    return `<button type="button" aria-pressed="${base === value}" data-study="${cmd}:${value}">${caption}${count === undefined ? "" : ` <small>${count}</small>`}</button>`;
  }
  function chooseSize(total) {
    const select = $("#batch");
    const unit = glossary ? tr("carte", "card") : "question";
    const counts = [5, 10].filter((x) => x < total);
    counts.push(total);
    select.innerHTML = counts
      .map(
        (n) =>
          `<option value="${n === total ? 0 : n}">${n} ${unit}${n === 1 ? "" : "s"}</option>`,
      )
      .join("");
    select.value = String(batch >= total ? 0 : batch);
    select.disabled = total === 0;
    $("#start").disabled = !total;
    $("#studyCount").textContent =
      total +
      " " +
      (glossary ? tr("notion", "concept") : "question") +
      (total === 1 ? "" : "s");
  }
  function showCounts(pool) {
    const counts = [pool.length, 0, 0, 0];
    pool.forEach((q) => counts[ratingOf(q)]++);
    $("#studyChoices").innerHTML = labels
      .map((label, j) => select(rating, j, "rateFilter", label, counts[j]))
      .join("");
  }
  function refresh() {
    const needle = fold(search);
    const pool = (glossary ? terms : qs).filter((o) => {
      if (topic >= 0 && topic !== o.i) return false;
      if (glossary && target !== undefined) return target === o.id;
      if (!needle) return true;
      const fields = glossary ? [o.t, o.d, o.x, o.note] : [o.q, o.a];
      return fold([...fields, course[o.i].title].join(" ")).includes(needle);
    });
    const choices = $("#studyChoices");
    if (glossary) {
      const available = new Set(pool.map(initial));
      const compact = $("#initialFilter");
      compact.innerHTML =
        '<option value="">A-Z</option>' +
        Array.from(
          available,
          (c) => `<option value="${e(c)}">${e(c)}</option>`,
        ).join("");
      compact.value = letter;
      choices.innerHTML =
        select(letter, "", "letter", tr("Tout", "All")) +
        Array.from(new Set(terms.map(initial)))
          .map((c) =>
            available.has(c)
              ? select(letter, c, "letter", c)
              : `<span aria-hidden="true">${c}</span>`,
          )
          .join("");
      items = pool.filter((t) => !letter || initial(t) === letter);
    } else {
      showCounts(pool);
      // Alternate topics, keeping the course order within each one.
      items = pool
        .filter((o) => !rating || ratingOf(o) === rating)
        .sort((a, b) => a.position - b.position);
    }
    chooseSize(items.length);
    const result = $(glossary ? "#lexItems" : "#qItems");
    entrances?.disconnect();
    result.innerHTML = !items.length
      ? empty(
          tr("Aucun résultat", "No matches"),
          tr(
            "Modifie ta recherche ou efface les filtres.",
            "Change your search or clear the filters.",
          ),
          clearBtn(),
        )
      : glossary
        ? lexicon()
        : `<div class="questionList">${items.map(question).join("")}</div>`;
    if (items.length && (needle || letter || topic >= 0 || rating))
      result.insertAdjacentHTML(
        "beforeend",
        `<div class="resetStudy">${clearBtn()}</div>`,
      );
    if (!needle && !reduced())
      result
        .querySelectorAll(".conceptCard,.studyQuestion")
        .forEach((el) => entrances?.observe(el));
  }
  function definitionBody(t) {
    return `<div class="definitionBody"><p>${e(t.d)}</p>
    <div class="example"><strong>${tr("En pratique", "In practice")}</strong>${e(t.x)}</div>
    <p class="footnote"><em>* ${e(t.note)}</em></p></div>`;
  }
  function detail(t) {
    return `<div class="studyIdentity">${emblem(t.i)}${category(t.i)}</div>${definitionBody(t)}
      <div class="studyDest"><a class="link" href="#module/${t.i}">${I("book", 17)}${tr("Ouvrir le module", "Open lesson")}</a>
      <a class="link" href="#entretiens/${t.i}">${I("msg", 17)}${tr("Questions du module", "Interview questions")}</a></div>`;
  }
  function lexicon() {
    const current = items.find((t) => t.id === target);
    if (current)
      return `<article class="focusTerm"><h2>${e(current.t)}</h2>${detail(current)}</article>`;
    return `<div class="conceptGrid">${items
      .map(
        (t) => `
      <button class="conceptCard" data-study="term:${t.id}" aria-haspopup="dialog" style="--tone:${colors[t.i]}">
        <span class="studyIdentity">${emblem(t.i)}${category(t.i)}${I("arrow", 19)}</span>
        <strong>${e(t.t)}</strong><span aria-hidden="true" class="meaning">${e(t.d)}</span>
      </button>`,
      )
      .join("")}</div>`;
  }
  function termSheet(id) {
    const t = terms.find((v) => v.id === id);
    if (!t) return;
    const at = items.indexOf(t);
    const links =
      at >= 0 && items.length > 1
        ? `<div class="termSwitch">
      ${iconBtnForTerm(items[(at + items.length - 1) % items.length], true)}
      <span aria-live="polite">${at + 1} / ${items.length}</span>
      ${iconBtnForTerm(items[(at + 1) % items.length], false)}
    </div>`
        : "";
    const switching = modal.open;
    popup(e(t.t), detail(t) + links);
    if (switching) {
      const title = $("#modalName");
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
    }
  }
  document.addEventListener("keydown", (ev) => {
    if (!modal.open || ev.altKey || ev.metaKey || ev.ctrlKey) return;
    const prev = ev.key === "ArrowLeft";
    if (!prev && ev.key !== "ArrowRight") return;
    const button = modal.querySelector(
      prev ? ".termSwitch button:first-child" : ".termSwitch button:last-child",
    );
    if (button) {
      ev.preventDefault();
      button.click();
    }
  });
  function iconBtnForTerm(t, prev) {
    const txt = prev
      ? tr("Notion précédente", "Previous concept")
      : tr("Notion suivante", "Next concept");
    return `<button class="square" aria-label="${txt}" data-study="term:${t.id}">${I(prev ? "back" : "chev", 20)}</button>`;
  }
  function votes(o) {
    return `<div class="studyVotes">${[2, 3].map((n) => `<button aria-pressed="${ratingOf(o) === n}" data-do="vote:${o.id}:${n}" class="btn ${ratingOf(o) === n ? "" : "soft"}">${I(n === 2 ? "repeat" : "check", 17)}${n === 2 ? labels[2] : tr("Acquise", "Confident")}</button>`).join("")}</div>`;
  }
  function ratingLabel(o) {
    return !state.votes[o.id]
      ? ""
      : `<small class="confidence ${ratingOf(o) === 3 ? "positive" : ""}">${ratingOf(o) === 3 ? tr("Acquise", "Confident") : labels[2]}</small>`;
  }
  function question(o) {
    return `<details class="studyQuestion" style="--tone:${colors[o.i]}" id="q${o.id}" ${target === o.id ? "open" : ""}>
      <summary>${emblem(o.i)}<span class="qText"><span class="qMeta">${category(o.i)} ${ratingLabel(o)}</span>${e(o.q)}</span><span class="qPlus">${I("plus", 19)}</span></summary>
      <div class="ans"><strong>${tr("Proposition de réponse", "Sample answer")}</strong><p>${e(o.a)}</p>
      <div class="qTools">${votes(o)}<button class="link" data-study="concepts:${o.i}">${I("library", 17)}${tr("Notions du module", "Key concepts")}</button></div></div>
    </details>`;
  }
  function markQuestion(id, n) {
    const o = qs.find((q) => q.id === id);
    if (!o || ![2, 3].includes(n) || glossary) return;
    if (round && (round.items[round.at] !== o || !round.revealed)) return;
    state.votes[id] = labels[n];
    save();
    if (round) {
      advance(n === 2);
      return;
    }
    if (!rating) {
      const card = $("#q" + id);
      card.querySelector(".qMeta").innerHTML = category(o.i) + ratingLabel(o);
      const old = card.querySelector(".studyVotes");
      old.outerHTML = votes(o);
      card.querySelector("[aria-pressed=true]").focus({ preventScroll: true });
      showCounts(items);
      say(
        n === 2
          ? tr("Question à revoir", "Flagged for review")
          : tr("Question acquise", "Marked as confident"),
      );
      return;
    }
    const pos = items.indexOf(o);
    const card = $("#q" + id);
    const y = card.getBoundingClientRect().top;
    target = id;
    refresh();
    const next =
      $("#q" + id) ||
      $("#qItems details:nth-child(" + Math.min(items.length, pos + 1) + ")");
    if (next) {
      const focus =
        next.id === "q" + id
          ? next.querySelector("[aria-pressed=true]")
          : next.querySelector("summary");
      focus?.focus({ preventScroll: true });
      const delta = next.getBoundingClientRect().top - y;
      if (Math.abs(delta) > 1) window.scrollBy(0, delta);
    } else $("#qItems button")?.focus();
    say(
      n === 2
        ? tr("Question à revoir", "Flagged for review")
        : tr("Question acquise", "Marked as confident"),
    );
  }
  // Session timing is optional, local and independent of self-assessment.
  function pauseClock() {
    if (!clock) return;
    clearInterval(clock.timer);
    clock.elapsed += performance.now() - clock.since;
    clock.timer = null;
    const toggle = $("#timeToggle");
    if (toggle) toggle.textContent = tr("Reprendre", "Resume");
  }
  function toggleClock() {
    if (clock?.timer) {
      pauseClock();
      return;
    }
    const elapsed = clock?.elapsed || 0;
    const since = performance.now();
    const label = $("#studyTime");
    const tick = () => {
      const seconds = Math.floor((elapsed + performance.now() - since) / 1000);
      label.textContent = [Math.floor(seconds / 60), seconds % 60]
        .map((n) => String(n).padStart(2, "0"))
        .join(":");
    };
    clock = { since, elapsed, timer: setInterval(tick, 500) };
    tick();
    $("#timeToggle").textContent = "Pause";
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && clock?.timer) pauseClock();
  });
  function stop() {
    clearInterval(clock?.timer);
    clock = null;
    round = null;
  }
  function stage(content) {
    window.scrollTo(0, 0);
    main.innerHTML = `<div class="studyRoom">
      <button class="link" data-study="exit">${I("back")}${bankTitle()}</button>
      <section class="trainer panel ${glossary ? "memory" : "oral"}">${content}</section>
    </div>`;
    main.focus({ preventScroll: true });
  }
  function start(pool) {
    if (!pool.length) return;
    entrances?.disconnect();
    round = {
      items: shuffle(pool).slice(0, batch || pool.length),
      at: 0,
      review: [],
      revealed: false,
    };
    practice();
  }
  function practice() {
    const { at, items: list } = round,
      o = list[at];
    round.revealed = false;
    const progress = (100 * at) / list.length;
    stage(`<div class="roundTop">
        <div class="studyIdentity">${emblem(o.i)}${category(o.i)}</div>
        <span>${glossary ? tr("Carte", "Card") : "Question"} ${at + 1} / ${list.length}</span></div>
        <div class="progress"><i style="width:${progress}%"></i></div>
        <h1>${e(glossary ? o.t : o.q)}</h1>
        ${
          glossary
            ? `<p>${tr("Quelle définition donnerais-tu ? Trouve un exemple avant de retourner la carte.", "How would you define this term? Think of an example before turning the card over.")}</p>`
            : `<div class="timeRow"><label for="draft">${tr("Ta réponse", "Your answer")}</label>
        <button id="timeToggle" class="link" data-study="time">${tr("Chronométrer", "Start timer")}</button><span id="studyTime" role="timer">00:00</span></div>
        <textarea id="draft" autocomplete="off" placeholder="${tr("Brouillon facultatif, non enregistré", "Optional draft, never saved")}"></textarea>`
        }
        <div id="corr"><button class="btn" data-do="reveal">${I(glossary ? "repeat" : "result", 18)}${glossary ? tr("Retourner la carte", "Turn card over") : tr("Voir le corrigé", "Show sample answer")}</button></div>`);
  }
  function reveal() {
    if (!round || round.revealed) return;
    const o = round.items[round.at];
    if (!o) return;
    round.revealed = true;
    if (clock?.timer) pauseClock();
    if ($("#timeToggle")) $("#timeToggle").hidden = true;
    const correction = $("#corr");
    correction.innerHTML = glossary
      ? `${definitionBody(o)}
        <div class="studyVotes"><button class="btn soft" data-study="again">${I("repeat", 17)}${labels[2]}</button>
        <button class="btn" data-study="know">${I("check", 17)}${tr("Je connais", "I know it")}</button></div>`
      : `<div class="example"><strong>${tr("Proposition de réponse", "Sample answer")}</strong>${e(o.a)}</div>
      <p class="notice">${tr("Compare les points clés puis évalue ta réponse pour continuer.", "Compare the key points, then rate your answer to continue.")}</p>${votes(o)}`;
    correction.tabIndex = -1;
    correction.focus({ preventScroll: true });
    moveTo(correction, "nearest");
  }
  function advance(needsReview) {
    if (!round?.revealed) return;
    clearInterval(clock?.timer);
    clock = null;
    if (needsReview) round.review.push(round.items[round.at]);
    if (++round.at < round.items.length) {
      practice();
      return;
    }
    const missed = round.review.length,
      total = round.items.length;
    const done = total - missed;
    stage(`<div class="studyScore">
       <div class="scoreDisk" style="--pct:${(100 * done) / total}%"><strong>${done}/${total}</strong></div>
       <div><span class="over">${tr("Autoévaluation", "Self-assessment")}</span><h1>${tr("Série terminée", "Session complete")}</h1>
       <p>${missed ? tr("Reprends les points à revoir pendant qu’ils sont encore frais.", "Revisit the items you flagged while they’re still fresh.") : tr("Tu as marqué toute la série comme acquise.", "You marked every item as confident.")}</p></div></div>
       ${missed ? `<ul class="recap">${round.review.map((x) => `<li>${e(glossary ? x.t : x.q)}</li>`).join("")}</ul>` : ""}
       <div class="act">${missed ? `<button class="btn" data-study="retry">${I("repeat", 17)}${tr("Revoir", "Review")} (${missed})</button>` : ""}
       <button class="btn ${missed ? "soft" : ""}" data-study="exit">${tr("Terminer", "Finish")}</button></div>`);
  }
  function action(cmd, v) {
    if (cmd === "letter" || cmd === "rateFilter") {
      target = undefined;
      if (cmd === "letter") letter = v;
      else rating = +v;
      refresh();
      all("#studyChoices [aria-pressed=true]", (b) =>
        b.focus({ preventScroll: true }),
      );
    } else if (cmd === "clear") {
      go(glossary ? "lexique" : "entretiens");
    } else if (cmd === "term") {
      termSheet(+v);
    } else if (cmd === "concepts") {
      popup(
        course[+v].title,
        `<div class="relatedTerms">${terms
          .filter((t) => t.i === +v)
          .map((t) => definition([t.t, t.d, t.x, t.note]))
          .join(
            "",
          )}</div><a class="link" href="#module/${+v}">${I("book", 17)}${tr("Voir le module", "View lesson")}</a>`,
      );
    } else if (cmd === "start") start(items);
    else if (cmd === "time") toggleClock();
    else if (cmd === "exit") {
      stop();
      browse();
      scrollTo(0, 0);
      main.focus({ preventScroll: true });
    } else if (cmd === "retry") start(round.review);
    else if (cmd === "again" || cmd === "know") advance(cmd === "again");
  }
  document.addEventListener("click", (ev) => {
    const command = ev.target.closest("[data-study]")?.dataset.study;
    if (command) action(...command.split(":"));
  });
  return { open, stop, markQuestion, reveal, labels };
})();
