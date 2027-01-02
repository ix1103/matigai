(() => {
  // 🔎 どこにいるかな？（きりぬきさがし）
  let currentStageIdx = 0;
  let targets = []; // { id, x, y, r, thumbUrl, found }
  let targetCount = 4;
  let hintTimer = null;
  let helpers = null;

  const stageTitleEl = document.getElementById("findcrop-stage-title");
  const statusEl = document.getElementById("findcrop-status-text");
  const imgEl = document.getElementById("findcrop-img");
  const stageBox = document.getElementById("findcrop-stage-box");
  const overlayEl = document.getElementById("findcrop-overlay");
  const trayEl = document.getElementById("findcrop-tray");
  const feedbackEl = document.getElementById("findcrop-feedback");

  function init(h) {
    helpers = h;
    stageBox.addEventListener("click", handleBoardTap);
    document.getElementById("btn-findcrop-hint").addEventListener("click", showHint);
    document.getElementById("btn-findcrop-next").addEventListener("click", () => {
      helpers.playButton();
      start(pickRandomStage(currentStageIdx));
    });
    document.getElementById("btn-findcrop-reset").addEventListener("click", () => {
      helpers.playButton();
      start(currentStageIdx);
    });
  }

  function pickRandomStage(excludeIdx) {
    if (STAGES.length <= 1) return 0;
    let idx = excludeIdx;
    while (idx === excludeIdx) {
      idx = Math.floor(Math.random() * STAGES.length);
    }
    return idx;
  }

  function start(stageIdx) {
    currentStageIdx = typeof stageIdx === "number" ? stageIdx : pickRandomStage(-1);
    clearHint();
    overlayEl.innerHTML = "";

    const stage = STAGES[currentStageIdx];
    stageTitleEl.textContent = `${stage.stampEmoji || "🔎"} ${stage.title}`;
    imgEl.src = stage.origImage;
    feedbackEl.textContent = "したの まるい えと おなじ ところを タップしよう！";

    const img = new Image();
    img.onload = () => {
      generateTargets(img);
      renderTray();
      updateStatus();
      window.AppSpeech && window.AppSpeech.speak(`どこにいるかな？ ${targets.length}こ みつけてね！`);
    };
    img.src = stage.origImage;
  }

  function generateTargets(img) {
    // 画面を4象限ベースでバランスよくランダム配置（重ならないように）
    const zones = [
      { xMin: 18, xMax: 44, yMin: 18, yMax: 45 },
      { xMin: 56, xMax: 82, yMin: 18, yMax: 45 },
      { xMin: 18, xMax: 44, yMin: 55, yMax: 82 },
      { xMin: 56, xMax: 82, yMin: 55, yMax: 82 }
    ];
    // シャッフルして targetCount 個選ぶ
    for (let i = zones.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [zones[i], zones[j]] = [zones[j], zones[i]];
    }

    const canvas = document.createElement("canvas");
    const sz = 140;
    canvas.width = sz;
    canvas.height = sz;
    const ctx = canvas.getContext("2d");

    const cropRatio = 0.18; // 元画像の18%四方を切り抜き
    const sw = img.naturalWidth * cropRatio;
    const sh = img.naturalHeight * cropRatio;

    targets = zones.slice(0, targetCount).map((z, idx) => {
      const x = +(z.xMin + Math.random() * (z.xMax - z.xMin)).toFixed(1);
      const y = +(z.yMin + Math.random() * (z.yMax - z.yMin)).toFixed(1);
      const cx = (x / 100) * img.naturalWidth;
      const cy = (y / 100) * img.naturalHeight;

      ctx.clearRect(0, 0, sz, sz);
      ctx.drawImage(img, cx - sw / 2, cy - sh / 2, sw, sh, 0, 0, sz, sz);
      return {
        id: `fc_${idx}`,
        x,
        y,
        r: 11.5,
        thumbUrl: canvas.toDataURL("image/jpeg", 0.9),
        found: false
      };
    });
  }

  function renderTray() {
    trayEl.innerHTML = "";
    targets.forEach((t) => {
      const item = document.createElement("div");
      item.className = "crop-chip" + (t.found ? " found" : "");
      item.innerHTML = `<img src="${t.thumbUrl}" alt="" draggable="false" />${t.found ? `<span class="crop-check">💮</span>` : ""}`;
      trayEl.appendChild(item);
    });
  }

  function updateStatus() {
    const rem = targets.filter((t) => !t.found).length;
    if (rem === 0) {
      statusEl.innerHTML = `ぜんぶ みつけたよ！ 💮`;
    } else {
      statusEl.innerHTML = `あと <span class="count-number">${rem}</span> こ さがそう！`;
    }
  }

  function handleBoardTap(e) {
    if (targets.every((t) => t.found)) return;
    const rect = overlayEl.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;

    let hit = null;
    for (const t of targets) {
      if (t.found) continue;
      const dist = Math.hypot(xPct - t.x, yPct - t.y);
      if (dist <= t.r) {
        hit = t;
        break;
      }
    }

    if (hit) {
      clearHint();
      hit.found = true;
      helpers.playCorrect();

      const circle = document.createElement("div");
      circle.className = "found-circle";
      circle.style.left = `${hit.x}%`;
      circle.style.top = `${hit.y}%`;
      circle.style.width = "18%";
      circle.style.height = "18%";
      overlayEl.appendChild(circle);

      renderTray();
      updateStatus();

      const rem = targets.filter((t) => !t.found).length;
      if (rem === 0) {
        feedbackEl.textContent = "すごい！ ぜんぶ みつけたね！ 💮";
        helpers.playClear();
        helpers.recordMiniClear("findcrop");
        window.AppSpeech && window.AppSpeech.speak("すごい！ ぜんぶ みつけたね！ はなまる！");
        setTimeout(() => {
          helpers.showMiniClearModal({
            title: "ぜんぶ みつけたね！ 💮",
            emoji: "🔎",
            desc: `${STAGES[currentStageIdx].title} クリア！`,
            onNext: () => start(pickRandomStage(currentStageIdx)),
            onAgain: () => start(currentStageIdx)
          });
        }, 550);
      } else {
        feedbackEl.textContent = `みつけた！ あと ${rem}こ だよ！ ✨`;
        window.AppSpeech && window.AppSpeech.speak(`やったね！ あと ${rem}こ！`);
      }
    } else {
      helpers.playMiss();
      const mark = document.createElement("div");
      mark.className = "miss-mark";
      mark.textContent = "×";
      mark.style.left = `${xPct}%`;
      mark.style.top = `${yPct}%`;
      overlayEl.appendChild(mark);
      setTimeout(() => mark.remove(), 650);
      feedbackEl.textContent = "おしい！ もういっかい さがしてみよう！";
    }
  }

  function clearHint() {
    clearTimeout(hintTimer);
    overlayEl.querySelectorAll(".hint-ring").forEach((el) => el.remove());
  }

  function showHint() {
    const target = targets.find((t) => !t.found);
    if (!target) return;
    clearHint();
    helpers.playHint();
    const ring = document.createElement("div");
    ring.className = "hint-ring";
    ring.style.left = `${target.x}%`;
    ring.style.top = `${target.y}%`;
    ring.style.width = "22%";
    ring.style.height = "22%";
    overlayEl.appendChild(ring);
    feedbackEl.textContent = "きらきらの あたりを みてみてね！";
    hintTimer = setTimeout(clearHint, 3200);
  }

  function stop() {
    clearHint();
  }

  window.FindCropGame = { init, start, stop };
})();
