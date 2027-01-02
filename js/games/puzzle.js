(() => {
  // 🧩 5歳児向け 型はめジグソーパズル（ドラッグ＆ドロップ ＋ タップ両対応）
  let gridSize = 2;
  let currentStageIdx = 0;
  let pieceUrls = [];
  let placed = []; // placed[slotIdx] = true/false
  let trayOrder = []; // シャッフルされたピース番号リスト
  let selectedPiece = null;
  let dragGhost = null;
  let draggingPiece = null;
  let isCleared = false;
  let helpers = null;

  const boardEl = document.getElementById("puzzle-board");
  const trayEl = document.getElementById("puzzle-tray");
  const ghostBgEl = document.getElementById("puzzle-ghost-bg");
  const stageTitleEl = document.getElementById("puzzle-stage-title");
  const statusEl = document.getElementById("puzzle-status-text");
  const feedbackEl = document.getElementById("puzzle-feedback");

  function init(h) {
    helpers = h;

    document.getElementById("btn-puzzle-reset").addEventListener("click", () => {
      helpers.playButton();
      start(currentStageIdx);
    });
  }

  function start(stageIdx, level) {
    cleanupDrag();
    currentStageIdx = typeof stageIdx === "number" ? stageIdx : 0;
    if (level) {
      gridSize = level === "easy" ? 2 : level === "normal" ? 3 : 4;
    }
    selectedPiece = null;
    isCleared = false;

    const stage = STAGES[currentStageIdx];
    stageTitleEl.textContent = `${stage.stampEmoji || "🧩"} ${stage.title}`;
    ghostBgEl.src = stage.origImage;
    feedbackEl.textContent = "したの ピースを ぴったりの ばしょに はめよう！";

    const img = new Image();
    img.onload = () => {
      sliceImage(img);
      const total = gridSize * gridSize;
      placed = Array(total).fill(false);
      trayOrder = Array.from({ length: total }, (_, i) => i);
      for (let i = trayOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [trayOrder[i], trayOrder[j]] = [trayOrder[j], trayOrder[i]];
      }
      renderAll();
      window.AppSpeech && window.AppSpeech.speak("パズルを はめて かんせい させよう！");
    };
    img.src = stage.origImage;
  }

  function sliceImage(img) {
    const n = gridSize;
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const sx0 = (img.naturalWidth - side) / 2;
    const sy0 = (img.naturalHeight - side) / 2;
    const cellSrc = side / n;
    const outCell = 220;

    pieceUrls = [];
    const canvas = document.createElement("canvas");
    canvas.width = outCell;
    canvas.height = outCell;
    const ctx = canvas.getContext("2d");

    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        ctx.clearRect(0, 0, outCell, outCell);
        ctx.drawImage(img, sx0 + c * cellSrc, sy0 + r * cellSrc, cellSrc, cellSrc, 0, 0, outCell, outCell);
        pieceUrls.push(canvas.toDataURL("image/jpeg", 0.9));
      }
    }
  }

  function updateStatus() {
    const rem = placed.filter((v) => !v).length;
    if (rem === 0) {
      statusEl.innerHTML = `かんせい！ 💮`;
    } else {
      statusEl.innerHTML = `あと <span class="count-number">${rem}</span> こ！`;
    }
  }

  function renderAll() {
    updateStatus();
    renderBoard();
    renderTray();
  }

  function renderBoard() {
    boardEl.style.gridTemplateColumns = `repeat(${gridSize}, minmax(0, 1fr))`;
    boardEl.style.gridTemplateRows = `repeat(${gridSize}, minmax(0, 1fr))`;
    boardEl.innerHTML = "";
    placed.forEach((isDone, slotIdx) => {
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "puzzle-slot" + (isDone ? " filled" : "") + (selectedPiece !== null && !isDone ? " ready" : "");
      slot.dataset.slot = String(slotIdx);
      slot.setAttribute("aria-label", `わく ${slotIdx + 1}`);
      if (isDone) {
        slot.innerHTML = `<img src="${pieceUrls[slotIdx]}" alt="" draggable="false" />`;
      } else {
        slot.addEventListener("click", () => {
          if (selectedPiece !== null) {
            tryPlace(selectedPiece, slotIdx);
          }
        });
      }
      boardEl.appendChild(slot);
    });
  }

  function renderTray() {
    trayEl.innerHTML = "";
    trayOrder.forEach((pieceIdx) => {
      if (placed[pieceIdx]) return;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "tray-piece" + (selectedPiece === pieceIdx ? " selected" : "");
      chip.dataset.piece = String(pieceIdx);
      chip.innerHTML = `<img src="${pieceUrls[pieceIdx]}" alt="" draggable="false" />`;

      // タップ選択＆指ドラッグ両対応
      chip.addEventListener("pointerdown", (e) => onPiecePointerDown(e, pieceIdx, chip));
      trayEl.appendChild(chip);
    });
  }

  function onPiecePointerDown(e, pieceIdx, chipEl) {
    if (isCleared || placed[pieceIdx]) return;
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    let moved = false;

    function onMove(ev) {
      if (!moved && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 8) {
        moved = true;
        draggingPiece = pieceIdx;
        selectedPiece = pieceIdx;
        chipEl.classList.add("dragging-src");
        dragGhost = document.createElement("img");
        dragGhost.src = pieceUrls[pieceIdx];
        dragGhost.className = "puzzle-drag-ghost";
        document.body.appendChild(dragGhost);
      }
      if (dragGhost) {
        dragGhost.style.left = `${ev.clientX}px`;
        dragGhost.style.top = `${ev.clientY}px`;
      }
    }

    function onUp(ev) {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);

      if (moved) {
        cleanupDrag();
        const dropEl = document.elementFromPoint(ev.clientX, ev.clientY);
        const slotEl = dropEl && dropEl.closest ? dropEl.closest(".puzzle-slot") : null;
        if (slotEl) {
          const slotIdx = parseInt(slotEl.dataset.slot, 10);
          tryPlace(pieceIdx, slotIdx);
        } else {
          renderAll();
        }
      } else {
        // タップ操作
        helpers.playButton();
        selectedPiece = selectedPiece === pieceIdx ? null : pieceIdx;
        feedbackEl.textContent = selectedPiece !== null ? "はめたい わくを タップしよう！" : "したの ピースを ぴったりの ばしょに はめよう！";
        renderAll();
      }
    }

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  }

  function cleanupDrag() {
    if (dragGhost) {
      dragGhost.remove();
      dragGhost = null;
    }
    draggingPiece = null;
  }

  function tryPlace(pieceIdx, slotIdx) {
    if (isCleared || placed[slotIdx]) return;
    if (pieceIdx === slotIdx) {
      placed[slotIdx] = true;
      selectedPiece = null;
      renderAll();

      const allDone = placed.every(Boolean);
      if (allDone) {
        isCleared = true;
        const st = STAGES[currentStageIdx];
        helpers.playClear();
        helpers.recordMiniClear("puzzle", st.id);
        feedbackEl.textContent = "やったー！ パズル かんせい だよ！ 💮";
        window.AppSpeech && window.AppSpeech.speak("すごい！ パズルが かんせい したね！ つぎの ステージが あいたよ！");
        const nextIdx = helpers.getNextInSameCourse(currentStageIdx);
        setTimeout(() => {
          helpers.showMiniClearModal({
            title: "パズル かんせい！ 💮",
            emoji: "🧩",
            desc: `${st.title} が できたよ！`,
            hideNext: nextIdx < 0,
            onNext: () => nextIdx >= 0 && start(nextIdx, STAGES[nextIdx].level),
            onAgain: () => start(currentStageIdx)
          });
        }, 450);
      } else {
        helpers.playCorrect();
        feedbackEl.textContent = "ぴったんこ！ すごいね！ ✨";
      }
    } else {
      helpers.playMiss();
      feedbackEl.textContent = "おしい！ ほかの ばしょかな？";
      const slotEl = boardEl.querySelector(`[data-slot="${slotIdx}"]`);
      if (slotEl) {
        slotEl.classList.add("slot-wrong");
        setTimeout(() => slotEl.classList.remove("slot-wrong"), 400);
      }
    }
  }

  function stop() {
    cleanupDrag();
  }

  window.PuzzleGame = { init, start, stop };
})();
