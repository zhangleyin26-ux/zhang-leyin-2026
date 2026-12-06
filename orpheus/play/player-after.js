(() => {
  "use strict";

  let activated = false;

  const activatePreview = () => {
    if (activated || !document.body) {
      return;
    }
    const previewButton = document.getElementById("previewBtn");
    if (!previewButton) {
      window.setTimeout(activatePreview, 30);
      return;
    }
    activated = true;
    document.title = "俄耳甫斯 | Orpheus";
    document.documentElement.classList.add("orpheus-player");
    document.body.classList.add("orpheus-player-body");
    if (!document.body.classList.contains("is-preview-mode")) {
      previewButton.click();
    }
  };

  const lockDocumentTitle = () => {
    if (document.title !== "俄耳甫斯 | Orpheus") {
      document.title = "俄耳甫斯 | Orpheus";
    }
  };

  requestAnimationFrame(activatePreview);
  window.setTimeout(activatePreview, 120);
  window.setTimeout(lockDocumentTitle, 500);
  window.setTimeout(lockDocumentTitle, 1200);

  const titleElement = document.querySelector("title");
  if (titleElement) {
    new MutationObserver(lockDocumentTitle).observe(titleElement, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  }
})();
