(() => {
  "use strict";

  const project = window.ORPHEUS_PLAYER_PROJECT;
  if (!project || !Array.isArray(project.scenes)) {
    return;
  }

  const resetStorageKey = "mijing-puzzle-editor-v1";
  const resetDatabaseName = "mijing-puzzle-editor";

  // The deployed player is intentionally stateless: every page load starts a
  // fresh playthrough instead of restoring an editor autosave.
  const clearPersistedPlayerState = () => {
    try {
      window.localStorage.removeItem(resetStorageKey);
    } catch (error) {
      console.warn("Unable to clear the player cache.", error);
    }
    try {
      if (window.indexedDB) {
        window.indexedDB.deleteDatabase(resetDatabaseName);
      }
    } catch (error) {
      console.warn("Unable to clear the player database.", error);
    }
  };
  clearPersistedPlayerState();

  const playerProject = JSON.parse(JSON.stringify(project));
  // Preserve the project's configured entry scene (Scene 38). A refresh clears
  // progress but must return to this same entry point, not to scenes[0].
  const entrySceneId =
    typeof playerProject.activeSceneId === "string" &&
    playerProject.activeSceneId
      ? playerProject.activeSceneId
      : playerProject.scenes[0]?.id;
  playerProject.activeSceneId = entrySceneId;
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

  // The editor's unload autosave must not run in the deployed player. It writes
  // a large project snapshot and would make refreshes slower and stateful.
  window.addEventListener(
    "beforeunload",
    (event) => event.stopImmediatePropagation(),
    true,
  );

  // A back/forward-cache restore should also behave like a fresh load.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      window.location.reload();
    }
  });
  window.addEventListener("pagehide", () => {
    try {
      window.localStorage.removeItem(resetStorageKey);
    } catch {}
  });
})();
