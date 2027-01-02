(() => {
  const STORAGE_KEY = "machigai_land_progress_v1";
  const PARTIAL_KEY = "machigai_land_partial_v1";
  const partial = loadPartial();
  function loadPartial() {
    try {
      const data = JSON.parse(localStorage.getItem(PARTIAL_KEY));
      if (data && typeof data === "object" && !Array.isArray(data)) return data;
    } catch {}
    return {};
  }
  function savePartial() {
    const stage = getCurrentStage();
    delete partial[stage.id];
    if (foundIds.size && foundIds.size < stage.differences.length) {
      partial[stage.id] = [...foundIds];
    }
    try { localStorage.setItem(PARTIAL_KEY, JSON.stringify(partial)); } catch {}
  }
  const MINI_KEY = "machigai_land_mini_v1";
  const MODE_PROGRESS_KEY = "machigai_land_mode_progress_v1";

  let currentGameMode = "diff"; // "diff" | "puzzle" | "findcrop" | "memory"
  let justUnlockedKey = null;
  let currentScreen = "title";
  let prevScreenBeforeStamps = "title";
  let selectViewMode = "map"; // "map" | "grid"
  let currentIslandId = "easy";
  let hintTarget = null;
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
  let modeProgress = loadModeProgress();

  // 画面セクション
  const screens = {
    count: document.getElementById("screen-count"),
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

  function recordMiniClear(kind, stageId) {
    miniClears[kind] = (miniClears[kind] || 0) + 1;
    try { localStorage.setItem(MINI_KEY, JSON.stringify(miniClears)); } catch {}
    if (stageId) {
      if (!modeProgress[kind]) modeProgress[kind] = {};
      const wasCleared = Boolean(modeProgress[kind][stageId]);
      modeProgress[kind][stageId] = { clearedAt: new Date().toISOString(), stars: 3 };
      saveModeProgress();
      if (!wasCleared) {
        const curIdx = STAGES.findIndex((s) => s.id === stageId);
        const nxt = getNextInSameCourse(curIdx);
        if (nxt >= 0) justUnlockedKey = `${kind}:${STAGES[nxt].id}`;
      }
    }
  }

  function loadModeProgress() {
    try {
      const raw = localStorage.getItem(MODE_PROGRESS_KEY);
      return raw ? JSON.parse(raw) : { puzzle: {}, findcrop: {}, memory: {} };
    } catch {
      return { puzzle: {}, findcrop: {}, memory: {} };
    }
  }

  function saveModeProgress() {
    try { localStorage.setItem(MODE_PROGRESS_KEY, JSON.stringify(modeProgress)); } catch {}
  }

  function getActiveClearedMap() {
    if (currentGameMode === "diff") return clearedStages;
    if (!modeProgress[currentGameMode]) modeProgress[currentGameMode] = {};
    return modeProgress[currentGameMode];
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
      const card = selectViewMode === "grid" && stageGrid.querySelector(`[data-index="${currentStageIndex}"]`);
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
    renderContinue();
    titleStampCount.textContent = String(getEarnedCount());
  }

  const LEVEL_LABELS = {
    easy: "🐣 かんたん",
    normal: "🐰 ふつう",
    hard: "🦁 むずかしい"
  };

  // つぎに あそぶ ステージ：さいごに クリアした ところの つぎから さがす
  function getContinueIndex() {
    for (const id of Object.keys(partial).reverse()) {
      const idx = STAGES.findIndex(st => st.id === id);
      if (idx >= 0 && Array.isArray(partial[id]) && partial[id].length) return idx;
    }
    let last = -1;
    let lastAt = "";
    STAGES.forEach((st, idx) => {
      const at = clearedStages[st.id] && clearedStages[st.id].clearedAt;
      if (at && at > lastAt) {
        lastAt = at;
        last = idx;
      }
    });
    // 同じコースの次の問題を優先する
    const next = last >= 0 ? getNextInSameCourse(last) : -1;
    if (next >= 0 && !clearedStages[STAGES[next].id]) return next;
    return STAGES.findIndex(st => !clearedStages[st.id]);
  }

  function renderContinue() {
    if (!btnContinue) return;
    const idx = Math.max(0, getContinueIndex());
    document.querySelector(".pair i").hidden = idx !== 0;
    document.getElementById("partner").src = STAGES[idx].diffImage;
    btnContinue.classList.toggle("hidden", idx < 0);
    if (idx < 0) return;
    const st = STAGES[idx];
    btnContinue.dataset.index = String(idx);
    const imgEl = document.getElementById("continue-img");
    if (imgEl) imgEl.src = st.origImage;
    const lblEl = document.getElementById("continue-label");
    if (lblEl) lblEl.textContent = partial[st.id] || getEarnedCount() > 0 ? "つづきから" : "あそぶ";
    const ttlEl = document.getElementById("continue-title");
    if (ttlEl) ttlEl.textContent = `${st.stampEmoji || "⭐"} ${st.title}`;
  }

  const STYLE_LABELS = {
    watercolor: "🎨 すいさい",
    clay: "🧸 クレイ",
    pixel: "👾 ドット"
  };

  const ISLANDS = [
    { id: "easy",   short: "かんたん",   icon: "🐣", thumb: "assets/stage1_orig.jpg",                     theme: "theme-forest", name: "かんたん コース",   match: (st) => st.level === "easy" },
    { id: "normal", short: "ふつう",     icon: "🐰", thumb: "assets/styles3/clay_sample_orig.jpg",        theme: "theme-water",  name: "ふつう コース",     match: (st) => st.level === "normal" },
    { id: "hard",   short: "むずかしい", icon: "🦁", thumb: "assets/styles3/pixel_sample_orig.jpg",       theme: "theme-pixel",  name: "むずかしい コース", match: (st) => st.level === "hard" }
  ];

  const MODE_META = {
    diff:     { title: "🔍 まちがいさがし", easySub: "かんたん", normalSub: "ふつう", hardSub: "むずかしい" },
    puzzle:   { title: "🧩 パズル マップ",  easySub: "4こ",     normalSub: "9こ",    hardSub: "16こ" },
    findcrop: { title: "🔎 さがそう マップ", easySub: "3こ",     normalSub: "4こ",    hardSub: "5こ" },
    memory:   { title: "🧠 おぼえて マップ", easySub: "かんたん", normalSub: "ふつう", hardSub: "むずかしい" }
  };

  function launchStageByMode(stageIdx) {
    currentStageIndex = stageIdx;
    const st = STAGES[stageIdx];
    if (currentGameMode === "diff") {
      startStage(stageIdx);
    } else if (currentGameMode === "puzzle") {
      showScreen("puzzle");
      window.PuzzleGame && window.PuzzleGame.start(stageIdx, st.level);
    } else if (currentGameMode === "findcrop") {
      showScreen("findcrop");
      window.FindCropGame && window.FindCropGame.start(stageIdx, st.level);
    } else if (currentGameMode === "memory") {
      showScreen("memory");
      window.MemoryGame && window.MemoryGame.start(stageIdx, st.level);
    }
  }

  // コース内で「解放済み」かどうか判定（各ゲーム・各難易度コースの1番目と、クリア済み＋次の1マスが解放）
  function getCourseStages(level) {
    const res = [];
    STAGES.forEach((st, idx) => {
      if (st.level === level) res.push({ st, idx });
    });
    return res;
  }

  function isStageUnlocked(stageIdx) {
    const target = STAGES[stageIdx];
    if (!target) return false;
    const map = getActiveClearedMap();
    if (map[target.id]) return true;
    const course = getCourseStages(target.level);
    const pos = course.findIndex((it) => it.idx === stageIdx);
    if (pos <= 0) return true; // 各コースの1番目は最初から解放
    return Boolean(map[course[pos - 1].st.id]);
  }

  function getNextInSameCourse(stageIdx) {
    const target = STAGES[stageIdx];
    if (!target) return -1;
    const course = getCourseStages(target.level);
    const pos = course.findIndex((it) => it.idx === stageIdx);
    if (pos >= 0 && pos + 1 < course.length) return course[pos + 1].idx;
    return -1;
  }

  function renderWorldMap(page) {
    const islandTabsEl = document.getElementById("island-tabs");
    const worldCanvasEl = document.getElementById("world-stage-canvas");
    const worldBannerEl = document.getElementById("world-banner");
    const worldPathEl = document.getElementById("world-path");
    const roadSvgEl = document.getElementById("world-road-svg");
    if (!islandTabsEl || !worldPathEl || !roadSvgEl) return;

    const activeMap = getActiveClearedMap();
    const modeInfo = MODE_META[currentGameMode] || MODE_META.diff;

    islandTabsEl.innerHTML = "";
    ISLANDS.forEach((isl) => {
      const list = STAGES.filter(isl.match);
      const clearedCnt = list.filter((s) => Boolean(activeMap[s.id])).length;
      const subLbl = isl.id === "easy" ? modeInfo.easySub : isl.id === "normal" ? modeInfo.normalSub : modeInfo.hardSub;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(isl.id === currentIslandId));
      btn.className = "island-chip" + (isl.id === currentIslandId ? " active" : "");
      btn.innerHTML = `
        <span class="island-chip-thumb">
          <img src="${isl.thumb}" alt="" />
          <span class="island-chip-count">${clearedCnt}/${list.length}</span>
        </span>
        <span class="island-chip-name">${isl.icon} ${subLbl}</span>
      `;
      btn.addEventListener("click", () => {
        playButtonSound();
        currentIslandId = isl.id;
        renderWorldMap();
      });
      islandTabsEl.appendChild(btn);
    });

    const activeIsland = ISLANDS.find((i) => i.id === currentIslandId) || ISLANDS[0];
    worldCanvasEl.className = `world-stage-canvas ${activeIsland.theme}`;

    const items = [];
    STAGES.forEach((st, idx) => {
      if (activeIsland.match(st)) items.push({ st, idx });
    });
    const clearedInIsland = items.filter((it) => Boolean(activeMap[it.st.id])).length;
    worldBannerEl.setAttribute("aria-live", "polite");
    worldBannerEl.innerHTML = `<span>${activeIsland.icon} ${activeIsland.name}</span><span class="world-banner-prog">💮 ${clearedInIsland} / ${items.length}</span>`;

    const size = 6;
    const pages = Math.ceil(items.length / size);
    const next = items.findIndex(({st,idx}) => !activeMap[st.id] && isStageUnlocked(idx));
    page ??= Math.floor(Math.max(0,next) / size);
    const pager = document.getElementById("map-pages");
    pager.innerHTML = '<button aria-label="まえの ページ">◀</button><b></b><button aria-label="つぎの ページ">▶</button>';
    pager.querySelector("b").textContent = (page+1) + " / " + pages;
    pager.firstChild.disabled = page === 0;
    pager.lastChild.disabled = page === pages-1;
    pager.firstChild.onclick = () => { playButtonSound(); renderWorldMap(page-1); };
    pager.lastChild.onclick = () => { playButtonSound(); renderWorldMap(page+1); };
    const xPattern = [17,50,83,83,50,17];
    const totalH = 400;
    worldPathEl.innerHTML = "";
    const pts = [];
    items.slice(page*size, (page+1)*size).forEach(({ st, idx }, slot) => {
      const order = page*size + slot;
      const xPct = xPattern[slot];
      const yPx = [116,92,116,290,268,290][slot];
      pts.push({xPct,yPx});
      const rec = activeMap[st.id];
      const unlocked = isStageUnlocked(idx);
      const isNext = order === next;
      const isJustUnlocked = justUnlockedKey === `${currentGameMode}:${st.id}`;
      const mascot = window.AppExtras ? window.AppExtras.getMascot() : "🐶";
      const stars = rec ? (rec.stars === 2 ? "★★☆" : "★★★") : "";

      const node = document.createElement("button");
      node.type = "button";
      node.className = "road-node" + (rec ? " cleared" : "") + (isNext ? " next-up" : "") + (!unlocked ? " locked" : "") + (isJustUnlocked ? " just-unlocked" : "");
      node.style.left = `${xPct}%`;
      node.style.top = (yPx / totalH * 100) + "%";
      node.dataset.index = String(idx);
      node.setAttribute("aria-label", unlocked ? `${order + 1} ${st.title}` : `${order + 1} かぎが かかっているよ`);
      node.innerHTML = `
        ${isNext ? `<span class="guide-mascot" aria-hidden="true">${mascot}<span class="guide-bubble">ここ！</span></span>` : ""}
        <span class="road-node-circle">
          <img src="${st.origImage}" alt="${unlocked ? st.title : ""}" loading="lazy" />
          <span class="road-node-num">${order + 1}</span>
          ${rec ? `<span class="road-node-done">💮</span>` : ""}
          ${!unlocked ? `<span class="road-node-lock" aria-hidden="true">🔒</span>` : ""}
          ${isJustUnlocked ? `<span class="unlock-burst" aria-hidden="true">🔓✨</span>` : ""}
        </span>
        <span class="road-node-stars">${rec ? stars : ""}</span>
        <span class="road-node-title">${unlocked ? st.title : "？？？"}</span>
      `;
      if (isJustUnlocked) {
        justUnlockedKey = null;
        setTimeout(() => {
          if (window.AppExtras) window.AppExtras.playUnlock();
          if (window.AppSpeech) window.AppSpeech.speak("あたらしい ステージが ひらいたよ！");
        }, 250);
      }
      node.addEventListener("click", () => {
        if (!unlocked) {
          playMissSound();
          node.classList.remove("shake-lock");
          void node.offsetWidth;
          node.classList.add("shake-lock");
          worldBannerEl.firstChild.textContent = "まえの えを クリアしよう！";
          if (window.AppSpeech) window.AppSpeech.speak("まえの ステージを クリアすると あくよ！");
          return;
        }
        playButtonSound();
        launchStageByMode(idx);
      });
      worldPathEl.appendChild(node);

    });

    // SVGで太いくねくね道路を描画（viewBox 0..100 x totalH）
    roadSvgEl.setAttribute("viewBox", `0 0 100 ${totalH}`);
    roadSvgEl.setAttribute("preserveAspectRatio", "none");
    roadSvgEl.style.height = "100%";
    if (pts.length >= 2) {
      let d = `M ${pts[0].xPct} ${pts[0].yPx}`;
      for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        const midY = (p0.yPx + p1.yPx) / 2;
        d += ` C ${p0.xPct} ${midY}, ${p1.xPct} ${midY}, ${p1.xPct} ${p1.yPx}`;
      }
      roadSvgEl.innerHTML = `
        <path d="${d}" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="29" stroke-linecap="round" vector-effect="non-scaling-stroke" />
        <path d="${d}" fill="none" stroke="#edb467" stroke-width="22" stroke-linecap="round" vector-effect="non-scaling-stroke" />
        <path d="${d}" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="8 12" stroke-linecap="round" vector-effect="non-scaling-stroke" />
      `;
    } else {
      roadSvgEl.innerHTML = "";
    }


  }

  function renderStageSelect() {
    document.querySelector("#screen-select .banner-title").textContent = MODE_META[currentGameMode].title;
    const mapView = document.getElementById("world-map-view");
    const gridView = document.getElementById("grid-list-view");
    const toggleIcon = document.getElementById("toggle-view-icon");
    if (mapView && gridView) {
      mapView.classList.toggle("hidden", selectViewMode !== "map");
      gridView.classList.toggle("hidden", selectViewMode !== "grid");
      if (toggleIcon) toggleIcon.textContent = selectViewMode === "map" ? "📋" : "🗺️";
    }
    if (selectViewMode === "map") {
      renderWorldMap();
      return;
    }

    document.querySelectorAll(".level-tab").forEach((tab) => {
      const active = filters[tab.dataset.group] === tab.dataset.filter;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", String(active));
    });

    const activeMapGrid = getActiveClearedMap();
    stageGrid.innerHTML = "";
    STAGES.forEach((st, idx) => {
      if (filters.level !== "all" && st.level !== filters.level) return;
      if (filters.style !== "all" && st.style !== filters.style) return;
      const isCleared = Boolean(activeMapGrid[st.id]);
      const unlocked = isStageUnlocked(idx);
      const lv = st.level || "easy";
      const styleTag = STYLE_LABELS[st.style] ? `<span class="level-badge special">${STYLE_LABELS[st.style]}</span>` : "";
      const card = document.createElement("button");
      card.type = "button";
      card.className = "stage-card" + (isCleared ? " cleared" : "") + (!unlocked ? " locked" : "");
      card.dataset.index = String(idx);
      card.innerHTML = `
        <div class="stage-card-thumb">
          <img src="${st.origImage}" alt="${unlocked ? st.title : ""}" loading="lazy" />
          ${isCleared ? `<span class="stage-clear-badge">💮 はなまる</span>` : ""}
          ${!unlocked ? `<span class="card-lock-overlay">🔒</span>` : ""}
        </div>
        <div class="stage-card-body">
          <div class="stage-card-badges">
            <span class="stage-card-num">${idx + 1}</span>
            <span class="level-badge ${lv}">${LEVEL_LABELS[lv] || ""}</span>
            ${styleTag}
          </div>
          <h3 class="stage-card-title">${unlocked ? `${st.stampEmoji || "⭐"} ${st.title}` : "🔒 ？？？"}</h3>
          <p class="stage-card-meta">${unlocked ? `★ あそべるよ` : "まえを クリアで ひらくよ"}</p>
        </div>
      `;
      card.addEventListener("click", () => {
        if (!unlocked) {
          playMissSound();
          if (window.AppSpeech) window.AppSpeech.speak("まえの ステージを クリアすると あくよ！");
          return;
        }
        playButtonSound();
        launchStageByMode(idx);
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

  function startStage(index, reset = false) {
    currentStageIndex = index;
    foundIds = new Set();
    bonusFoundPoints = [];
    stagePixelCache = null;
    missStreak = 0;
    hintTarget = null;
    clearHintRings();
    stopConfetti();
    clearModal.classList.add("hidden");

    const stage = getCurrentStage();
    playStageTitle.textContent = stage.title;
    cheerAvatar.textContent = window.AppExtras ? window.AppExtras.getMascot() : (stage.stampEmoji || "🐶");
    imgOrig.src = stage.origImage;
    imgDiff.src = stage.diffImage;

    overlayOrig.innerHTML = "";
    overlayDiff.innerHTML = "";
    overlayOrig.style.inset = "0";
    overlayDiff.style.inset = "0";
    if (imgOrig.complete && imgOrig.naturalWidth) alignOverlay(imgOrig, overlayOrig);
    if (imgDiff.complete && imgDiff.naturalWidth) alignOverlay(imgDiff, overlayDiff);

    updateStatusUI();
    const saved = partial[stage.id];
    if (reset) savePartial();
    else if (Array.isArray(saved) && saved.length < stage.differences.length) {
      for (const diff of stage.differences) {
        if (saved.includes(diff.id)) {
          foundIds.add(diff.id);
          addFoundMarker(diff, false);
        }
      }
      updateStatusUI();
    }
    setFeedback(foundIds.size ? "つづきから さがそう！" : "ちがう ところを タップしてね！", "");
    showScreen("play");
    if (window.AppSpeech) {
      window.AppSpeech.speak(`${stage.title}！ あと ${stage.differences.length-foundIds.size}こ みつけてね！`);
    }
  }

  function updateStatusUI() {
    const stage = getCurrentStage();
    const total = stage.differences.length;
    const found = foundIds.size;
    const remaining = total - found;

    if (remaining > 0) {
      instructionTextEl.innerHTML = `あと <span class="count-number">${remaining}</span> こ！`;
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

  function addFoundMarker(diff, sparkle = true, isBonus = false) {
    [overlayOrig, overlayDiff].forEach((layer) => {
      const circle = document.createElement("div");
      circle.className = "found-circle" + (isBonus ? " bonus-circle" : "");
      circle.style.left = `${diff.x}%`;
      circle.style.top = `${diff.y}%`;
      circle.style.width = `${diff.rx * 2.15}%`;
      circle.style.height = `${diff.ry * 2.15}%`;
      layer.appendChild(circle);
      if (sparkle && !prefersReducedMotion()) spawnSparkles(layer, diff.x, diff.y);
    });
  }

  // リアルタイム画像差分フォールバック（未登録の細かい違いをタップしても「ブー」にしない）
  let bonusFoundPoints = [];
  let stagePixelCache = null;

  function ensureStagePixelCache() {
    const stage = getCurrentStage();
    if (!stage) return null;
    if (stagePixelCache && stagePixelCache.stageId === stage.id) return stagePixelCache;
    if (!imgOrig.complete || !imgDiff.complete || !imgOrig.naturalWidth || !imgDiff.naturalWidth) return null;
    try {
      const S = 256;
      const c1 = document.createElement("canvas");
      const c2 = document.createElement("canvas");
      c1.width = c2.width = S;
      c1.height = c2.height = S;
      const ctx1 = c1.getContext("2d", { willReadFrequently: true });
      const ctx2 = c2.getContext("2d", { willReadFrequently: true });
      ctx1.drawImage(imgOrig, 0, 0, S, S);
      ctx2.drawImage(imgDiff, 0, 0, S, S);
      const p1 = ctx1.getImageData(0, 0, S, S).data;
      const p2 = ctx2.getImageData(0, 0, S, S).data;

      // 最適な全体平行移動 (-3..+3) を探索
      let bdx = 0, bdy = 0, best = Infinity;
      for (let dy = -3; dy <= 3; dy++) {
        for (let dx = -3; dx <= 3; dx++) {
          let sc = 0;
          for (let y = 8; y < S - 8; y += 8) {
            const y2 = y + dy;
            for (let x = 8; x < S - 8; x += 8) {
              const i1 = (y * S + x) * 4;
              const i2 = (y2 * S + (x + dx)) * 4;
              sc += Math.abs(p1[i1] - p2[i2]) + Math.abs(p1[i1 + 1] - p2[i2 + 1]) + Math.abs(p1[i1 + 2] - p2[i2 + 2]);
            }
          }
          if (sc < best) { best = sc; bdx = dx; bdy = dy; }
        }
      }

      // 画像固有のベースラインノイズ（75%点）を計算
      const samples = [];
      for (let y = 16; y < S - 16; y += 16) {
        for (let x = 16; x < S - 16; x += 16) {
          samples.push(calcPatchDiff(p1, p2, S, x, y, bdx, bdy));
        }
      }
      samples.sort((a, b) => a - b);
      const p75 = samples[Math.floor(samples.length * 0.75)] || 12;
      const thresh = Math.max(36, p75 * 2.1 + 12);

      stagePixelCache = { stageId: stage.id, S, p1, p2, bdx, bdy, thresh };
      return stagePixelCache;
    } catch {
      return null;
    }
  }

  function calcPatchDiff(p1, p2, S, cx, cy, sdx, sdy) {
    let minScore = 999999;
    for (let oy = -2; oy <= 2; oy++) {
      for (let ox = -2; ox <= 2; ox++) {
        let sumColor = 0, sumGradDiff = 0, n = 0;
        for (let py = -3; py <= 3; py++) {
          const y1 = cy + py;
          const y2 = y1 + sdy + oy;
          if (y1 < 1 || y1 >= S - 1 || y2 < 1 || y2 >= S - 1) continue;
          for (let px = -3; px <= 3; px++) {
            const x1 = cx + px;
            const x2 = x1 + sdx + ox;
            if (x1 < 1 || x1 >= S - 1 || x2 < 1 || x2 >= S - 1) continue;
            const i1 = (y1 * S + x1) * 4;
            const i2 = (y2 * S + x2) * 4;
            sumColor += Math.abs(p1[i1] - p2[i2]) + Math.abs(p1[i1 + 1] - p2[i2 + 1]) + Math.abs(p1[i1 + 2] - p2[i2 + 2]);
            const l1 = p1[i1] + p1[i1 + 1] + p1[i1 + 2];
            const l1r = p1[i1 + 4] + p1[i1 + 5] + p1[i1 + 6];
            const l1d = p1[i1 + S * 4] + p1[i1 + S * 4 + 1] + p1[i1 + S * 4 + 2];
            const g1 = Math.abs(l1 - l1r) + Math.abs(l1 - l1d);

            const l2 = p2[i2] + p2[i2 + 1] + p2[i2 + 2];
            const l2r = p2[i2 + 4] + p2[i2 + 5] + p2[i2 + 6];
            const l2d = p2[i2 + S * 4] + p2[i2 + S * 4 + 1] + p2[i2 + S * 4 + 2];
            const g2 = Math.abs(l2 - l2r) + Math.abs(l2 - l2d);
            sumGradDiff += Math.abs(g1 - g2);
            n++;
          }
        }
        if (n > 0) {
          const sc = (sumColor / n) * 0.75 + (sumGradDiff / n) * 0.45;
          if (sc < minScore) minScore = sc;
        }
      }
    }
    return minScore;
  }

  function checkRealtimePixelDiff(xPct, yPct) {
    const cache = ensureStagePixelCache();
    if (!cache) return null;
    const { S, p1, p2, bdx, bdy, thresh } = cache;
    const cx = Math.round((xPct / 100) * S);
    const cy = Math.round((yPct / 100) * S);
    let bestScore = 0, bestX = cx, bestY = cy;
    for (let dy = -10; dy <= 10; dy += 4) {
      for (let dx = -10; dx <= 10; dx += 4) {
        const tx = cx + dx, ty = cy + dy;
        if (tx < 6 || tx >= S - 6 || ty < 6 || ty >= S - 6) continue;
        const sc = calcPatchDiff(p1, p2, S, tx, ty, bdx, bdy);
        if (sc > bestScore) { bestScore = sc; bestX = tx; bestY = ty; }
      }
    }
    if (bestScore >= thresh) {
      const rxPct = (bestX / S) * 100;
      const ryPct = (bestY / S) * 100;
      // 既存の登録済み正解の中にある差分を「おまけ」として二重拾いしない
      const st = getCurrentStage();
      if (st && st.differences.some((d) => {
        const dx = (rxPct - d.x) / (d.rx + 3.5);
        const dy = (ryPct - d.y) / (d.ry + 3.5);
        return dx * dx + dy * dy <= 1;
      })) {
        return null;
      }
      return { x: rxPct, y: ryPct, rx: 6.5, ry: 6.5 };
    }
    return null;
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
    document.querySelectorAll(".hint-ring, .hint-zone").forEach((el) => el.remove());
  }

  function showHint() {
    const stage = getCurrentStage();
    const unfound = stage.differences.filter((d) => !foundIds.has(d.id));
    if (unfound.length === 0) return;

    clearHintRings();
    playHintSound();

    missStreak = 0;
    btnHint.classList.remove("nudge");
    restartIdleTimer();

    // 答えそのものを指さず、4つのエリア（ひだりうえ・みぎうえ・ひだりした・みぎした）で教える
    const target = unfound[0];
    if (hintTarget === target) {
      for (const layer of [overlayOrig, overlayDiff]) {
        const ring = document.createElement("div");
        ring.className = "hint-ring";
        Object.assign(ring.style, {left: target.x+"%", top: target.y+"%",
          width: (target.rx*2+7)+"%", height: (target.ry*2+7)+"%"});
        layer.appendChild(ring);
      }
      setFeedback("まるの なかを くらべてね！", "hint");
      window.AppSpeech.speak("まるの なかを くらべてね！");
      hintTimer = setTimeout(clearHintRings, 5200);
      return;
    }
    hintTarget = target;
    const isLeft = target.x < 50;
    const isTop = target.y < 50;
    const areaLabel = (isLeft ? "ひだり" : "みぎ") + (isTop ? "うえ" : "した");

    [overlayOrig, overlayDiff].forEach((layer) => {
      const zone = document.createElement("div");
      zone.className = "hint-zone";
      zone.style.left = isLeft ? "0%" : "44%";
      zone.style.top = isTop ? "0%" : "44%";
      zone.style.width = "56%";
      zone.style.height = "56%";
      layer.appendChild(zone);
    });

    setFeedback(`💡 ${areaLabel} の あたりを よく みてみてね！`, "hint");
    if (window.AppSpeech) {
      window.AppSpeech.speak(`${areaLabel} の あたりを よく みてみてね！`);
    }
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
        savePartial();
      missStreak = 0;
      btnHint.classList.remove("nudge");
      addFoundMarker(hit);
      playCorrectSound();
      if (cheerAvatar) {
        cheerAvatar.classList.remove("cheer-jump");
        void cheerAvatar.offsetWidth;
        cheerAvatar.classList.add("cheer-jump");
      }
      updateStatusUI();

      const remaining = stage.differences.length - foundIds.size;
      if (remaining === 0) {
        showPopBanner("ぜんぶ クリア！ 💮");
        setFeedback("やったー！ ぜんぶ みつけたね！", "good");
        clearTimeout(idleTimer);
        const wasCleared = Boolean(clearedStages[stage.id]);
        const earnedStars = 3;
        const prevStars = (clearedStages[stage.id] && clearedStages[stage.id].stars) || 0;
        clearedStages[stage.id] = {
          clearedAt: new Date().toISOString(),
          stars: Math.max(prevStars, earnedStars)
        };
        saveProgress();
        if (!wasCleared) {
          const nxt = getNextInSameCourse(currentStageIndex);
          if (nxt >= 0) justUnlockedKey = `diff:${STAGES[nxt].id}`;
        }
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
      const alreadyBonus = bonusFoundPoints.some((pt) => Math.hypot(xPct - pt.x, yPct - pt.y) < 7.5);
      if (alreadyBonus) {
        setFeedback("そこは さっき みつけた おまけの ちがいだよ！ ✨", "");
        return;
      }
      const realtimeHit = checkRealtimePixelDiff(xPct, yPct);
      if (realtimeHit) {
        bonusFoundPoints.push({ x: realtimeHit.x, y: realtimeHit.y });
        missStreak = 0;
        addFoundMarker(realtimeHit, true, true);
        playCorrectSound();
        showPopBanner("✨ おまけ はっけん！");
        setFeedback("すごい！ こまかい ちがいも みつけたね！ ✨", "good");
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
    if (window.AppExtras) window.AppExtras.playClap();

    const starsEl = document.getElementById("clear-stars");
    if (starsEl) {
      starsEl.textContent = "★★★";
    }
    rewardStampEmoji.textContent = stage.stampEmoji || "💮";
    rewardStampName.textContent = stage.stampName || stage.title;

    const nextIdx = getNextInSameCourse(currentStageIndex);
    if (nextIdx >= 0) {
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
    currentGameMode = "diff";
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

  if (btnContinue) {
    btnContinue.addEventListener("click", () => {
      playButtonSound();
      currentGameMode = "diff";
      currentIslandId = STAGES[btnContinue.dataset.index].level;
      startStage(Number(btnContinue.dataset.index));
    });
  }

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
      startStage(currentStageIndex, true);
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
    startStage(currentStageIndex, true);
  });

  document.getElementById("btn-play-again").addEventListener("click", () => {
    playButtonSound();
    startStage(currentStageIndex, true);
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
    const nextIdx = getNextInSameCourse(currentStageIndex);
    if (nextIdx >= 0) {
      startStage(nextIdx);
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

  const btnToggleView = document.getElementById("btn-toggle-view");
  if (btnToggleView) {
    btnToggleView.addEventListener("click", () => {
      playButtonSound();
      selectViewMode = selectViewMode === "map" ? "grid" : "map";
      renderStageSelect();
    });
  }

  let miniModalHandlers = { onNext: null, onAgain: null };
  function showMiniClearModal({ title, emoji, desc, onNext, onAgain, hideNext }) {
    const modal = document.getElementById("mini-clear-modal");
    document.getElementById("mini-clear-title").textContent = title;
    document.getElementById("mini-clear-emoji").textContent = emoji;
    document.getElementById("mini-clear-desc").textContent = desc;
    const btnNext = document.getElementById("btn-mini-next");
    if (btnNext) btnNext.classList.toggle("hidden", Boolean(hideNext));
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
    showScreen("select");
  });

  const miniHelpers = {
    playButton: playButtonSound,
    playCorrect: playCorrectSound,
    playMiss: playMissSound,
    playHint: playHintSound,
    playClear: playClearSound,
    recordMiniClear,
    getNextInSameCourse,
    showMiniClearModal
  };

  window.initCount(miniHelpers, showScreen);
  if (window.PuzzleGame) window.PuzzleGame.init(miniHelpers);
  if (window.FindCropGame) window.FindCropGame.init(miniHelpers);
  if (window.MemoryGame) window.MemoryGame.init(miniHelpers);

  document.getElementById("btn-open-puzzle").addEventListener("click", () => {
    playButtonSound();
    currentGameMode = "puzzle";
    showScreen("select");
  });
  document.getElementById("btn-open-findcrop").addEventListener("click", () => {
    playButtonSound();
    currentGameMode = "findcrop";
    showScreen("select");
  });
  document.getElementById("btn-open-memory").addEventListener("click", () => {
    playButtonSound();
    currentGameMode = "memory";
    showScreen("select");
  });

  document.getElementById("btn-puzzle-back").addEventListener("click", () => { playButtonSound(); showScreen("select"); });
  document.getElementById("btn-findcrop-back").addEventListener("click", () => { playButtonSound(); showScreen("select"); });
  document.getElementById("btn-memory-back").addEventListener("click", () => { playButtonSound(); showScreen("select"); });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  syncSoundButtons();
  syncVoiceButtons();
  showScreen("title");
})();
