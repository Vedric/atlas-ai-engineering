if (
  "serviceWorker" in navigator &&
  window.isSecureContext &&
  location.protocol !== "file:"
) {
  const sw = navigator.serviceWorker;
  const ready = tr(
    "Atlas est disponible hors connexion. Les mises à jour sont automatiques.",
    "Atlas is available offline. Updates are automatic.",
  );
  const unavailable = tr(
    "Le stockage hors connexion n’est pas disponible dans ce navigateur.",
    "Offline storage is unavailable in this browser.",
  );
  const updateStatus = (message) => {
    document.documentElement.dataset.offline = message;
    const status = document.getElementById("offlineInfo");
    if (status) status.textContent = message;
  };

  // A new worker can take over several tabs. Only a fresh, untouched visit
  // can reload automatically. A draft can outlive its editor in the code studio.
  const opened = Date.now();
  let controller = sw.controller;
  // A refresh can restore scrollY before the new worker activates. On this
  // navigation only, use input events to tell restored scroll from active reading.
  const refreshed =
    window.performance?.getEntriesByType?.("navigation")[0]?.type === "reload";
  let interacted = false;
  let reloading = false;
  for (const event of [
    "pointerdown",
    "keydown",
    "input",
    "click",
    "wheel",
    "touchstart",
    ...(refreshed ? [] : ["scroll"]),
    "hashchange",
  ]) {
    window.addEventListener(
      event,
      () => {
        interacted = true;
      },
      {
        once: true,
        capture: true,
        passive: true,
      },
    );
  }
  sw.addEventListener("controllerchange", () => {
    const next = sw.controller;
    if (!next || next === controller || reloading) return;
    const firstInstall = !controller;
    controller = next;
    if (firstInstall) return updateStatus(ready);
    if (
      !interacted &&
      !document.hidden &&
      (refreshed || !window.scrollY) &&
      !document.querySelector(
        "dialog[open], :focus:is(input, textarea, select, [contenteditable])",
      ) &&
      persistent &&
      (Date.now() - opened < 20000 ||
        document.body.classList.contains("coverPage"))
    ) {
      reloading = true;
      location.reload();
      return;
    }
    updateStatus(
      tr(
        "La mise à jour est prête. Tu peux continuer ici. La nouvelle version s’ouvrira au prochain chargement.",
        "An update is ready. Keep working here. The next page load will use the new version.",
      ),
    );
  });

  window.addEventListener("load", async () => {
    try {
      const registration = await sw.register("./sw.js", {
        scope: "./",
        updateViaCache: "none",
      });
      if (registration.active) updateStatus(ready);
      function watchInstall() {
        const worker = registration.installing;
        worker?.addEventListener("statechange", () => {
          if (worker.state === "redundant" && !registration.active)
            updateStatus(unavailable);
        });
      }
      registration.addEventListener("updatefound", watchInstall);
      watchInstall();

      // Navigation already checks for a new worker. Also cover long sessions,
      // restored tabs and devices coming back online without polling in the background.
      let checkedAt = Date.now();
      const check = () => {
        if (
          document.hidden ||
          navigator.onLine === false ||
          registration.installing ||
          Date.now() - checkedAt < 5 * 60 * 1000
        )
          return;
        checkedAt = Date.now();
        registration.update().catch(() => {
          // A temporary outage does not invalidate the last completed installation.
        });
      };
      window.addEventListener("online", () => {
        checkedAt = 0;
        check();
      });
      document.addEventListener("visibilitychange", check);
      window.addEventListener("pageshow", check);
      window.setInterval(check, 60 * 60 * 1000);
    } catch {
      updateStatus(sw.controller ? ready : unavailable);
    }
  });
}
