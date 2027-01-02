(() => {
  // 🧩 ぱずる あそび（2x2 / 3x3 / 4x4 タップいれかえ方式・正解位置ロック付き）
  let gridSize = 2;
  let currentStageIdx = 0;
  let tiles = []; // tiles[pos] = pieceIndex (0..n*n-1)
  let selectedPos = null;
  let pieceUrls = [];
  let previewTimer = null;
  let isCleared = false;
  let helpers = null;

  const boardEl = document.getElementById("puzzle-board");
  const previewOverlay = document.getElementById("puzzle-preview-overlay");
  const previewImg = document.getElementById("puzzle-preview-img");
  const stageTitleEl = document.getElementById("puzzle-stage-title");
  const statusEl = document.getElementById("puzzle-status-text");
  const feedbackEl = document.getElementById("puzzle-feedback");

  function init(h) {
    helpers = h;

    document.querySelectorAll(".puzzle-size-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        helpers.playButton();
        gridSize = parseInt(btn.dataset.size, 10) || 2;
        document.querySelectorAll(".puzzle-size-btn").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        start(currentStageIdx);
      });
    });

    document.getElementById("btn-puzzle-hint").addEventListener("click", showPreview);
    document.getElementById("btn-puzzle-next").addEventListener("click", () => {
      helpers.playButton();
      start(pickRandomStage(currentStageIdx));
    });
    document.getElementById("btn-puzzle-reset").addEventListener("click", () => {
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
    selectedPos = null;
    isCleared = false;
    clearTimeout(previewTimer);
    previewOverlay.classList.add("hidden");

    const stage = STAGES[currentStageIdx];
    stageTitleEl.textContent = `${stage.stampEmoji || "🧩"} ${stage.title}`;
    previewImg.src = stage.origImage;
    feedbackEl.textContent = "2つの ピースを タップして いれかえよう！";

    const img = new Image();
    img.onload = () => {
      sliceImage(img);
      setupTiles();
      renderBoard();
      updateStatus();
      window.AppSpeech && window.AppSpeech.speak("パズルを つくろう！ 2つの ピースを タップしてね！");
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

  function setupTiles() {
    const total = gridSize * gridSize;
    tiles = Array.from({ length: total }, (_, i) => i);
    // フィッシャー–イェーツでシャッフルし、全部揃ってしまうのを防ぐ
    for (let attempt = 0; attempt < 10; attempt++) {
      for (let i = total - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
      }
      const wrongCount = tiles.filter((val, idx) => val !== idx).length;
      if (wrongCount >= Math.min(total, 3)) break;
    }
  }

  function updateStatus() {
    const total = gridSize * gridSize;
    const ok = tiles.filter((val, idx) => val === idx).length;
    const rem = total - ok;
    if (rem === 0) {
      statusEl.innerHTML = `かんせい！ すごいね！ 💮`;
    } else {
      statusEl.innerHTML = `あと <span class="count-number">${rem}</span> ピース！`;
    }
  }

  function renderBoard() {
    boardEl.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
    boardEl.innerHTML = "";
    tiles.forEach((pieceIdx, pos) => {
      const locked = pieceIdx === pos;
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "puzzle-tile" + (locked ? " locked" : "") + (selectedPos === pos ? " selected" : "");
      cell.setAttribute("aria-label", `ピース ${pos + 1}`);
      cell.innerHTML = `<img src="${pieceUrls[pieceIdx]}" alt="" draggable="false" />`;
      if (!locked && !isCleared) {
        cell.addEventListener("click", () => handleTileClick(pos));
      }
      boardEl.appendChild(cell);
    });
  }

  function handleTileClick(pos) {
    if (isCleared || tiles[pos] === pos) return;

    if (selectedPos === null) {
      selectedPos = pos;
      helpers.playButton();
      feedbackEl.textContent = "いれかえたい ばしょを タップしよう！";
      renderBoard();
      return;
    }

    if (selectedPos === pos) {
      selectedPos = null;
      renderBoard();
      return;
    }

    // 2ピースを入れ替え
    [tiles[selectedPos], tiles[pos]] = [tiles[pos], tiles[selectedPos]];
    const newlyLocked = tiles[selectedPos] === selectedPos || tiles[pos] === pos;
    selectedPos = null;
    renderBoard();
    updateStatus();

    const allDone = tiles.every((val, idx) => val === idx);
    if (allDone) {
      isCleared = true;
      helpers.playClear();
      helpers.recordMiniClear("puzzle");
      feedbackEl.textContent = "やったー！ パズル かんせい だよ！ 💮";
      window.AppSpeech && window.AppSpeech.speak("すごい！ パズルが かんせい したね！");
      helpers.showMiniClearModal({
        title: "パズル かんせい！ 💮",
        emoji: "🧩",
        desc: `${STAGES[currentStageIdx].title} が できたよ！`,
        onNext: () => start(pickRandomStage(currentStageIdx)),
        onAgain: () => start(currentStageIdx)
      });
    } else if (newlyLocked) {
      helpers.playCorrect();
      feedbackEl.textContent = "ぴったんこ！ すごいね！ ✨";
    } else {
      helpers.playButton();
      feedbackEl.textContent = "つぎは どこかな？";
    }
  }

  function showPreview() {
    if (isCleared) return;
    helpers.playHint();
    previewOverlay.classList.remove("hidden");
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => {
      previewOverlay.classList.add("hidden");
    }, 2400);
  }

  function stop() {
    clearTimeout(previewTimer);
  }

  window.PuzzleGame = { init, start, stop };
})();
