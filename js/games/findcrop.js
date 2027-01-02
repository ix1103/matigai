(() => {
  // 🔎 どこにいるかな？（きりぬきさがし）
  let currentStageIdx = 0;
  let targets = []; // { id, x, y, r, canvas, found }
  let targetCount = 4;
  let hintTimer = null;
  let helpers = null;
  let pendingImage, resultTimer;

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
  }

  function start(stageIdx, level) {
    stop();
    trayEl.replaceChildren();
    targets = [];
    currentStageIdx = typeof stageIdx === "number" ? stageIdx : 0;
    targetCount = level === "easy" ? 3 : level === "hard" ? 5 : 4;
    clearHint();
    overlayEl.innerHTML = "";

    const stage = STAGES[currentStageIdx];
    stageTitleEl.textContent = `${stage.stampEmoji || "🔎"} ${stage.title}`;
    imgEl.src = stage.origImage;
    feedbackEl.textContent = "まるい えと おなじ ところを タップしよう！";

    const img = pendingImage = new Image();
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
      { xMin: 18, xMax: 42, yMin: 18, yMax: 42 },
      { xMin: 58, xMax: 82, yMin: 18, yMax: 42 },
      { xMin: 18, xMax: 42, yMin: 58, yMax: 82 },
      { xMin: 58, xMax: 82, yMin: 58, yMax: 82 },
      { xMin: 42, xMax: 58, yMin: 42, yMax: 58 }
    ];
    // シャッフルして targetCount 個選ぶ
    for (let i = zones.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [zones[i], zones[j]] = [zones[j], zones[i]];
    }

    const sz = 160;

    const cropRatio = 0.18; // 元画像の18%四方を切り抜き
    const sw = img.naturalWidth * cropRatio;
    const sh = img.naturalHeight * cropRatio;

    targets = zones.slice(0, targetCount).map((z, idx) => {
      const x = +(z.xMin + Math.random() * (z.xMax - z.xMin)).toFixed(1);
      const y = +(z.yMin + Math.random() * (z.yMax - z.yMin)).toFixed(1);
      const cx = (x / 100) * img.naturalWidth;
      const cy = (y / 100) * img.naturalHeight;

      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = sz;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, cx - sw / 2, cy - sh / 2, sw, sh, 0, 0, sz, sz);
      return {
        id: `fc_${idx}`,
        x,
        y,
        r: 11.5,
        canvas,
        found: false
      };
    });
  }

  function renderTray() {
    trayEl.innerHTML = "";
    const firstUnfound = targets.findIndex((t) => !t.found);
    targets.forEach((t, idx) => {
      const isFocus = idx === firstUnfound;
      const item = document.createElement("div");
      item.className = "crop-chip" + (t.found ? " found" : "") + (isFocus ? " focus-chip" : "");
      item.innerHTML = `${t.found ? `<span class="crop-check">💮</span>` : (isFocus ? `<span class="crop-loupe-tag">🔎</span>` : "")}`;
      item.prepend(t.canvas);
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
        const st = STAGES[currentStageIdx];
        feedbackEl.textContent = "すごい！ ぜんぶ みつけたね！ 💮";
        helpers.playClear();
        helpers.recordMiniClear("findcrop", st.id);
        window.AppSpeech && window.AppSpeech.speak("すごい！ ぜんぶ みつけたね！ つぎの ステージが あいたよ！");
        const nextIdx = helpers.getNextInSameCourse(currentStageIdx);
        resultTimer = setTimeout(() => {
          helpers.showMiniClearModal({
            title: "ぜんぶ みつけたね！ 💮",
            emoji: "🔎",
            desc: `${st.title} クリア！`,
            hideNext: nextIdx < 0,
            onNext: () => nextIdx >= 0 && start(nextIdx, STAGES[nextIdx].level),
            onAgain: () => start(currentStageIdx, st.level)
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
    overlayEl.querySelectorAll(".hint-ring, .hint-zone").forEach((el) => el.remove());
  }

  function showHint() {
    const target = targets.find((t) => !t.found);
    if (!target) return;
    clearHint();
    helpers.playHint();
    const isLeft = target.x < 50;
    const isTop = target.y < 50;
    const areaLabel = (isLeft ? "ひだり" : "みぎ") + (isTop ? "うえ" : "した");
    const zone = document.createElement("div");
    zone.className = "hint-zone";
    zone.style.left = isLeft ? "0%" : "44%";
    zone.style.top = isTop ? "0%" : "44%";
    zone.style.width = "56%";
    zone.style.height = "56%";
    overlayEl.appendChild(zone);
    feedbackEl.textContent = `💡 ${areaLabel} の あたりを みてみてね！`;
    window.AppSpeech && window.AppSpeech.speak(`${areaLabel} の あたりを みてみてね！`);
    hintTimer = setTimeout(clearHint, 3200);
  }

  function stop() {
    if (pendingImage) pendingImage.onload = null;
    clearTimeout(resultTimer);
    clearHint();
  }

  window.FindCropGame = { init, start, stop };
})();
