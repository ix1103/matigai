(() => {
  const STORAGE_KEY = "machigai_land_progress_v1";
  const MINI_KEY = "machigai_land_mini_v1";

  let currentScreen = "title";
  let prevScreenBeforeStamps = "title";
  let selectViewMode = "map"; // "map" | "grid"
  let currentIslandId = "island_picnic";
  let usedHintInStage = false;
  const SOUND_KEY = "machigai_land_sound_v1";
  const MISS_LIMIT = 3; // つづけて まちがえたら ヒントに さそう
  const IDLE_MS = 20000; // てが とまったら ヒントに さそう
  const filters = { level: "all", style: "all" };
  let missStreak = 0;
  let idleTimer = null;
  let clearTimer = null;
  let currentStageIndex = 0;
  let foundIds = new Set();
  let soundEnabled = loadSound();
  let audioCtx = null;
  let hintTimer = null;
  let confettiAnimId = null;
  let clearedStages = loadProgress();
  let miniClears = loadMiniClears();

  // 画面セクション
  const screens = {
    title: document.getElementById("screen-title"),
    select: document.getElementById("screen-select"),
    play: document.getElementById("screen-play"),
    stamps: document.getElementById("screen-stamps"),
    puzzle: document.getElementById("screen-puzzle"),
    findcrop: document.getElementById("screen-findcrop"),
    memory: document.getElementById("screen-memory")
  };

  // DOM要素
  const titleStampCount = document.getElementById("title-stamp-count");
  const stageGrid = document.getElementById("stage-grid");
  const stampGrid = document.getElementById("stamp-grid");
  const stampBookLead = document.getElementById("stamp-book-lead");

  const playStageTitle = document.getElementById("play-stage-title");
  const instructionTextEl = document.getElementById("instruction-text");
  const progressDotsEl = document.getElementById("progress-dots");
  const boardsWrapper = document.querySelector(".boards-wrapper");
  const imgOrig = document.getElementById("img-orig");
  const imgDiff = document.getElementById("img-diff");
  const stageOrig = document.getElementById("stage-orig");
  const stageDiff = document.getElementById("stage-diff");
  const overlayOrig = document.getElementById("overlay-orig");
  const overlayDiff = document.getElementById("overlay-diff");
  const feedbackMessage = document.getElementById("feedback-message");
  const cheerAvatar = document.getElementById("cheer-avatar");

  const clearModal = document.getElementById("clear-modal");
  const popBanner = document.getElementById("pop-banner");
  const rewardStampEmoji = document.getElementById("reward-stamp-emoji");
  const rewardStampName = document.getElementById("reward-stamp-name");
  const btnNextStage = document.getElementById("btn-next-stage");
  const confettiCanvas = document.getElementById("confetti-canvas");
  const resetModal = document.getElementById("reset-modal");
  const btnHint = document.getElementById("btn-hint");
  const btnContinue = document.getElementById("btn-continue");
  let popTimer = null;

  // 記録の読み込み・保存（localStorage）
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clearedStages));
    } catch {
      // プライベートブラウザ等で保存できない場合は無視
    }
  }

  function loadMiniClears() {
    try {
      const raw = localStorage.getItem(MINI_KEY);
      return raw ? JSON.parse(raw) : { puzzle: 0, findcrop: 0, memory: 0 };
    } catch {
      return { puzzle: 0, findcrop: 0, memory: 0 };
    }
  }

  function recordMiniClear(kind) {
    miniClears[kind] = (miniClears[kind] || 0) + 1;
    try { localStorage.setItem(MINI_KEY, JSON.stringify(miniClears)); } catch {}
  }

  function loadSound() {
    try {
      return localStorage.getItem(SOUND_KEY) !== "off";
    } catch {
      return true;
    }
  }

  function saveSound() {
    try {
      localStorage.setItem(SOUND_KEY, soundEnabled ? "on" : "off");
    } catch {
      // 保存できない場合は無視
    }
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  // 効果音（assets/se/*.mp3 を優先再生し、失敗時はWeb Audioへフォールバック）
  const SE_FILES = {
    button: "assets/se/button.mp3?v=2",
    correct: "assets/se/correct.mp3?v=2",
    miss: "assets/se/miss.mp3?v=2",
    hint: "assets/se/hint.mp3?v=2",
    clear: "assets/se/clear.mp3?v=2"
  };

  function playSe(key, volume = 0.7, fallbackFn = null) {
    if (!soundEnabled) return;
    const src = SE_FILES[key];
    if (src) {
      try {
        const audio = new Audio(src);
        audio.volume = volume;
        const p = audio.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => { if (fallbackFn) fallbackFn(); });
        }
        return;
      } catch {
        // fallback below
      }
    }
    if (fallbackFn) fallbackFn();
  }

  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type = "sine", volume = 0.22) {
    if (!soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playButtonSound() {
    playSe("button", 0.55, () => playTone(660, 0, 0.09, "triangle", 0.16));
  }

  function playCorrectSound() {
    playSe("correct", 0.75, () => {
      playTone(880, 0, 0.15, "triangle", 0.25);
      playTone(1174.66, 0.12, 0.3, "triangle", 0.25);
    });
  }

  function playMissSound() {
    playSe("miss", 0.65, () => {
      playTone(260, 0, 0.13, "sine", 0.15);
      playTone(210, 0.09, 0.15, "sine", 0.13);
    });
  }

  function playHintSound() {
    playSe("hint", 0.7, () => {
      playTone(659.25, 0, 0.13, "sine", 0.16);
      playTone(987.77, 0.1, 0.17, "sine", 0.16);
      playTone(1318.5, 0.2, 0.26, "sine", 0.18);
    });
  }

  function playClearSound() {
    playSe("clear", 0.8, () => {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, idx * 0.12, idx === 3 ? 0.55 : 0.2, "triangle", 0.26);
      });
    });
  }

  function syncSoundButtons() {
    document.querySelectorAll(".sound-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(soundEnabled));
    });
    document.querySelectorAll(".sound-icon-sync").forEach((el) => {
      el.textContent = soundEnabled ? "🔊" : "🔇";
    });
    document.querySelectorAll(".sound-label-sync").forEach((el) => {
      el.textContent = soundEnabled ? "おと オン" : "おと オフ";
    });
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    saveSound();
    syncSoundButtons();
    if (soundEnabled) playCorrectSound();
  }

  // 画面切り替え
  function showScreen(name) {
    const from = currentScreen;
    stopPlayTimers();
    clearHintRings();
    stopConfetti();
    if (window.AppSpeech) window.AppSpeech.stop();
    if (window.PuzzleGame) window.PuzzleGame.stop();
    if (window.FindCropGame) window.FindCropGame.stop();
    if (window.MemoryGame) window.MemoryGame.stop();
    clearModal.classList.add("hidden");
    resetModal.classList.add("hidden");
    const miniModal = document.getElementById("mini-clear-modal");
    if (miniModal) miniModal.classList.add("hidden");

    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("hidden", key !== name);
    });
    currentScreen = name;

    if (name === "title") renderTitle();
    if (name === "select") renderStageSelect();
    if (name === "stamps") renderStampBook();
    if (name === "play") {
      layoutBoards();
      restartIdleTimer();
    }
    window.scrollTo({ top: 0, behavior: "instant" });

    // あそんだ あとは、さっきの ステージの ところへ もどす
    if (name === "select" && from === "play") {
      const card = stageGrid.querySelector(`[data-index="${currentStageIndex}"]`);
      if (card) card.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }

  // 2枚の絵が かならず 1画面に おさまる 最大サイズを計算（縦長は上下、横長は左右）
  function layoutBoards() {
    if (!boardsWrapper || currentScreen !== "play") return;
    const isPortrait = window.innerHeight > window.innerWidth;
    boardsWrapper.classList.toggle("is-portrait", isPortrait);

    const availW = boardsWrapper.clientWidth;
    const availH = boardsWrapper.clientHeight;
    if (availW <= 0 || availH <= 0) return;

    const label = boardsWrapper.querySelector(".picture-header");
    const border = 6;
    const gap = 8;
    const size = isPortrait
      ? Math.min(availW - label.offsetWidth - border, (availH - gap) / 2 - border)
      : Math.min((availW - gap) / 2 - border, availH - label.offsetHeight - border, 720);
    boardsWrapper.style.setProperty("--stage-w", `${Math.max(80, Math.floor(size))}px`);
  }

  if (typeof ResizeObserver !== "undefined" && boardsWrapper) {
    new ResizeObserver(() => layoutBoards()).observe(boardsWrapper);
  }
  window.addEventListener("resize", layoutBoards);
  window.addEventListener("orientationchange", () => setTimeout(layoutBoards, 120));
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", layoutBoards);
  }
  // 正解データは「絵そのもの」が基準。正方形でない絵の余白ぶん、印と判定の枠を合わせる
  function alignOverlay(img, layer) {
    const longer = Math.max(img.naturalWidth, img.naturalHeight);
    if (!longer) return;
    const padX = (1 - img.naturalWidth / longer) * 50;
    const padY = (1 - img.naturalHeight / longer) * 50;
    layer.style.inset = `${padY}% ${padX}%`;
  }
  imgOrig.addEventListener("load", () => alignOverlay(imgOrig, overlayOrig));
  imgDiff.addEventListener("load", () => alignOverlay(imgDiff, overlayDiff));

  function getEarnedCount() {
    return STAGES.filter((st) => Boolean(clearedStages[st.id])).length;
  }

  function renderTitle() {
    titleStampCount.textContent = `あつめた スタンプ：${getEarnedCount()} / ${STAGES.length}`;
  }

  const LEVEL_LABELS = {
    easy: "🐣 かんたん",
    normal: "🐰 ふつう",
    hard: "🦁 むずかしい"
  };

  // つぎに あそぶ ステージ：さいごに クリアした ところの つぎから さがす
  function getContinueIndex() {
    let last = -1;
    let lastAt = "";
    STAGES.forEach((st, idx) => {
      const at = clearedStages[st.id] && clearedStages[st.id].clearedAt;
      if (at && at > lastAt) {
        lastAt = at;
        last = idx;
      }
    });
    for (let i = 1; i <= STAGES.length; i++) {
      const idx = (last + i) % STAGES.length;
      if (!clearedStages[STAGES[idx].id]) return idx;
    }
    return -1;
  }

  function renderContinue() {
    const idx = getContinueIndex();
    btnContinue.classList.toggle("hidden", idx < 0);
    if (idx < 0) return;
    const st = STAGES[idx];
    btnContinue.dataset.index = String(idx);
    document.getElementById("continue-img").src = st.origImage;
    document.getElementById("continue-label").textContent =
      getEarnedCount() > 0 ? "つづきから あそぶ" : "ここから はじめよう";
    document.getElementById("continue-title").textContent = `${st.stampEmoji || "⭐"} ${st.title}`;
  }

  const STYLE_LABELS = {
    watercolor: "🎨 すいさい",
    clay: "🧸 クレイ",
    pixel: "👾 ドット"
  };

  const ISLANDS = [
    { id: "island_picnic", name: "🏝️ ピクニックのもり", desc: "かんたんで たのしい ステージが いっぱい！", match: (st) => st.style === "flat" && st.level === "easy" },
    { id: "island_water",  name: "🎨 すいさいのしま",   desc: "やさしい すいさい えほんの せかい！",       match: (st) => st.style === "watercolor" },
    { id: "island_clay",   name: "🧸 クレイのしま",     desc: "ぷっくり かわいい ねんどの せかい！",       match: (st) => st.style === "clay" },
    { id: "island_pixel",  name: "👾 ドットのしま",     desc: "ゲームみたいな ドットえの ぼうけん！",      match: (st) => st.style === "pixel" },
    { id: "island_adv",    name: "🌟 ぼうけんのしま",   desc: "ふつう〜むずかしい ステージに ちょうせん！", match: (st) => st.style === "flat" && st.level !== "easy" }
  ];

  function renderWorldMap() {
    const islandTabsEl = document.getElementById("island-tabs");
    const worldBannerEl = document.getElementById("world-banner");
    const worldPathEl = document.getElementById("world-path");
    if (!islandTabsEl || !worldPathEl) return;

    islandTabsEl.innerHTML = "";
    ISLANDS.forEach((isl) => {
      const list = STAGES.filter(isl.match);
      const clearedCnt = list.filter((s) => Boolean(clearedStages[s.id])).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "island-tab" + (isl.id === currentIslandId ? " active" : "");
      btn.textContent = `${isl.name} (${clearedCnt}/${list.length})`;
      btn.addEventListener("click", () => {
        playButtonSound();
        currentIslandId = isl.id;
        renderWorldMap();
      });
      islandTabsEl.appendChild(btn);
    });

    const activeIsland = ISLANDS.find((i) => i.id === currentIslandId) || ISLANDS[0];
    worldBannerEl.textContent = `${activeIsland.name}：${activeIsland.desc}`;

    worldPathEl.innerHTML = "";
    let markedNext = false;
    STAGES.forEach((st, idx) => {
      if (!activeIsland.match(st)) return;
      const rec = clearedStages[st.id];
      const isNext = !rec && !markedNext;
      if (isNext) markedNext = true;
      const stars = rec ? (rec.stars === 2 ? "★★☆" : "★★★") : "";

      const node = document.createElement("button");
      node.type = "button";
      node.className = "map-node" + (rec ? " cleared" : "") + (isNext ? " next-up" : "");
      node.dataset.index = String(idx);
      node.innerHTML = `
        <span class="map-node-num">${idx + 1}</span>
        <div class="map-node-circle">
          <img src="${st.origImage}" alt="${st.title}" loading="lazy" />
        </div>
        <div class="map-node-stars">${rec ? stars : (isNext ? "▶ つぎ！" : "☆☆☆")}</div>
        <p class="map-node-title">${st.stampEmoji || "⭐"} ${st.title}</p>
      `;
      node.addEventListener("click", () => {
        playButtonSound();
        startStage(idx);
      });
      worldPathEl.appendChild(node);
    });
  }

  function renderStageSelect() {
    const mapView = document.getElementById("world-map-view");
    const gridView = document.getElementById("grid-list-view");
    const btnMap = document.getElementById("btn-view-map");
    const btnGrid = document.getElementById("btn-view-grid");
    if (mapView && gridView) {
      mapView.classList.toggle("hidden", selectViewMode !== "map");
      gridView.classList.toggle("hidden", selectViewMode !== "grid");
      btnMap.classList.toggle("active", selectViewMode === "map");
      btnGrid.classList.toggle("active", selectViewMode === "grid");
    }
    renderContinue();
    if (selectViewMode === "map") {
      renderWorldMap();
      return;
    }

    document.querySelectorAll(".level-tab").forEach((tab) => {
      const active = filters[tab.dataset.group] === tab.dataset.filter;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", String(active));
    });

    stageGrid.innerHTML = "";
    STAGES.forEach((st, idx) => {
      if (filters.level !== "all" && st.level !== filters.level) return;
      if (filters.style !== "all" && st.style !== filters.style) return;
      const isCleared = Boolean(clearedStages[st.id]);
      const lv = st.level || "easy";
      const styleTag = STYLE_LABELS[st.style] ? `<span class="level-badge special">${STYLE_LABELS[st.style]}</span>` : "";
      const card = document.createElement("button");
      card.type = "button";
      card.className = "stage-card" + (isCleared ? " cleared" : "");
      card.dataset.index = String(idx);
      card.innerHTML = `
        <div class="stage-card-thumb">
          <img src="${st.origImage}" alt="${st.title}" loading="lazy" />
          ${isCleared ? `<span class="stage-clear-badge">💮 はなまる</span>` : ""}
        </div>
        <div class="stage-card-body">
          <div class="stage-card-badges">
            <span class="stage-card-num">${idx + 1}</span>
            <span class="level-badge ${lv}">${LEVEL_LABELS[lv] || ""}</span>
            ${styleTag}
          </div>
          <h3 class="stage-card-title">${st.stampEmoji || "⭐"} ${st.title}</h3>
          <p class="stage-card-meta">★ ${st.differences.length}こ みつけよう</p>
        </div>
      `;
      card.addEventListener("click", () => {
        playButtonSound();
        startStage(idx);
      });
      stageGrid.appendChild(card);
    });

    if (!stageGrid.children.length) {
      const empty = document.createElement("div");
      empty.className = "stage-empty";
      empty.innerHTML = `<p>この くみあわせは まだ ないよ</p>
        <button class="mega-btn play-btn" type="button">🌟 ぜんぶ みる</button>`;
      empty.querySelector("button").addEventListener("click", () => {
        playButtonSound();
        filters.level = "all";
        filters.style = "all";
        renderStageSelect();
      });
      stageGrid.appendChild(empty);
    }
  }

  function renderMedals() {
    const medalGrid = document.getElementById("medal-grid");
    if (!medalGrid) return;
    const earnedTotal = getEarnedCount();
    const medals = [
      { emoji: "🌟", name: "はじめの 1ぽ", cond: "1もん クリア", ok: earnedTotal >= 1 },
      { emoji: "🏅", name: "めいたんてい", cond: "10もん クリア", ok: earnedTotal >= 10 },
      { emoji: "👑", name: "まちがい マスター", cond: "30もん クリア", ok: earnedTotal >= 30 },
      { emoji: "🧩", name: "パズル めいじん", cond: "パズル クリア", ok: (miniClears.puzzle || 0) >= 1 },
      { emoji: "🔎", name: "さがしもの めいじん", cond: "どこにいる？ クリア", ok: (miniClears.findcrop || 0) >= 1 },
      { emoji: "🧠", name: "きおく マスター", cond: "おぼえて クリア", ok: (miniClears.memory || 0) >= 1 }
    ];
    medalGrid.innerHTML = "";
    medals.forEach((m) => {
      const el = document.createElement("div");
      el.className = "medal-card" + (m.ok ? " earned" : "");
      el.innerHTML = `
        <span class="medal-emoji">${m.ok ? m.emoji : "🔒"}</span>
        <p class="medal-name">${m.name}</p>
        <p class="medal-cond">${m.ok ? "ゲット！" : m.cond}</p>
      `;
      medalGrid.appendChild(el);
    });
  }

  function renderStampBook() {
    renderMedals();
    const earned = getEarnedCount();
    if (earned === STAGES.length && STAGES.length > 0) {
      stampBookLead.textContent = `ぜんぶの スタンプを あつめたよ！ すごいね！ 💮`;
    } else {
      stampBookLead.textContent = `あつめた スタンプ：${earned} / ${STAGES.length} こ`;
    }

    document.getElementById("stamp-bar-fill").style.width = `${(earned / STAGES.length) * 100}%`;

    stampGrid.innerHTML = "";
    STAGES.forEach((st, idx) => {
      const record = clearedStages[st.id];
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "stamp-slot" + (record ? " earned" : "");
      slot.innerHTML = `
        <div class="stamp-circle">${record ? (st.stampEmoji || "💮") : "？"}</div>
        <p class="stamp-name">${record ? (st.stampName || st.title) : `ステージ ${idx + 1}`}</p>
        <p class="stamp-status">${record ? "💮 ゲット！" : "▶ あそぶ"}</p>
      `;
      slot.addEventListener("click", () => {
        playButtonSound();
        startStage(idx);
      });
      stampGrid.appendChild(slot);
    });
  }

  // プレイ処理
  function getCurrentStage() {
    return STAGES[currentStageIndex];
  }

  function startStage(index) {
    currentStageIndex = index;
    foundIds = new Set();
    missStreak = 0;
    usedHintInStage = false;
    clearHintRings();
    stopConfetti();
    clearModal.classList.add("hidden");

    const stage = getCurrentStage();
    playStageTitle.textContent = stage.title;
    cheerAvatar.textContent = stage.stampEmoji || "🐶";
    imgOrig.src = stage.origImage;
    imgDiff.src = stage.diffImage;

    overlayOrig.innerHTML = "";
    overlayDiff.innerHTML = "";

    updateStatusUI();
    setFeedback("ちがう ところを タップしてね！", "");
    showScreen("play");
    if (window.AppSpeech) {
      window.AppSpeech.speak(`${stage.title}！ まちがいを ${stage.differences.length}こ みつけてね！`);
    }
  }

  function updateStatusUI() {
    const stage = getCurrentStage();
    const total = stage.differences.length;
    const found = foundIds.size;
    const remaining = total - found;

    if (remaining > 0) {
      instructionTextEl.innerHTML = `あと <span class="count-number">${remaining}</span> こ みつけよう！`;
    } else {
      instructionTextEl.innerHTML = `ぜんぶ みつけた！ 💮`;
    }

    progressDotsEl.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("span");
      dot.className = "progress-dot" + (i < found ? " found" : "");
      progressDotsEl.appendChild(dot);
    }
  }

  function setFeedback(text, type) {
    feedbackMessage.textContent = text;
    feedbackMessage.className = "feedback-message" + (type ? ` ${type}` : "");
  }

  // ヒントへの やさしい おさそい
  function stopPlayTimers() {
    clearTimeout(idleTimer);
    clearTimeout(clearTimer);
    btnHint.classList.remove("nudge");
  }

  function restartIdleTimer() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(nudgeHint, IDLE_MS);
  }

  function nudgeHint() {
    if (currentScreen !== "play" || foundIds.size >= getCurrentStage().differences.length) return;
    btnHint.classList.add("nudge");
    setFeedback("こまったら 💡ヒントを おしてね！", "hint");
  }

  function spawnSparkles(layer, xPct, yPct) {
    const stars = ["✨", "⭐", "🌟", "💛", "💖"];
    for (let i = 0; i < 6; i++) {
      const el = document.createElement("span");
      el.className = "sparkle-star";
      el.textContent = stars[i % stars.length];
      const angle = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.4;
      const dist = 34 + Math.random() * 24;
      el.style.left = `${xPct}%`;
      el.style.top = `${yPct}%`;
      el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      layer.appendChild(el);
      setTimeout(() => el.remove(), 760);
    }
  }

  function addFoundMarker(diff) {
    [overlayOrig, overlayDiff].forEach((layer) => {
      const circle = document.createElement("div");
      circle.className = "found-circle";
      circle.style.left = `${diff.x}%`;
      circle.style.top = `${diff.y}%`;
      circle.style.width = `${diff.rx * 2.15}%`;
      circle.style.height = `${diff.ry * 2.15}%`;
      layer.appendChild(circle);
      spawnSparkles(layer, diff.x, diff.y);
    });
  }

  function showMissMark(layer, xPct, yPct) {
    const mark = document.createElement("div");
    mark.className = "miss-mark";
    mark.textContent = "？";
    mark.style.left = `${xPct}%`;
    mark.style.top = `${yPct}%`;
    layer.appendChild(mark);
    setTimeout(() => mark.remove(), 680);
  }

  function clearHintRings() {
    if (hintTimer) {
      clearTimeout(hintTimer);
      hintTimer = null;
    }
    document.querySelectorAll(".hint-ring").forEach((el) => el.remove());
  }

  function showHint() {
    const stage = getCurrentStage();
    const unfound = stage.differences.filter((d) => !foundIds.has(d.id));
    if (unfound.length === 0) return;

    clearHintRings();
    playHintSound();
    usedHintInStage = true;
    missStreak = 0;
    btnHint.classList.remove("nudge");
    restartIdleTimer();

    const target = unfound[0];
    [overlayOrig, overlayDiff].forEach((layer) => {
      const ring = document.createElement("div");
      ring.className = "hint-ring";
      ring.style.left = `${target.x}%`;
      ring.style.top = `${target.y}%`;
      ring.style.width = `${target.rx * 2.5}%`;
      ring.style.height = `${target.ry * 2.5}%`;
      layer.appendChild(ring);
    });

    setFeedback("きらきらの ところを みてみてね！", "hint");
    hintTimer = setTimeout(clearHintRings, 3600);
  }

  function showPopBanner(text) {
    if (!popBanner) return;
    if (popTimer) clearTimeout(popTimer);
    popBanner.classList.add("hidden");
    void popBanner.offsetWidth;
    popBanner.textContent = text;
    popBanner.classList.remove("hidden");
    popTimer = setTimeout(() => {
      popBanner.classList.add("hidden");
    }, 960);
  }

  function handleBoardClick(event, overlayLayer) {
    const stage = getCurrentStage();
    if (foundIds.size >= stage.differences.length) return;

    restartIdleTimer();
    const rect = overlayLayer.getBoundingClientRect();
    const xPct = ((event.clientX - rect.left) / rect.width) * 100;
    const yPct = ((event.clientY - rect.top) / rect.height) * 100;

    // 幼児が押しやすいように楕円に少しゆとりを持たせて判定
    const margin = 2.6;
    let hit = null;
    for (const diff of stage.differences) {
      if (foundIds.has(diff.id)) continue;
      const dx = (xPct - diff.x) / (diff.rx + margin);
      const dy = (yPct - diff.y) / (diff.ry + margin);
      if (dx * dx + dy * dy <= 1) {
        hit = diff;
        break;
      }
    }

    if (hit) {
      clearHintRings();
      foundIds.add(hit.id);
      missStreak = 0;
      btnHint.classList.remove("nudge");
      addFoundMarker(hit);
      playCorrectSound();
      updateStatusUI();

      const remaining = stage.differences.length - foundIds.size;
      if (remaining === 0) {
        showPopBanner("ぜんぶ クリア！ 💮");
        setFeedback("やったー！ ぜんぶ みつけたね！", "good");
        clearTimeout(idleTimer);
        const earnedStars = usedHintInStage ? 2 : 3;
        const prevStars = (clearedStages[stage.id] && clearedStages[stage.id].stars) || 0;
        clearedStages[stage.id] = {
          clearedAt: new Date().toISOString(),
          stars: Math.max(prevStars, earnedStars)
        };
        saveProgress();
        if (window.AppSpeech) window.AppSpeech.speak("すごい！ ぜんぶ みつけたね！ はなまるだよ！");
        clearTimer = setTimeout(showClearModal, 750);
      } else if (remaining === 1) {
        showPopBanner("あと 1こ！ ⭐");
        setFeedback("すごい！ あと 1こ だよ！", "good");
        if (window.AppSpeech) window.AppSpeech.speak("すごい！ あと 1こ だよ！");
      } else {
        showPopBanner(`せいかい！ あと ${remaining}こ ✨`);
        setFeedback(`せいかい！ あと ${remaining}こ さがそう！`, "good");
        if (window.AppSpeech) window.AppSpeech.speak(`やったね！ あと ${remaining}こ！`);
      }
    } else {
      const alreadyFound = stage.differences.some((diff) => {
        if (!foundIds.has(diff.id)) return false;
        const dx = (xPct - diff.x) / (diff.rx + margin);
        const dy = (yPct - diff.y) / (diff.ry + margin);
        return dx * dx + dy * dy <= 1;
      });
      if (alreadyFound) {
        setFeedback("そこは もう みつけたよ！ ほかの ところを みてみよう！", "");
        return;
      }
      playMissSound();
      showMissMark(overlayLayer, xPct, yPct);
      missStreak += 1;
      if (missStreak >= MISS_LIMIT) nudgeHint();
      else setFeedback("おしい！ もういっかい みてみよう！", "");
    }
  }

  function showClearModal() {
    const stage = getCurrentStage();
    playClearSound();

    const starsEl = document.getElementById("clear-stars");
    if (starsEl) {
      starsEl.textContent = usedHintInStage ? "★★☆" : "★★★";
    }
    rewardStampEmoji.textContent = stage.stampEmoji || "💮";
    rewardStampName.textContent = stage.stampName || stage.title;

    if (currentStageIndex + 1 < STAGES.length) {
      btnNextStage.classList.remove("hidden");
    } else {
      btnNextStage.classList.add("hidden");
    }

    clearModal.classList.remove("hidden");
    startConfetti();
  }

  // 紙吹雪
  function startConfetti() {
    stopConfetti();
    if (prefersReducedMotion()) return;
    const ctx = confettiCanvas.getContext("2d");
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const colors = ["#ff6f91", "#ffd54f", "#4fc3f7", "#81c784", "#ce93d8", "#ffab91"];
    const pieces = Array.from({ length: 80 }, () => ({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * -confettiCanvas.height,
      w: 8 + Math.random() * 8,
      h: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vy: 2 + Math.random() * 3.2,
      vx: (Math.random() - 0.5) * 2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.15
    }));

    function draw() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > confettiCanvas.height + 20) {
          p.y = -15;
          p.x = Math.random() * confettiCanvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      confettiAnimId = requestAnimationFrame(draw);
    }
    draw();
  }

  function stopConfetti() {
    if (confettiAnimId) {
      cancelAnimationFrame(confettiAnimId);
      confettiAnimId = null;
    }
    const ctx = confettiCanvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }

  // イベント登録
  document.getElementById("btn-start-game").addEventListener("click", () => {
    playButtonSound();
    showScreen("select");
  });

  document.getElementById("btn-open-stamps-from-title").addEventListener("click", () => {
    playButtonSound();
    prevScreenBeforeStamps = "title";
    showScreen("stamps");
  });

  document.getElementById("btn-open-stamps-from-select").addEventListener("click", () => {
    playButtonSound();
    prevScreenBeforeStamps = "select";
    showScreen("stamps");
  });

  document.getElementById("btn-back-title").addEventListener("click", () => {
    playButtonSound();
    showScreen("title");
  });

  document.getElementById("btn-back-select").addEventListener("click", () => {
    playButtonSound();
    showScreen("select");
  });

  document.getElementById("btn-stamps-back").addEventListener("click", () => {
    playButtonSound();
    showScreen(prevScreenBeforeStamps);
  });

  document.querySelectorAll(".level-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      playButtonSound();
      filters[tab.dataset.group] = tab.dataset.filter;
      renderStageSelect();
    });
  });

  btnContinue.addEventListener("click", () => {
    playButtonSound();
    startStage(Number(btnContinue.dataset.index));
  });

  document.querySelectorAll(".sound-btn").forEach((btn) => {
    btn.addEventListener("click", toggleSound);
  });

  stageOrig.addEventListener("click", (e) => handleBoardClick(e, overlayOrig));
  stageDiff.addEventListener("click", (e) => handleBoardClick(e, overlayDiff));
  btnHint.addEventListener("click", showHint);
  document.getElementById("btn-reset").addEventListener("click", () => {
    if (foundIds.size >= getCurrentStage().differences.length) return;
    playButtonSound();
    if (foundIds.size === 0) {
      startStage(currentStageIndex);
      return;
    }
    resetModal.classList.remove("hidden");
    document.getElementById("btn-reset-cancel").focus();
  });

  document.getElementById("btn-reset-cancel").addEventListener("click", () => {
    playButtonSound();
    resetModal.classList.add("hidden");
  });

  document.getElementById("btn-reset-ok").addEventListener("click", () => {
    playButtonSound();
    startStage(currentStageIndex);
  });

  document.getElementById("btn-play-again").addEventListener("click", () => {
    playButtonSound();
    startStage(currentStageIndex);
  });

  document.getElementById("btn-modal-select").addEventListener("click", () => {
    playButtonSound();
    showScreen("select");
  });

  document.getElementById("btn-modal-stamps").addEventListener("click", () => {
    playButtonSound();
    prevScreenBeforeStamps = "select";
    showScreen("stamps");
  });

  btnNextStage.addEventListener("click", () => {
    playButtonSound();
    if (currentStageIndex + 1 < STAGES.length) {
      startStage(currentStageIndex + 1);
    }
  });

  // 初期化 & 新ミニゲーム・ボイス・マップ・PWA登録
  function syncVoiceButtons() {
    const on = window.AppSpeech ? window.AppSpeech.isEnabled() : false;
    document.querySelectorAll(".voice-btn").forEach((b) => b.setAttribute("aria-pressed", String(on)));
    document.querySelectorAll(".voice-icon-sync").forEach((el) => (el.textContent = on ? "🗣️" : "🤫"));
    document.querySelectorAll(".voice-label-sync").forEach((el) => (el.textContent = on ? "こえ オン" : "こえ オフ"));
  }

  document.querySelectorAll(".voice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.AppSpeech) window.AppSpeech.toggle();
      syncVoiceButtons();
    });
  });

  const btnViewMap = document.getElementById("btn-view-map");
  const btnViewGrid = document.getElementById("btn-view-grid");
  if (btnViewMap && btnViewGrid) {
    btnViewMap.addEventListener("click", () => {
      playButtonSound();
      selectViewMode = "map";
      renderStageSelect();
    });
    btnViewGrid.addEventListener("click", () => {
      playButtonSound();
      selectViewMode = "grid";
      renderStageSelect();
    });
  }

  let miniModalHandlers = { onNext: null, onAgain: null };
  function showMiniClearModal({ title, emoji, desc, onNext, onAgain }) {
    const modal = document.getElementById("mini-clear-modal");
    document.getElementById("mini-clear-title").textContent = title;
    document.getElementById("mini-clear-emoji").textContent = emoji;
    document.getElementById("mini-clear-desc").textContent = desc;
    miniModalHandlers = { onNext, onAgain };
    modal.classList.remove("hidden");
  }

  document.getElementById("btn-mini-next").addEventListener("click", () => {
    playButtonSound();
    document.getElementById("mini-clear-modal").classList.add("hidden");
    if (miniModalHandlers.onNext) miniModalHandlers.onNext();
  });
  document.getElementById("btn-mini-again").addEventListener("click", () => {
    playButtonSound();
    document.getElementById("mini-clear-modal").classList.add("hidden");
    if (miniModalHandlers.onAgain) miniModalHandlers.onAgain();
  });
  document.getElementById("btn-mini-home").addEventListener("click", () => {
    playButtonSound();
    showScreen("title");
  });

  const miniHelpers = {
    playButton: playButtonSound,
    playCorrect: playCorrectSound,
    playMiss: playMissSound,
    playHint: playHintSound,
    playClear: playClearSound,
    recordMiniClear,
    showMiniClearModal
  };

  if (window.PuzzleGame) window.PuzzleGame.init(miniHelpers);
  if (window.FindCropGame) window.FindCropGame.init(miniHelpers);
  if (window.MemoryGame) window.MemoryGame.init(miniHelpers);

  document.getElementById("btn-open-puzzle").addEventListener("click", () => {
    playButtonSound();
    showScreen("puzzle");
    window.PuzzleGame && window.PuzzleGame.start();
  });
  document.getElementById("btn-open-findcrop").addEventListener("click", () => {
    playButtonSound();
    showScreen("findcrop");
    window.FindCropGame && window.FindCropGame.start();
  });
  document.getElementById("btn-open-memory").addEventListener("click", () => {
    playButtonSound();
    showScreen("memory");
    window.MemoryGame && window.MemoryGame.start();
  });

  document.getElementById("btn-puzzle-back").addEventListener("click", () => { playButtonSound(); showScreen("title"); });
  document.getElementById("btn-findcrop-back").addEventListener("click", () => { playButtonSound(); showScreen("title"); });
  document.getElementById("btn-memory-back").addEventListener("click", () => { playButtonSound(); showScreen("title"); });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  syncSoundButtons();
  syncVoiceButtons();
  showScreen("title");
})();
