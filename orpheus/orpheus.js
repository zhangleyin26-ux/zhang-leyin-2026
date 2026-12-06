(() => {
  const copy = {
    "跳到主要内容": "Skip to content",
    "打开导航": "Open navigation",
    "进入死者的领域，找回死神遗失的棋子。每一次拾取、献祭与回头， 都在问同一个问题：为了回去，你愿意忘记什么？":
      "Descend into the realm of the dead and recover the chess pieces lost by Death. Every object, offering and backward glance asks the same question: what would you forget in order to return?",
    "进入可玩原型": "Enter playable prototype",
    "阅读创作过程": "Read the process",
    "点击式解谜": "Point-and-click puzzle",
    "网页原型": "Web prototype",
    "独立创作": "Solo project",
    "死亡不是终点，而是一场规则不公平的交换。":
      "Death is not an ending. It is an unequal exchange.",
    "把寻找妻子，改写成一场与死神谈判。":
      "Reframe the search for a wife as a negotiation with Death.",
    "Orpheus 从一个熟悉的希腊神话出发，却没有把玩家放在“救回欧律狄刻”的单一路径上。 主角先进入冥界，替死神寻找三枚遗失的棋子。爱只是动机，真正推动游戏的是交易、记忆与代价。":
      "Orpheus begins with a familiar Greek myth, but refuses the single path of rescuing Eurydice. The protagonist enters the underworld to recover three missing chess pieces for Death. Love provides the motive; exchange, memory and cost drive the game.",
    "冥界不是关卡的背景，而是一套有条件的规则。":
      "The underworld is not a backdrop. It is a system of conditions.",
    "我想做的不是一个“更难的密室”，而是一座会记忆玩家选择的地下空间。 每个房间都使用神话人物、仪式物件或一段无法确认的回忆作为入口。 当玩家开始怀疑自己看到的是线索还是误导，叙事与机制才真正重合。":
      "I wanted to build more than a harder escape room. I wanted an underground space that remembers the player's choices. Each room uses a mythic figure, a ritual object or an unreliable memory as its entrance. Narrative and mechanics only become inseparable when the player begins to question whether an image is a clue or a misdirection.",
    "项目引用了路易斯·格丽克的诗句、俄耳甫斯与欧律狄刻的回头禁忌、喀耳刻的变形、 弥诺陶洛斯的兽性以及月相与潮汐。它们不是装饰性引用，而是分别对应 拾取、交换、组合、识别和回退五种玩法。":
      "The project draws on Louise Glück's poetry, the forbidden backward glance of Orpheus and Eurydice, Circe's transformations, the violence of the Minotaur, and lunar phases and tides. These references are not decoration. They map directly onto collection, exchange, combination, recognition and retreat.",
    "记忆作为地图": "Memory as a map",
    "场景不只提供出口，也保留玩家曾经做过什么。道具、对白和声音共同构成一条可重访的路径。":
      "Scenes do more than offer exits. They retain traces of what the player has done, connecting objects, dialogue and sound into a route that can be revisited.",
    "物品作为语言": "Objects as language",
    "圣杯、女巫之手、石剑与月亮碎片不是钥匙，而是可以彼此解释的句子。组合本身就是叙事。":
      "The grail, the witch's hand, the stone sword and the moon shards are not simply keys. They are statements that explain one another. Combination is narrative.",
    "后退也是动作": "Retreat is also an action",
    "“W”既让玩家靠近，也让时间倒流。前进并非天然安全，回头也不只是失败。":
      "Holding W draws the player forward and also pulls time backward. Progress is never inherently safe, and retreat is never only failure.",
    "月相谜题最初被设计成纯粹的规律题，后来加入了“血月不是月相”的排除条件。 这样玩家不只需要排列符号，还要先理解眼前的东西属于哪一种知识体系。":
      "The moon puzzle began as a pure pattern-matching exercise. The exclusion rule that a blood moon is not a phase was added later, so players must identify what kind of knowledge an object belongs to before they can arrange it.",
    "从一张场景图，走到一套能被玩家试错的系统。":
      "From a single scene image to a system players can test, fail and understand.",
    "下面是项目被不断修改的五个节点。每一版都不是单纯增加内容， 而是先找出“玩家为什么看不懂、走不动或听不见”，再决定下一步要改什么。":
      "These are five points in the project's revision history. Each build addressed a concrete failure: why players could not understand, continue or hear what the game was doing.",
    "先让场景 38 成为一个真正可进入的入口。":
      "First, make Scene 38 a real entrance.",
    "最初的目标很具体：不做一张概念页，而是把场景 38 变成能点击、能转场、 能播放声音的试玩入口。标题画面成为叙事门槛，玩家点击之后才进入冥界。":
      "The first goal was deliberately concrete: do not make a concept page, make Scene 38 an interface that can be clicked, transitioned and heard. The title frame becomes a narrative threshold, and the underworld begins only after the player enters.",
    "以原谜题 JSON 作为唯一内容源，不再手写第二套场景。":
      "Use the original puzzle JSON as the single source of truth instead of rebuilding a second set of scenes.",
    "保留原版的镜头比例、像素三角、扫描线和热点反馈。":
      "Preserve the original framing, pixel triangles, scanlines and hotspot feedback.",
    "将网页版固定在场景 38 开始，缩短第一次进入的时间。":
      "Start the web build at Scene 38 to shorten the first entry.",
    "把提示藏进人物关系，而不是弹出一段说明书。":
      "Hide guidance inside relationships between characters.",
    "游荡的亡魂、喀耳刻、弥诺陶洛斯和死神分别承担不同的信息层。 玩家先听到传说，再看到条件，最后才明白“女巫的血肉”和“祭祀圣杯” 为什么会组成同一件道具。":
      "The wandering soul, Circe, the Minotaur and Death each carry a different layer of information. The player first hears the myth, then sees the condition, and only later understands why the witch's flesh and the ritual chalice become one object.",
    "对话分支可以跳转场景，避免长段解释打断探索。":
      "Dialogue choices can move the player between scenes so long explanations do not interrupt exploration.",
    "道具触发对话后可以被消耗，交换感不只停留在文本中。":
      "Items can be consumed after triggering dialogue, making exchange more than a textual idea.",
    "立绘、字号和对话框宽度都按原版运行时保留。":
      "Portraits, type size and dialogue width remain faithful to the original runtime.",
    "让拾取、组合与失败反馈组成一条可读的因果链。":
      "Make collection, combination and failure feedback read as one causal chain.",
    "早期试玩里，玩家能看见物件，却不知道它为什么不能使用。 后来的修改把“需要什么”和“发生了什么”拆开反馈：条件不足时保留结果文本， 条件满足时立刻改变背包、场景和声音。":
      "Early playtests showed objects but gave no reason they could not be used. I separated the feedback for what is needed from what has happened: unmet conditions keep the result text, while valid actions immediately update the inventory, scene and sound.",
    "背包打开时仍可切换场景，减少来回关闭面板的操作。":
      "The inventory remains interactive while scenes change, removing repeated panel closing.",
    "热点名称和编辑器标签从玩家视图移除，只保留叙事文本。":
      "Hotspot names and editor labels were removed from the player view so only story text remains.",
    "物品描述、初始隐藏、最低音乐音量条件均从数据读取。":
      "Item descriptions, initial concealment and minimum-music-volume conditions are all data-driven.",
    "让一次按住，同时表达“前进”与“不舍得离开”。":
      "Let a single held input express both moving forward and refusing to leave.",
    "在独立试验中，我做了“按住 W 向前，松手自动倒放”的视频机制。 它后来被带进 Orpheus 的节奏设计：移动不是按键连发，而是一段可以被身体感受到的 靠近、停顿与回退。":
      "In a separate interaction study, I built a video mechanic that moves forward while W is held and rewinds when released. Its timing became part of Orpheus: movement is not repeated key presses, but a felt sequence of approach, hesitation and retreat.",
    "将倒放速度与输入状态绑定，重新调校响应延迟。":
      "Bind rewind speed to input state and retune response latency.",
    "从普通播放器改为连续时间控制，避免每次归零造成卡顿。":
      "Replace a standard video player with continuous time control to avoid stutter at every reset.",
    "视频、场景与音效统一在同一个时间逻辑里。":
      "Bring video, scene and sound into the same temporal logic.",
    "最后一把钥匙不在道具栏里，而在玩家如何理解月亮。":
      "The final key is not in the inventory. It is in how the player understands the moon.",
    "月相谜题把四个主要月相放进 24 小时钟面，并以血月作为误导。 玩家需要先排除“月食不是月相”，再借由满月升起的时间反推其余位置。 它把前面的神话阅读转换成一次真正的观察。":
      "The moon puzzle places four principal phases on a 24-hour dial and uses a blood moon as a decoy. Players must first exclude an eclipse from the category of phases, then use the full moon's rise time to infer the remaining positions. The earlier mythic reading finally becomes direct observation.",
    "谜题答案来自天象关系，而不是随机数字。":
      "The solution follows astronomical relationships rather than arbitrary numbers.",
    "血月作为视觉诱饵，迫使玩家区分母题与机制。":
      "The blood moon forces players to distinguish a visual motif from a mechanic.",
    "两枚月亮碎片需要分别在不同房间取得，再合成为最终钥匙。":
      "Two moon shards must be found in separate rooms and combined into the final key.",
    "修正 base64 音频提取与自动播放许可，避免音乐被浏览器判定为无效文件。":
      "Corrected base64 audio extraction and autoplay permission so browsers no longer treat the music as invalid.",
    "隐藏“试玩”“文字描述 1”等编辑器标签，让玩家只看到游戏世界。":
      "Removed editor labels such as “Playtest” and “Text Description 1” from the player view.",
    "背包保持可操作，场景切换不断线，减少重复操作。":
      "Kept the inventory active across scene changes to reduce repetitive input.",
    "从单场景试验扩展到 96 个场景、25 件物品与 5 组对话树。":
      "Expanded from a single-scene test to 96 scenes, 25 items and five dialogue trees.",
    "不要相信月亮。": "Do not trust the moon.",
    "先试一次。": "Test it first.",
    "试玩从标题场景开始。点击场景中的物件、人物与像素三角推进故事； 声音会在你第一次进入试玩后开启。":
      "The build begins at the title scene. Click objects, characters and pixel triangles to move through the story. Audio begins after you enter the playable build.",
    "进入冥界": "Enter the underworld",
    "96 个场景，5 组对话，25 件物品。建议佩戴耳机。":
      "96 scenes, five dialogue trees and 25 items. Headphones recommended.",
    "开始试玩": "Start playtest",
    "点击 / W / 背包": "Click / W / Inventory",
    "先与游荡的亡魂交谈，找到祭祀圣杯；再进入地窖，取得女巫之手。 当你看见月亮时，记得血月不是月相。":
      "Speak with the wandering soul to find the ritual chalice, then enter the cellar for the witch's hand. When you reach the moon, remember that a blood moon is not a phase.",
    "全屏打开试玩": "Open full-screen playtest",
    "观察与使用": "Inspect and use",
    "按住前进 / 松手回退": "Hold to advance / release to rewind",
    "查看所得之物": "View collected items",
    "建议使用耳机": "Headphones recommended",
    "我最初在造一个编辑器。后来才意识到，我真正需要设计的是玩家的相信。":
      "I began by building an editor. Only later did I realize I needed to design the player's belief.",
    "张乐吟，游戏设计与关卡设计方向。项目由我独立完成场景、系统、叙事、交互、 网页运行时整理与视觉呈现。":
      "Zhang Leyin works in game and level design. This project was independently developed across scenes, systems, narrative, interaction, web runtime preparation and visual direction.",
    "实时叙事 / 环境叙事 / 点击式解谜":
      "Real-time narrative / Environmental storytelling / Point-and-click puzzles",
    "BNBU 课程项目与持续迭代":
      "BNBU course project and ongoing iteration",
    "这个项目让我第一次清楚看到，“系统做得出来”与“玩家能够相信”之间有很大的距离。 当一个热点能点击、一个道具能组合，并不意味着谜题已经被讲清楚。 真正困难的，是决定哪些信息应该被看见，哪些应该被藏起来，以及失败时玩家是否还能继续尝试。":
      "This project made the distance between “the system works” and “the player believes it” visible to me. A hotspot that can be clicked or an item that can be combined does not mean the puzzle has been communicated. The harder work is deciding what should be visible, what should remain hidden, and whether failure still leaves the player able to continue.",
    "音频损坏、自动播放被拦截、编辑器标签泄漏到玩家视图、背包遮挡场景切换， 这些问题看起来都像技术故障，但它们最终都变成了体验设计问题。 我的调整标准也从“功能是否存在”变成“玩家是否能理解刚刚发生了什么”。":
      "Corrupted audio, blocked autoplay, editor labels leaking into the player view and an inventory that interrupted scene changes all looked like technical faults. Each became an experience design problem. My measure of success shifted from whether a feature existed to whether a player could understand what had just happened.",
    "下一阶段，我希望补齐移动端输入、更明确的失败反馈和章节级存档， 并把 Orpheus 从一段可进入的原型，发展成可以完整试玩、也可以被陌生人独立理解的短篇作品。":
      "Next I want to complete mobile input, clearer failure feedback and chapter-level saves, developing Orpheus from an accessible prototype into a short work that strangers can play and understand without guidance.",
    "一条适合现场演示的观看路径": "A four-minute path for a live demonstration",
    "从“替死神找回棋子”说明交换关系，而不是先讲俄耳甫斯神话梗概。":
      "Begin with the exchange: recovering chess pieces for Death, rather than summarizing the Orpheus myth.",
    "展示场景 38 与第一段对话，让观众看到文字如何变成物件条件。":
      "Show Scene 38 and the first conversation so the audience sees language become an object condition.",
    "演示一次拾取、一次错误使用与一次成功组合，说明反馈如何改变理解。":
      "Demonstrate one pickup, one failed use and one successful combination to show how feedback changes understanding."
    ,
    "以月相谜题收束：最后的答案来自观察和排除，而不是记答案。":
      "Close with the moon puzzle: the answer comes from observation and exclusion, not memorization."
  };

  const labelCopy = {
    "Orpheus 案例导航": "Orpheus case navigation",
    "移动端案例导航": "Mobile case navigation",
    "返回 Orpheus 首页": "Return to Orpheus home",
    "打开导航": "Open navigation",
    "Orpheus 冥界月门场景": "Moon gate in the Orpheus underworld",
    "Orpheus 冥界下行空间": "Descent through the Orpheus underworld",
    "Orpheus 标题场景 38": "Orpheus title scene 38",
    "喀耳刻与冥界走廊场景": "Circe in an underworld corridor",
    "弥诺陶洛斯与献祭仪式场景": "The Minotaur and the offering ritual",
    "Redshot 前进与倒放视觉试验": "Redshot forward and rewind study",
    "Orpheus 月相谜题房间": "Orpheus moon puzzle room",
    "Orpheus 可玩原型封面": "Orpheus playable prototype cover",
    "Orpheus 可玩网页原型": "Orpheus playable web prototype"
  };

  const originals = new WeakMap();
  const languageButton = document.querySelector("[data-case-language]");
  const normalize = (value) => value.replace(/\s+/g, " ").trim();

  const applyLanguage = (language) => {
    const isEnglish = language === "en";
    document.documentElement.lang = isEnglish ? "en" : "zh-CN";
    document.documentElement.dataset.language = language;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (
          node.parentElement?.closest(
            "script, style, noscript, [data-no-translate], .case-language-toggle"
          )
        ) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach((node) => {
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const original = originals.get(node);
      if (!isEnglish) {
        node.nodeValue = original;
        return;
      }
      const key = normalize(original);
      const translated = copy[key];
      if (!translated) {
        node.nodeValue = original;
        return;
      }
      const leading = original.match(/^\s*/)?.[0] || "";
      const trailing = original.match(/\s*$/)?.[0] || "";
      node.nodeValue = `${leading}${translated}${trailing}`;
    });

    document.querySelectorAll("[aria-label], [alt]").forEach((element) => {
      for (const attribute of ["aria-label", "alt"]) {
        if (!element.hasAttribute(attribute)) continue;
        const originalAttribute = `data-original-${attribute}`;
        if (!element.hasAttribute(originalAttribute)) {
          element.setAttribute(originalAttribute, element.getAttribute(attribute));
        }
        const original = element.getAttribute(originalAttribute);
        const translated = isEnglish ? labelCopy[original] : "";
        element.setAttribute(attribute, translated || original);
      }
    });

    document.title = isEnglish
      ? "Orpheus - Zhang Leyin"
      : "Orpheus / 俄耳甫斯 - Zhang Leyin";
    if (languageButton) {
      languageButton.querySelector("span").textContent = isEnglish ? "中文" : "EN";
      languageButton.setAttribute(
        "aria-label",
        isEnglish ? "Switch to Chinese" : "Switch to English"
      );
    }
  };

  let currentLanguage = "en";
  try {
    currentLanguage = localStorage.getItem("orpheus-language") || "en";
  } catch {}
  applyLanguage(currentLanguage);

  languageButton?.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "zh" : "en";
    try {
      localStorage.setItem("orpheus-language", currentLanguage);
    } catch {}
    applyLanguage(currentLanguage);
  });

  const header = document.querySelector("#case-header");
  const menuButton = document.querySelector(".case-menu-toggle");
  const mobileNav = document.querySelector("#case-mobile-nav");
  const progressBar = document.querySelector(".scroll-progress span");
  const navLinks = [...document.querySelectorAll(".case-nav a[href^='#']")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  const revealItems = [...document.querySelectorAll("[data-reveal]")];
  const gameStage = document.querySelector("#game-stage");
  const gameFrame = document.querySelector("#orpheus-game");
  const startButton = document.querySelector("[data-start-game]");

  const closeMenu = () => {
    document.body.classList.remove("nav-open");
    mobileNav.classList.remove("is-open");
    mobileNav.setAttribute("aria-hidden", "true");
    menuButton.setAttribute("aria-expanded", "false");
  };

  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    mobileNav.classList.toggle("is-open", open);
    mobileNav.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("nav-open", open);
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeMenu();
  });

  const updateScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    progressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;

    let current = "";
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 170) current = section.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
    });

    header?.classList.toggle("is-scrolled", window.scrollY > 20);
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealItems.forEach((item) => revealObserver.observe(item));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        });
      },
      { rootMargin: "-30% 0px -58% 0px", threshold: 0 }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const loadGame = () => {
    if (!gameStage || !gameFrame || gameStage.classList.contains("is-loading")) return;
    const source = gameFrame.dataset.src;
    if (!source) return;

    gameStage.classList.add("is-loading");
    gameFrame.addEventListener(
      "load",
      () => {
        gameStage.classList.remove("is-loading");
        gameStage.classList.add("is-loaded");
        gameFrame.focus({ preventScroll: true });
      },
      { once: true }
    );
    gameFrame.src = source;
  };

  startButton?.addEventListener("click", loadGame);

  const loadGameNearViewport = () => {
    if (!gameStage) return;
    const rect = gameStage.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.86) {
      window.removeEventListener("scroll", loadGameNearViewport);
    }
  };
  window.addEventListener("scroll", loadGameNearViewport, { passive: true });
})();
