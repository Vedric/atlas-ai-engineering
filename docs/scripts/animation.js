// SVG coordinates are local to the diagram. Explanations stay in the document flow.
const Theatre = (() => {
  const gold = "#ffc378",
    ivory = "#fff3d4",
    mint = "#7ad9c0",
    red = "#ff987c",
    sky = "#9ecffe",
    dim = "#48627a";
  const M = AtlasMetrics;
  let frame = 0,
    film = 0,
    value = 0,
    clock = null,
    speed = 6500;
  const line = (x, y, u, v, c = dim, w = 2, attr = "") =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${attr}/>`;
  const dot = (x, y, c, r = 5) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const box = (x, y, w, h, c, r = 6) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const txt = (x, y, s, c = ivory, size = 15, a = "middle") =>
    `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${a}" font-family="DM, sans-serif" font-weight="700">${s}</text>`;
  const dash = 'stroke-dasharray="4 5"';
  const group = (j, str, kind = "draw") =>
    `<g class="${frame < j ? "later" : frame === j ? kind : "past"}">${str}</g>`;
  const sum = (n) => fmt(n, 3);
  function geometry(a) {
    const c = M.cosine(a),
      x = 210 + 146 * c,
      y = 187 - 146 * Math.sin((a * Math.PI) / 180);
    const s =
      line(32, 187, 388, 187) +
      line(210, 24, 210, 198) +
      '<path d="M64 187 A146 146 0 0 1 356 187" stroke="#688196" fill="none" stroke-dasharray="3 5"/>' +
      txt(64, 211, "−1") +
      txt(210, 211, 0) +
      txt(356, 211, "+1") +
      group(0, line(210, 187, 356, 187, gold, 6) + dot(356, 187, gold, 7)) +
      group(1, line(210, 187, x, y, mint, 4) + dot(x, y, mint, 6)) +
      group(2, line(x, y, x, 187, red, 2, dash) + dot(x, 187, red, 5)) +
      dot(210, 187, ivory, 4) +
      txt(22, 24, a + "°", mint, 20, "start") +
      group(3, txt(399, 24, sum(c), red, 19, "end"), "rise");
    return [
      s,
      [
        ["Requête", gold],
        ["Clause", mint],
        ["Projection", red],
      ],
      "cos(" + a + "°) " + (Number.isInteger(c) ? "=" : "≈") + " " + sum(c),
      "Les deux vecteurs ont une longueur de 1. La projection donne leur similarité.",
    ];
  }
  function claims(v) {
    const { h, n, fidelity, coverage } = M.grounding(v);
    let s = txt(84, 23, "Rapport") + txt(336, 23, "Résumé");
    ["12 M€", "+8 %", "Marge stable", "Italie"].forEach((label, j) => {
      const y = 55 + 44 * j,
        shown = j < n,
        ok = j < h;
      if (j < 3)
        s += group(
          0,
          box(20, y - 16, 128, 32, "#264967") + txt(84, y + 5, label),
        );
      s += group(
        1,
        box(272, y - 16, 128, 32, shown ? "#264967" : "#20384b") +
          txt(336, y + 5, shown ? label : "Omis", shown ? ivory : "#a1b5c5"),
      );
      if (shown)
        s += group(
          2,
          line(ok ? 148 : 223, y, 272, y, ok ? mint : red, 3) +
            txt(208, y - 6, ok ? "Oui" : "?", ok ? mint : red),
        );
    });
    return [
      s,
      [
        ["Étayé", mint],
        ["Sans preuve", red],
      ],
      "Fidélité " +
        (n ? pct(fidelity) : "indéfinie") +
        " · Couverture " +
        pct(coverage),
      n
        ? h +
          " sur " +
          n +
          " affirmations étayées. " +
          h +
          " sur 3 faits attendus restitués."
        : "Aucune affirmation émise. La division par zéro est indéfinie.",
    ];
  }
  function pathFlow(i, v) {
    const pay = i === 2;
    const result = pay
      ? ["Rendre le reçu", "Suspendre", "Reprise à évaluer"][v]
      : ["Lecture limitée", "Accès refusé", "Accès refusé", "Lecture bloquée"][
          v
        ];
    const labels = pay
      ? [
          "Commande 42",
          "Réponse perdue",
          ["Reçu retrouvé", "Statut inconnu", "Échec confirmé"][v],
          result,
        ]
      : [
          "École Athènes",
          v === 1 ? "Dossier Sparte" : "Dossier Athènes",
          ["Droit valide", "Autre école", "Droit retiré", "Indisponible"][v],
          result,
        ];
    const color = [
      sky,
      pay ? red : sky,
      v === 0 ? mint : gold,
      v === 0 ? mint : red,
    ];
    let s = "";
    const centers = [
      [105, 48],
      [315, 48],
      [315, 170],
      [105, 170],
    ];
    centers.forEach(([x, y], j) => {
      const c = color[j],
        a = centers[j - 1];
      if (j) s += group(j, line(a[0], a[1], x, y, c, 3));
    });
    centers.forEach(([x, y], j) => {
      const c = color[j];
      s += group(
        j,
        box(x - 88, y - 29, 176, 58, c, 10) +
          box(x - 86, y - 27, 172, 54, "#192f45", 9) +
          txt(x, y + 5, labels[j], c, 16),
        "rise",
      );
    });
    return [
      s,
      [
        ["Contexte", sky],
        ["Accord", mint],
        ["À vérifier", gold],
        ["Arrêt ou incident", red],
      ],
      result,
      pay
        ? [
            "Le reçu termine la demande. Aucun second versement.",
            "Conserver la référence et vérifier à nouveau avant toute écriture.",
            "Aucun nouvel envoi sans vérifier les règles du prestataire.",
          ][v]
        : [
            "Le service peut lire les seuls champs prévus.",
            "Le dossier relève d’une autre école.",
            "L’ancien droit ne suffit plus.",
            "La décision manque. La lecture reste bloquée.",
          ][v],
    ];
  }
  function classification(v) {
    const { scores, positives } = M.tickets(),
      [tp, fp, fn, tn] = M.classify(v);
    let s = "",
      X = (x) => 32 + 3.56 * x;
    [0, 1].forEach((j) => {
      s +=
        txt(
          32,
          24 + j * 84,
          j ? "Ordinaires" : "Urgences",
          ivory,
          15,
          "start",
        ) + line(32, 57 + j * 84, 388, 57 + j * 84);
    });
    scores.forEach((score, j) => {
      const urgent = positives.has(j),
        emit = score >= v;
      s += group(
        0,
        dot(
          X(score),
          57 + (urgent ? 0 : 84) + (j % 2 ? 7 : -7),
          frame < 2 ? sky : emit === urgent ? mint : red,
          7,
        ),
        "rise",
      );
    });
    s +=
      group(
        1,
        line(X(v), 33, X(v), 170, gold, 3) + txt(X(v), 190, v + " %", gold, 14),
      ) + txt(210, 215, "Score du dossier", ivory, 14);
    return [
      s,
      [
        ["Seuil", gold],
        ["Décision correcte", mint],
        ["Erreur", red],
      ],
      fmt(fp * 4 + fn * 15) + " € de coût simulé",
      tp +
        " urgences détectées sur 5. " +
        fp +
        " fausses alertes × 4 € + " +
        fn +
        " urgences manquées × 15 €.",
    ];
  }
  function attention(v) {
    const scores = [0, v, 1],
      vals = [1, 4, 2],
      { w, out } = M.attention(scores, vals);
    let s =
      txt(69, 22, "Token") + txt(198, 22, "Poids") + txt(355, 22, "Valeur");
    ["Le", "train", "arrive"].forEach((name, j) => {
      const y = 59 + j * 61,
        c = [sky, gold, mint][j];
      s += group(
        0,
        box(14, y - 19, 104, 38, "#274562") + txt(66, y + 6, name, c, 18),
        "rise",
      );
      s += group(
        1,
        txt(135, y + 19, "score " + fmt(scores[j]), ivory, 14, "start"),
      );
      s += group(
        2,
        box(135, y - 13, 160, 11, dim) +
          box(135, y - 13, w[j] * 160, 11, c) +
          txt(298, y + 19, pct(w[j]), c, 14, "end"),
      );
      s += group(
        3,
        dot(356, y, c, 20) + txt(356, y + 6, vals[j], "#10263d", 18),
        "rise",
      );
    });
    return [
      s,
      [
        ["Le", sky],
        ["train", gold],
        ["arrive", mint],
      ],
      "Sortie pondérée ≈ " + sum(out),
      "On multiplie chaque poids par la valeur de sa ligne, puis on additionne. Les poids affichés sont arrondis.",
    ];
  }
  function adapter(v) {
    const r = 2 ** (v + 1),
      { base, add } = M.lora(4096, r, 1, 1),
      t = 8 + v * 7;
    let s =
      group(
        0,
        box(16, 54, 112, 112, sky) +
          txt(72, 34, "W", sky, 19) +
          txt(72, 196, "4 096 × 4 096"),
      ) +
      txt(153, 115, "+", ivory, 24) +
      group(
        1,
        box(292, 110 - t / 2, 112, t, gold) +
          txt(348, 34, "A", gold, 19) +
          txt(348, 196, r + " × 4 096"),
      ) +
      group(
        2,
        box(212 - t / 2, 54, t, 112, mint) +
          txt(212, 34, "B", mint, 19) +
          txt(212, 196, "4 096 × " + r),
      ) +
      group(3, txt(267, 115, "×", ivory, 23), "rise");
    return [
      s,
      [
        ["Base gelée", sky],
        ["Réduction", gold],
        ["Expansion", mint],
      ],
      fmt(add) + " poids ajoutés",
      "2 × 4 096 × " +
        r +
        " = " +
        fmt(add) +
        ", soit " +
        pct(add / base, 3) +
        " des " +
        fmt(base) +
        " poids de W. Échelle s = 1 sur le schéma.",
    ];
  }
  function memory(v) {
    const { weights, kv, total } = M.memory(8, 16, 4096, v, 3);
    const X = (n) => 27 + 12 * n,
      c = total > 24 ? red : mint;
    let s =
      txt(27, 30, "Mémoire cumulée", ivory, 16, "start") +
      box(27, 74, 360, 61, "#345069");
    let offset = 0;
    [
      [weights, sky],
      [3, gold],
      [kv, mint],
    ].forEach(([n, color], j) => {
      s += group(j, box(X(offset), 74, n * 12, 61, color, 1));
      offset += n;
    });
    for (let j = 1; j < v; j++)
      s += group(
        2,
        line(
          X(weights + 3 + j * 0.5),
          74,
          X(weights + 3 + j * 0.5),
          135,
          "#152c40",
          1,
        ),
      );
    s +=
      line(X(24), 57, X(24), 148, ivory, 3) +
      txt(X(24), 48, "24 Gio", ivory, 14);
    [0, 6, 12, 18, 24, 30].forEach((k) => (s += txt(X(k), 170, k)));
    s += group(
      3,
      txt(
        210,
        209,
        (total > 24 ? "Dépassement de " : "Marge de ") +
          fmt(Math.abs(total - 24), 2) +
          " Gio",
        c,
        17,
      ),
      "rise",
    );
    return [
      s,
      [
        ["Poids", sky],
        ["Réserve", gold],
        ["Cache KV", mint],
      ],
      fmt(total, 2) + " Gio pour 24 Gio",
      fmt(weights, 2) +
        " Gio de poids + 3 Gio de réserve + " +
        fmt(kv) +
        " Gio de cache. Chaque tranche verte représente une séquence.",
    ];
  }
  function waterfall(v) {
    const { start, end, cumulative } = M.trace(v),
      X = (n) => 20 + (380 * n) / 1100;
    let s = "";
    [
      ["Recherche", 0, v, sky],
      ["Catalogue", 0, 300, mint],
      ["Génération", start, 400, gold],
    ].forEach(([name, a, n, c], j) => {
      const y = 30 + 52 * j;
      s += group(
        j === 2 ? 2 : 0,
        txt(20, y, name + " · " + n + " ms", ivory, 15, "start") +
          line(20, y + 16, 400, y + 16, dim, 1) +
          box(X(a), y + 9, X(n) - 20, 14, c),
      );
    });
    s +=
      group(1, line(X(start), 39, X(start), 158, ivory, 2, dash)) +
      group(
        3,
        line(20, 181, X(end), 181, red, 3) +
          dot(X(end), 181, red) +
          txt(20, 209, "0 ms", ivory, 14, "start") +
          txt(X(end), 209, end + " ms", red, 16, "end"),
      );
    return [
      s,
      [
        ["Recherche", sky],
        ["Catalogue", mint],
        ["Génération", gold],
        ["Total", red],
      ],
      end + " ms écoulées",
      "max(" +
        v +
        ", 300) + 400 = " +
        end +
        " ms. Additionner les opérations donnerait " +
        fmt(cumulative) +
        " ms de travail cumulé.",
    ];
  }
  const drawers = [
    geometry,
    claims,
    (v) => pathFlow(2, v),
    classification,
    attention,
    adapter,
    memory,
    (v) => pathFlow(7, v),
    waterfall,
  ];
  function controlHtml(c) {
    const [title, options, max, step, v, u] = c;
    const choices = Array.isArray(options);
    value = choices ? max : v;
    return `<div class="tune"><label for="tune">${title}<output id="amount"></output></label>${choices ? `<select id="tune">${options.map((t, i) => `<option value="${i}" ${i === value ? "selected" : ""}>${t}</option>`).join("")}</select>` : `<input type="range" id="tune" value="${v}" min="${options}" max="${max}" step="${step}">`}</div>`;
  }
  function draw(direct = false) {
    const scene = scenes[film],
      [svg, items, headline, sub] = drawers[film](value);
    if (!$("#screen")) return;
    const [name, copy] = scene.steps[frame];
    $("#screen").classList.toggle("direct", direct);
    $("#screen").innerHTML =
      `<svg role="img" aria-label="${e(headline)}. ${e(sub)}" viewBox="0 0 420 224">${svg}</svg><div class="swatches">${items.map(([t, c]) => `<span><i style="background:${c}"></i>${t}</span>`).join("")}</div>`;
    $("#finding").innerHTML = `<strong>${headline}</strong><p>${sub}</p>`;
    $("#caption").innerHTML =
      `<div class="over">Étape ${frame + 1} sur 4</div><h2>${name}</h2><p>${copy}</p>`;
    if (!Array.isArray(scene.control[1])) {
      $("#amount").textContent = fmt(value) + scene.control[5];
      $("#tune").setAttribute("aria-valuetext", $("#amount").textContent);
    }
    all("[data-frame]", (btn, j) => {
      btn.setAttribute("aria-pressed", j === frame);
      btn.classList.toggle("filled", j <= frame);
    });
    $("#prev").disabled = frame === 0;
    $("#next").disabled = frame === 3;
    playLabel();
  }
  function playLabel() {
    if ($("#playFilm"))
      $("#playFilm").innerHTML = clock
        ? "Pause"
        : I(frame === 3 ? "repeat" : "play", 16) +
          (frame === 3 ? "Rejouer" : "Lecture");
  }
  function stop() {
    clearInterval(clock);
    clock = null;
    playLabel();
  }
  function play() {
    if (clock) {
      stop();
      return;
    }
    if (frame === 3) frame = 0;
    clock = setInterval(() => {
      if (!$("#screen") || document.hidden) {
        stop();
        return;
      }
      frame++;
      if (frame >= 3) stop();
      draw();
    }, speed);
    draw();
  }
  function view(i) {
    film = i;
    frame = 0;
    const scene = scenes[i];
    main.innerHTML = `<div class="sceneNav"><a href="#module/${i}" class="link">${I("book", 18)}${course[i].title}</a><label class="picker">Animation<select aria-label="Choisir une animation" id="scenePicker">${scenes.map((s, j) => `<option value="${j}" ${i === j ? "selected" : ""}>${course[j].title}</option>`).join("")}</select></label></div>
 <div class="stageIntro"><img src="${art[i]}" alt=""><div><span class="over">${myth[i][0]}</span><h1>${scene.title}</h1><p>${scene.lead}</p></div></div>
 <div class="player"><div class="slate"><div id="screen"></div>
 <div class="controlbar"><div class="segments">${scene.steps.map(([name], j) => `<button data-frame="${j}" aria-label="Étape ${j + 1}, ${name}"></button>`).join("")}</div>
 <div class="playrow"><button id="playFilm" class="btn"></button><button id="prev" aria-label="Étape précédente">${I("back")}</button><button id="next" aria-label="Étape suivante">${I("chev")}</button><select id="pace" aria-label="Vitesse de lecture"><option value="10000">Lente</option><option value="6500" selected>Normale</option><option value="3800">Rapide</option></select></div></div></div>
 <div class="script"><div id="caption" aria-live="polite"></div>${controlHtml(scene.control)}<div id="finding" aria-live="polite"></div></div></div>
 <div class="stageFoot"><p><strong>Limites de la simulation. </strong>${scene.limit}</p>${refs({ refs: [scene.ref] })}</div>
 <div class="act"><a href="#terrain/${i}" class="btn">${I("flow", 18)}Prendre une décision</a><a href="#labos/${course[i].lab}" class="btn soft">${I("lab", 18)}Laboratoire</a></div>
 <h2 class="gap">Toutes les animations</h2><div class="reels">${scenes.map((s, j) => `<a href="#animations/${j}" ${i === j ? 'aria-current="page"' : ""}><img src="${art[j]}" alt=""><span><small>${course[j].title}</small>${s.title}</span></a>`).join("")}</div>`;
    speed = 6500;
    $("#scenePicker").onchange = (ev) => go("animations/" + ev.target.value);
    $("#playFilm").onclick = play;
    $("#pace").onchange = (ev) => {
      speed = +ev.target.value;
      if (clock) {
        stop();
        play();
      }
    };
    function seek(j) {
      stop();
      frame = j;
      draw();
    }
    $("#prev").onclick = () => seek(Math.max(0, frame - 1));
    $("#next").onclick = () => seek(Math.min(3, frame + 1));
    all("[data-frame]", (btn, j) => (btn.onclick = () => seek(j)));
    $("#tune").oninput = (ev) => {
      stop();
      value = +ev.target.value;
      frame = 3;
      draw(true);
    };
    $("#tune").onchange = $("#tune").oninput;
    draw();
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  return { view, stop };
})();
