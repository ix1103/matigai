(() => {
  let currentStageIndex = 0;
  let foundIds = new Set();
  let soundEnabled = true;
  let audioCtx = null;
  let hintTimer = null;
  let confettiAnimId = null;

  // DOM要素
  const stageNav = document.getElementById("stage-nav");
  const stageSubtitle = document.getElementById("stage-subtitle");
  const remainingCountEl = document.getElementById("remaining-count");
  const instructionTextEl = document.getElementById("instruction-text");
  const progressDotsEl = document.getElementById("progress-dots");
  const imgOrig = document.getElementById("img-orig");
  const imgDiff = document.getElementById("img-diff");
  const stageOrig = document.getElementById("stage-orig");
  const stageDiff = document.getElementById("stage-diff");
  const overlayOrig = document.getElementById("overlay-orig");
  const overlayDiff = document.getElementById("overlay-diff");
  const feedbackMessage = document.getElementById("feedback-message");

  const btnHint = document.getElementById("btn-hint");
  const btnSound = document.getElementById("btn-sound");
  const soundIcon = document.getElementById("sound-icon");
  const soundLabel = document.getElementById("sound-label");
  const btnReset = document.getElementById("btn-reset");

  const clearModal = document.getElementById("clear-modal");
  const foundSummaryList = document.getElementById("found-summary-list");
  const btnPlayAgain = document.getElementById("btn-play-again");
  const btnNextStage = document.getElementById("btn-next-stage");
  const confettiCanvas = document.getElementById("confetti-canvas");

  // Web Audio API でやさしい効果音を生成
  function getAudioCtx() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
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

  function playCorrectSound() {
    // やさしい「ピンポーン♪」
    playTone(880, 0, 0.16, "triangle", 0.25);
    playTone(1174.66, 0.13, 0.32, "triangle", 0.25);
  }

  function playMissSound() {
    // やわらかい「ぽこん」
    playTone(260, 0, 0.14, "sine", 0.16);
    playTone(210, 0.09, 0.16, "sine", 0.14);
  }

  function playHintSound() {
    // キラキラ音
    playTone(659.25, 0, 0.14, "sine", 0.16);
    playTone(987.77, 0.1, 0.18, "sine", 0.16);
    playTone(1318.5, 0.2, 0.28, "sine", 0.18);
  }

  function playClearSound() {
    // ファンファーレ（ド・ミ・ソ・ド！）
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, idx * 0.12, idx === 3 ? 0.55 : 0.2, "triangle", 0.26);
    });
  }

  function getCurrentStage() {
    return STAGES[currentStageIndex];
  }

  function renderStageNav() {
    if (STAGES.length <= 1) {
      stageNav.classList.add("hidden");
      return;
    }
    stageNav.classList.remove("hidden");
    stageNav.innerHTML = "";
    STAGES.forEach((st, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stage-tab" + (idx === currentStageIndex ? " active" : "");
      btn.textContent = `${idx + 1}. ${st.title}`;
      btn.addEventListener("click", () => loadStage(idx));
      stageNav.appendChild(btn);
    });
  }

  function loadStage(index) {
    currentStageIndex = index;
    foundIds = new Set();
    clearHintRings();
    stopConfetti();
    clearModal.classList.add("hidden");

    const stage = getCurrentStage();
    stageSubtitle.textContent = stage.subtitle;
    imgOrig.src = stage.origImage;
    imgDiff.src = stage.diffImage;

    overlayOrig.innerHTML = "";
    overlayDiff.innerHTML = "";

    renderStageNav();
    updateStatusUI();
    setFeedback("どっちの えを タップしても だいじょうぶだよ！", "");
  }

  function updateStatusUI() {
    const stage = getCurrentStage();
    const total = stage.differences.length;
    const found = foundIds.size;
    const remaining = total - found;

    if (remaining > 0) {
      instructionTextEl.innerHTML = `まちがいを あと <span id="remaining-count" class="count-number">${remaining}</span> こ みつけて タップしよう！`;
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
    hintTimer = setTimeout(() => {
      clearHintRings();
    }, 3500);
  }

  function handleBoardClick(event, overlayLayer) {
    const stage = getCurrentStage();
    if (foundIds.size >= stage.differences.length) return;

    const rect = overlayLayer.getBoundingClientRect();
    const clientX = event.clientX;
    const clientY = event.clientY;
    const xPct = ((clientX - rect.left) / rect.width) * 100;
    const yPct = ((clientY - rect.top) / rect.height) * 100;

    // 子供がタップしやすいように、楕円半径に少しゆとり（+2.2%）を持たせて判定
    const margin = 2.2;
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
      setFeedback(`せいかい！ 「${hit.label}」を みつけたよ！`, "good");

      if (foundIds.size === stage.differences.length) {
        setTimeout(showClearModal, 600);
      }
    } else {
      // すでに発見済みの場所を押した場合はミス音を出さない
      const alreadyFound = stage.differences.some((diff) => {
        if (!foundIds.has(diff.id)) return false;
        const dx = (xPct - diff.x) / (diff.rx + margin);
        const dy = (yPct - diff.y) / (diff.ry + margin);
        return dx * dx + dy * dy <= 1;
      });
      if (alreadyFound) {
        setFeedback("そこは もう みつけたよ！ ほかの ばしょを さがしてみよう！", "");
        return;
      }
      playMissSound();
      showMissMark(overlayLayer, xPct, yPct);
      setFeedback("おしい！ もうすこし よく みてみよう！", "");
    }
  }

  function showClearModal() {
    const stage = getCurrentStage();
    playClearSound();

    foundSummaryList.innerHTML = "";
    stage.differences.forEach((d) => {
      const li = document.createElement("li");
      li.textContent = d.label;
      foundSummaryList.appendChild(li);
    });

    if (STAGES.length > 1 && currentStageIndex < STAGES.length - 1) {
      btnNextStage.classList.remove("hidden");
    } else {
      btnNextStage.classList.add("hidden");
    }

    clearModal.classList.remove("hidden");
    startConfetti();
  }

  // 紙吹雪アニメーション
  function startConfetti() {
    stopConfetti();
    const ctx = confettiCanvas.getContext("2d");
    const resize = () => {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    };
    resize();

    const colors = ["#ff6f91", "#ffd54f", "#4fc3f7", "#81c784", "#ce93d8", "#ffab91"];
    const pieces = Array.from({ length: 75 }, () => ({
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
    if (ctx) {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  // イベント登録
  stageOrig.addEventListener("click", (e) => handleBoardClick(e, overlayOrig));
  stageDiff.addEventListener("click", (e) => handleBoardClick(e, overlayDiff));

  btnHint.addEventListener("click", showHint);

  btnSound.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    btnSound.setAttribute("aria-pressed", String(soundEnabled));
    soundIcon.textContent = soundEnabled ? "🔊" : "🔇";
    soundLabel.textContent = soundEnabled ? "おと オン" : "おと オフ";
    if (soundEnabled) playCorrectSound();
  });

  btnReset.addEventListener("click", () => loadStage(currentStageIndex));
  btnPlayAgain.addEventListener("click", () => loadStage(currentStageIndex));
  btnNextStage.addEventListener("click", () => {
    if (currentStageIndex + 1 < STAGES.length) {
      loadStage(currentStageIndex + 1);
    }
  });

  // 初期ロード
  loadStage(0);
})();
