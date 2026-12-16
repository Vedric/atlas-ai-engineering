if (
  "serviceWorker" in navigator &&
  window.isSecureContext &&
  location.protocol !== "file:"
) {
  const updateStatus = (message) => {
    document.documentElement.dataset.offline = message;
    const status = document.getElementById("offlineInfo");
    if (status) status.textContent = message;
  };
  window.addEventListener("load", async () => {
    const sw = navigator.serviceWorker;
    const ready = tr(
      "Atlas est disponible hors connexion dans ce navigateur.",
      "Atlas is available offline in this browser.",
    );
    const unavailable = tr(
      "Le stockage hors connexion n’est pas disponible dans ce navigateur.",
      "Offline storage is unavailable in this browser.",
    );
    try {
      const registration = await sw.register("./sw.js", {
        scope: "./",
        updateViaCache: "none",
      });
      const refresh = document.getElementById("refreshAtlas");
      function offerUpdate() {
        if (!registration.active || !registration.waiting || !refresh.hidden)
          return;
        refresh.hidden = false;
        refresh.textContent = tr("Mettre à jour Atlas", "Update Atlas");
        updateStatus(
          tr(
            "Une nouvelle version est prête. Tu peux l’appliquer en bas de page.",
            "An update is ready. Apply it at the bottom of the page.",
          ),
        );
        say(
          tr(
            "Mise à jour disponible en bas de page",
            "Update available in the footer",
          ),
        );
      }
      // Only a reader who opts in reloads. Other tabs can finish their exercises.
      let requested = false;
      refresh.onclick = () => {
        if (!registration.waiting) return location.reload();
        if (
          !window.confirm(
            tr(
              "Recharger Atlas ? La progression enregistrée sera conservée. L’exercice en cours et les brouillons seront fermés.",
              "Reload Atlas? Saved progress will be kept. Your current exercise and unsaved drafts will close.",
            ),
          )
        )
          return;
        requested = true;
        registration.waiting.postMessage("activate-update");
      };
      sw.addEventListener("controllerchange", () => {
        if (requested) location.reload();
        else {
          refresh.hidden = true;
          updateStatus(ready);
        }
      });
      function watchInstall() {
        const worker = registration.installing;
        worker?.addEventListener("statechange", () => {
          if (worker.state === "installed") offerUpdate();
          if (worker.state === "redundant" && !registration.active)
            updateStatus(unavailable);
        });
      }
      registration.addEventListener("updatefound", watchInstall);
      watchInstall();
      if (registration.active) updateStatus(ready);
      offerUpdate();
    } catch {
      updateStatus(unavailable);
    }
  });
}
