(() => {
  "use strict";

  const project = window.ORPHEUS_PLAYER_PROJECT;
  if (!project || !Array.isArray(project.scenes)) {
    return;
  }

  const playerProject = JSON.parse(JSON.stringify(project));
  playerProject.savedAt = 9_000_000_000_000_000;
  window.ORPHEUS_PLAYER_PROJECT = playerProject;

  for (const audio of playerProject.audioAssets || []) {
    if (typeof audio.data === "string" && audio.data.startsWith("assets/")) {
      const audioUrl = new URL(audio.data, window.location.href);
      audioUrl.searchParams.set("v", "2");
      audio.data = audioUrl.href;
    }
  }

  let musicBlockedByAutoplay = false;
  const NativeAudio = window.Audio;
  window.Audio = function PlayerAudio(source) {
    const audio = new NativeAudio(source);
    const nativePlay = audio.play.bind(audio);
    audio.play = () => {
      const result = nativePlay();
      Promise.resolve(result).then(
        () => {
          musicBlockedByAutoplay = false;
        },
        (error) => {
          if (error?.name === "NotAllowedError") {
            musicBlockedByAutoplay = true;
          }
        },
      );
      return result;
    };
    return audio;
  };
  window.Audio.prototype = NativeAudio.prototype;

  const unlockMusic = (event) => {
    if (
      !musicBlockedByAutoplay ||
      !document.body?.classList.contains("is-preview-mode")
    ) {
      return;
    }
    const previewButton = document.getElementById("previewBtn");
    if (!previewButton) {
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    musicBlockedByAutoplay = false;

    previewButton.click();
    previewButton.click();

    const blockCurrentClick = (clickEvent) => {
      clickEvent.preventDefault();
      clickEvent.stopImmediatePropagation();
      window.removeEventListener("click", blockCurrentClick, true);
    };
    window.addEventListener("click", blockCurrentClick, true);
    window.setTimeout(
      () => window.removeEventListener("click", blockCurrentClick, true),
      800,
    );
  };
  window.addEventListener("pointerdown", unlockMusic, true);

  const guardKeys = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };
  window.addEventListener("keydown", guardKeys, true);

  try {
    const serializedProject = JSON.stringify(playerProject);
    if (serializedProject.length < 1_500_000) {
      window.localStorage.setItem(
        "mijing-puzzle-editor-v1",
        serializedProject,
      );
    } else {
      window.localStorage.removeItem("mijing-puzzle-editor-v1");
    }
  } catch (error) {
    console.warn("Unable to prepare the player project cache.", error);
  }
})();
