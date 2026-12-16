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
    try {
      await navigator.serviceWorker.register("./sw.js", {
        scope: "./",
        updateViaCache: "none",
      });
      const registration = await navigator.serviceWorker.ready;
      if (registration.active)
        updateStatus(
          tr(
            "Atlas est disponible hors connexion dans ce navigateur.",
            "Atlas is available offline in this browser.",
          ),
        );
    } catch {
      updateStatus(
        tr(
          "Le stockage hors connexion n’est pas disponible dans ce navigateur.",
          "Offline storage is unavailable in this browser.",
        ),
      );
    }
  });
}
