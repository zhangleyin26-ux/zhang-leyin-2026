/* Seeds the editor with the Orpheus project on a visitor's first visit.
 *
 * The editor boots either with a saved project (returning visitor) or with its
 * empty default project. We only import when the editor still shows that
 * default, and we remember that we seeded this browser so a later visit never
 * overwrites anyone's work — even if localStorage is cleared but IndexedDB is
 * not.
 */
(() => {
  const SOURCE = "./orpheus-project.json";
  const FLAG = "orpheus-editor-seeded-v1";
  const DEFAULT_NAME = "未命名解谜项目";
  const TARGET_NAME = "Orpheus";

  let toasted = null;

  function toast(text) {
    if (toasted) {
      toasted.textContent = text;
      return;
    }
    const el = document.createElement("div");
    el.textContent = text;
    el.style.cssText = [
      "position:fixed",
      "top:18px",
      "left:50%",
      "transform:translateX(-50%)",
      "z-index:9999",
      "padding:12px 20px",
      "border:1px solid rgba(201,162,39,.5)",
      "background:rgba(11,10,9,.94)",
      "color:#f0e7d1",
      "font:16px/1.4 'Microsoft YaHei',sans-serif",
      "letter-spacing:.02em",
      "box-shadow:0 8px 24px rgba(0,0,0,.5)",
      "pointer-events:none",
    ].join(";");
    document.body.appendChild(el);
    toasted = el;
  }

  function dropToast(delay) {
    setTimeout(() => {
      if (toasted) {
        toasted.remove();
        toasted = null;
      }
    }, delay);
  }

  const nameValue = () => {
    const input = document.querySelector("#projectNameInput");
    return input ? input.value.trim() : "";
  };

  function waitFor(predicate, timeout = 60000, step = 250) {
    return new Promise((resolve) => {
      const started = Date.now();
      const tick = () => {
        let ok = false;
        try {
          ok = predicate();
        } catch {}
        if (ok) return resolve(true);
        if (Date.now() - started > timeout) return resolve(false);
        setTimeout(tick, step);
      };
      tick();
    });
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => reject(new Error("script " + src + " failed"));
      document.head.appendChild(script);
    });
  }

  // Prefers the fetchable JSON (works over http and keeps returning visitors
  // from downloading anything). When the page is opened straight from disk the
  // browser blocks that fetch, so fall back to a script that carries the same
  // project as a global.
  async function loadProjectText() {
    if (window.ORPHEUS_PROJECT) {
      return typeof window.ORPHEUS_PROJECT === "string"
        ? window.ORPHEUS_PROJECT
        : JSON.stringify(window.ORPHEUS_PROJECT);
    }

    try {
      const response = await fetch(SOURCE, { cache: "force-cache" });
      if (response.ok) return await response.text();
    } catch (error) {
      console.warn("[orpheus] fetch blocked, trying the bundled script", error);
    }

    await loadScript("./orpheus-project.js");
    if (window.ORPHEUS_PROJECT) {
      return typeof window.ORPHEUS_PROJECT === "string"
        ? window.ORPHEUS_PROJECT
        : JSON.stringify(window.ORPHEUS_PROJECT);
    }
    throw new Error("project data unavailable");
  }

  async function seed() {
    if (localStorage.getItem(FLAG) === "1") return;

    // let the editor restore whatever it already has before judging
    await waitFor(() => nameValue() !== "", 8000);
    await new Promise((r) => setTimeout(r, 2500));
    if (nameValue() !== DEFAULT_NAME) {
      localStorage.setItem(FLAG, "1");
      return;
    }

    toast("正在载入 Orpheus 项目…");
    try {
      const text = await loadProjectText();

      const input = document.querySelector("#projectFileInput");
      if (!input) throw new Error("project input missing");

      const file = new File([text], "orpheus-project.json", {
        type: "application/json",
      });
      const transfer = new DataTransfer();
      transfer.items.add(file);

      // the importer asks for confirmation; accept it until the swap is done
      const originalConfirm = window.confirm;
      window.confirm = () => true;
      try {
        input.files = transfer.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));
        const swapped = await waitFor(
          () => nameValue() === TARGET_NAME,
          90000,
          400
        );
        if (!swapped) throw new Error("import did not complete");
      } finally {
        window.confirm = originalConfirm;
      }

      localStorage.setItem(FLAG, "1");
      toast("已载入 Orpheus 项目 · 95 个场景");
      dropToast(2600);
    } catch (error) {
      console.warn("[orpheus] could not seed the editor", error);
      toast("示例项目未自动载入，可点「导入」选择 orpheus-project.json");
      dropToast(5200);
    }
  }

  if (document.readyState === "complete") {
    setTimeout(seed, 600);
  } else {
    window.addEventListener("load", () => setTimeout(seed, 600));
  }
})();
