(() => {
  const STORAGE_KEY = "machigai_land_progress_v1";

  let currentScreen = "title";
  let prevScreenBeforeStamps = "title";
  let currentLevelFilter = "all";
  let currentStageIndex = 0;
  let foundIds = new Set();
  let soundEnabled = true;
  let audioCtx = null;
  let hintTimer = null;
  let confettiAnimId = null;
  let clearedStages = loadProgress();

  // 画面セクション
  const screens = {
    title: document.getElementById("screen-title"),
    select: document.getElementById("screen-select"),
    play: document.getElementById("screen-play"),
    stamps: document.getElementById("screen-stamps")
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
    document.querySelectorAll(".level-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      playButtonSound();
      currentLevelFilter = tab.dataset.filter;
      renderStageSelect();
    });
  });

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
    syncSoundButtons();
    if (soundEnabled) playCorrectSound();
  }

  // 画面切り替え
  function showScreen(name) {
    clearHintRings();
    stopConfetti();
    clearModal.classList.add("hidden");

    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("hidden", key !== name);
    });
    currentScreen = name;

    if (name === "title") renderTitle();
    if (name === "select") renderStageSelect();
    if (name === "stamps") renderStampBook();
    if (name === "play") requestAnimationFrame(layoutBoards);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // どのデバイス・画面比率でも2枚の絵が重ならず最大サイズで1画面に収まるよう自動計算
  function layoutBoards() {
    if (!boardsWrapper || currentScreen !== "play") return;
    const availW = boardsWrapper.clientWidth;
    const availH = boardsWrapper.clientHeight;
    if (availW <= 0 || availH <= 0) return;

    const isPortrait = availH > availW;
    boardsWrapper.classList.toggle("is-portrait", isPortrait);

    const headerEl = boardsWrapper.querySelector(".picture-header");
    const headerH = headerEl ? headerEl.offsetHeight : 24;
    const borderPx = isPortrait ? 6 : 8;
    const gapPx = isPortrait ? 8 : 14;

    let maxW;
    if (isPortrait) {
      const maxHPerCard = (availH - gapPx) / 2 - headerH - borderPx;
      maxW = Math.min(availW - 4, maxHPerCard, 520);
    } else {
      const maxWPerCard = (availW - gapPx) / 2 - borderPx;
      const maxHPerCard = availH - headerH - borderPx - 4;
      maxW = Math.min(maxWPerCard, maxHPerCard, 560);
    }
    const finalW = Math.max(120, Math.floor(maxW));
    boardsWrapper.style.setProperty("--board-w", `${finalW}px`);
  }

  if (typeof ResizeObserver !== "undefined" && boardsWrapper) {
    new ResizeObserver(() => layoutBoards()).observe(boardsWrapper);
  }
  window.addEventListener("resize", layoutBoards);
  window.addEventListener("orientationchange", () => setTimeout(layoutBoards, 120));
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", layoutBoards);
  }
  imgOrig.addEventListener("load", layoutBoards);
  imgDiff.addEventListener("load", layoutBoards);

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

  const STYLE_LABELS = {
    watercolor: "🎨 すいさい",
    clay: "🧸 クレイ",
    pixel: "👾 ドット"
  };

  function renderStageSelect() {
    document.querySelectorAll(".level-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.filter === currentLevelFilter);
    });

    stageGrid.innerHTML = "";
    STAGES.forEach((st, idx) => {
      if (currentLevelFilter !== "all") {
        const matchLevel = st.level === currentLevelFilter;
        const matchStyle = st.style === currentLevelFilter;
        if (!matchLevel && !matchStyle) return;
      }
      const isCleared = Boolean(clearedStages[st.id]);
      const lv = st.level || "easy";
      const styleTag = STYLE_LABELS[st.style] ? `<span class="level-badge special">${STYLE_LABELS[st.style]}</span>` : "";
      const card = document.createElement("button");
      card.type = "button";
      card.className = "stage-card";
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
  }

  function renderStampBook() {
    const earned = getEarnedCount();
    if (earned === STAGES.length && STAGES.length > 0) {
      stampBookLead.textContent = `ぜんぶの スタンプを あつめたよ！ すごいね！ 💮`;
    } else {
      stampBookLead.textContent = `あつめた スタンプ：${earned} / ${STAGES.length} こ`;
    }

    stampGrid.innerHTML = "";
    STAGES.forEach((st, idx) => {
      const record = clearedStages[st.id];
      const slot = document.createElement("div");
      slot.className = "stamp-slot" + (record ? " earned" : "");
      slot.innerHTML = `
        <div class="stamp-circle">${record ? (st.stampEmoji || "💮") : "？"}</div>
        <p class="stamp-name">${record ? (st.stampName || st.title) : `ステージ ${idx + 1}`}</p>
        <p class="stamp-status">${record ? "💮 ゲット！" : "まだ だよ"}</p>
      `;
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
    setFeedback("どっちの えを タップしても だいじょうぶだよ！", "");
    showScreen("play");
  }

  function updateStatusUI() {
    const stage = getCurrentStage();
    const total = stage.differences.length;
    const found = foundIds.size;
    const remaining = total - found;

    if (remaining > 0) {
      instructionTextEl.innerHTML = `あと <span class="count-number">${remaining}</span> こ みつけよう！`;
    } else {
      instructionTextEl.innerHTML = `ぜんぶ みつけたよ！ すごいね！ 💮`;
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
    const diameter = Math.max(diff.rx, diff.ry) * 2.15;
    [overlayOrig, overlayDiff].forEach((layer) => {
      const circle = document.createElement("div");
      circle.className = "found-circle";
      circle.style.left = `${diff.x}%`;
      circle.style.top = `${diff.y}%`;
      circle.style.width = `${diameter}%`;
      circle.style.height = `${diameter}%`;
      layer.appendChild(circle);
      spawnSparkles(layer, diff.x, diff.y);
    });
  }

  function showMissMark(layer, xPct, yPct) {
    const mark = document.createElement("div");
    mark.className = "miss-mark";
    mark.textContent = "×";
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

    const target = unfound[0];
    const size = Math.max(target.rx, target.ry) * 2.5;
    [overlayOrig, overlayDiff].forEach((layer) => {
      const ring = document.createElement("div");
      ring.className = "hint-ring";
      ring.style.left = `${target.x}%`;
      ring.style.top = `${target.y}%`;
      ring.style.width = `${size}%`;
      ring.style.height = `${size}%`;
      layer.appendChild(ring);
    });

    setFeedback("ヒント！ きらきら ひかっている あたりを みてみてね！", "hint");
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
      addFoundMarker(hit);
      playCorrectSound();
      updateStatusUI();

      const remaining = stage.differences.length - foundIds.size;
      if (remaining === 0) {
        showPopBanner("ぜんぶ クリア！ 💮");
        setFeedback("やったー！ ぜんぶ みつけたね！", "good");
        setTimeout(showClearModal, 750);
      } else if (remaining === 1) {
        showPopBanner("あと 1こ！ ⭐");
        setFeedback("すごい！ あと 1こ だよ！", "good");
      } else {
        showPopBanner(`せいかい！ あと ${remaining}こ ✨`);
        setFeedback(`せいかい！ あと ${remaining}こ さがそう！`, "good");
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
      setFeedback("おしい！ もういっかい よく みてみよう！", "");
    }
  }

  function showClearModal() {
    const stage = getCurrentStage();
    playClearSound();

    // クリア記録を保存
    clearedStages[stage.id] = { clearedAt: new Date().toISOString() };
    saveProgress();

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
      currentLevelFilter = tab.dataset.filter;
      renderStageSelect();
    });
  });

  document.querySelectorAll(".sound-btn").forEach((btn) => {
    btn.addEventListener("click", toggleSound);
  });

  stageOrig.addEventListener("click", (e) => handleBoardClick(e, overlayOrig));
  stageDiff.addEventListener("click", (e) => handleBoardClick(e, overlayDiff));
  document.getElementById("btn-hint").addEventListener("click", showHint);
  document.getElementById("btn-reset").addEventListener("click", () => {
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

  // 初期化
  syncSoundButtons();
  showScreen("title");
})();
