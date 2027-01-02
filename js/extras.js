(() => {
  const MASCOT_KEY = "machigai_land_mascot_v1";
  const BGM_KEY = "machigai_land_bgm_v1";
  const STICKER_KEY = "machigai_land_stickers_v1";

  const MASCOTS = [
    { id: "dog",    emoji: "🐶", name: "いぬ" },
    { id: "cat",    emoji: "🐱", name: "ねこ" },
    { id: "rabbit", emoji: "🐰", name: "うさぎ" },
    { id: "bear",   emoji: "🐻", name: "くま" }
  ];

  const BASE_STICKERS = ["🐶", "🐱", "🐰", "🐻", "🌟", "🌈", "🌸", "🦋"];

  let mascotEmoji = loadMascot();
  let placedStickers = loadStickers();
  let stickersViewMode = "stamps"; // "stamps" | "board"

  function loadMascot() {
    try { return localStorage.getItem(MASCOT_KEY) || "🐶"; } catch { return "🐶"; }
  }
  function saveMascot(emoji) {
    mascotEmoji = emoji;
    try { localStorage.setItem(MASCOT_KEY, emoji); } catch {}
    syncMascotUI();
  }
  function getMascot() {
    return mascotEmoji;
  }

  function isGlobalSoundOn() {
    try { return localStorage.getItem("machigai_land_sound_v1") !== "off"; } catch { return true; }
  }

  function syncMascotUI() {
    const pickIcon = document.getElementById("mascot-pick-icon");
    if (pickIcon) pickIcon.textContent = mascotEmoji;
    const cheer = document.getElementById("cheer-avatar");
    if (cheer) cheer.textContent = mascotEmoji;
    document.querySelectorAll(".mascot-choice-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.emoji === mascotEmoji);
    });
  }

  function playExtraSe(file, volume = 0.7) {
    if (!isGlobalSoundOn()) return;
    try {
      const a = new Audio(`assets/se/${file}?v=14`);
      a.volume = volume;
      const p = a.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch {}
  }

  function playClap() {
    setTimeout(() => playExtraSe("clap.mp3", 0.55), 380);
  }

  function playUnlock() {
    playExtraSe("unlock.mp3", 0.72);
  }

  // ===== ペタペタ シールちょう =====
  function loadStickers() {
    try {
      const raw = localStorage.getItem(STICKER_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveStickers() {
    try { localStorage.setItem(STICKER_KEY, JSON.stringify(placedStickers)); } catch {}
  }

  function getAvailableStickerEmojis() {
    const set = new Set(BASE_STICKERS);
    try {
      const raw = localStorage.getItem("machigai_land_progress_v1");
      const cleared = raw ? JSON.parse(raw) : {};
      if (typeof STAGES !== "undefined") {
        STAGES.forEach((st) => {
          if (cleared[st.id] && st.stampEmoji) set.add(st.stampEmoji);
        });
      }
    } catch {}
    return Array.from(set);
  }

  function renderStickerBoard() {
    const canvas = document.getElementById("sticker-canvas");
    const palette = document.getElementById("sticker-palette");
    if (!canvas || !palette) return;

    // パレット描画
    const emojis = getAvailableStickerEmojis();
    palette.innerHTML = "";
    emojis.forEach((em) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sticker-palette-btn";
      btn.textContent = em;
      btn.setAttribute("aria-label", `${em} を はる`);
      btn.addEventListener("click", () => {
        const item = {
          id: "sk_" + Date.now() + "_" + Math.floor(Math.random() * 999),
          emoji: em,
          x: +(20 + Math.random() * 60).toFixed(1),
          y: +(22 + Math.random() * 58).toFixed(1),
          scale: 1
        };
        placedStickers.push(item);
        saveStickers();
        playExtraSe("button.mp3", 0.55);
        renderPlacedStickers();
      });
      palette.appendChild(btn);
    });

    renderPlacedStickers();
  }

  function renderPlacedStickers() {
    const canvas = document.getElementById("sticker-canvas");
    if (!canvas) return;
    canvas.querySelectorAll(".placed-sticker").forEach((el) => el.remove());

    placedStickers.forEach((item) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "placed-sticker";
      el.textContent = item.emoji;
      el.style.left = `${item.x}%`;
      el.style.top = `${item.y}%`;
      el.style.transform = `translate(-50%, -50%) scale(${item.scale || 1})`;

      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const startX = e.clientX;
        const startY = e.clientY;
        let moved = false;

        function onMove(ev) {
          if (!moved && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 6) {
            moved = true;
            el.classList.add("dragging");
          }
          if (moved) {
            item.x = +Math.max(6, Math.min(94, ((ev.clientX - rect.left) / rect.width) * 100)).toFixed(1);
            item.y = +Math.max(8, Math.min(92, ((ev.clientY - rect.top) / rect.height) * 100)).toFixed(1);
            el.style.left = `${item.x}%`;
            el.style.top = `${item.y}%`;
          }
        }

        function onUp() {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", onUp);
          el.classList.remove("dragging");
          if (moved) {
            saveStickers();
          } else {
            // タップで大きさ変更（1 → 1.35 → 0.8 → 1）
            item.scale = item.scale === 1 ? 1.35 : item.scale > 1.2 ? 0.8 : 1;
            el.style.transform = `translate(-50%, -50%) scale(${item.scale})`;
            saveStickers();
            playExtraSe("button.mp3", 0.45);
          }
        }

        window.addEventListener("pointermove", onMove, { passive: false });
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
      });

      canvas.appendChild(el);
    });
  }

  function setStampTab(mode) {
    stickersViewMode = mode;
    const stampPanel = document.getElementById("stamps-list-panel");
    const boardPanel = document.getElementById("sticker-board-panel");
    const tabStamps = document.getElementById("btn-tab-stamps");
    const tabBoard = document.getElementById("btn-tab-stickers");
    if (!stampPanel || !boardPanel) return;

    stampPanel.classList.toggle("hidden", mode !== "stamps");
    boardPanel.classList.toggle("hidden", mode !== "board");
    if (tabStamps) tabStamps.classList.toggle("active", mode === "stamps");
    if (tabBoard) tabBoard.classList.toggle("active", mode === "board");
    if (mode === "board") renderStickerBoard();
  }

  function init() {
    // 相棒キャラ選択モーダル
    const btnPick = document.getElementById("btn-mascot-pick");
    const mascotModal = document.getElementById("mascot-modal");
    const btnMascotClose = document.getElementById("btn-mascot-close");
    if (btnPick && mascotModal) {
      btnPick.addEventListener("click", () => {
        playExtraSe("button.mp3", 0.55);
        syncMascotUI();
        mascotModal.classList.remove("hidden");
      });
    }
    if (btnMascotClose && mascotModal) {
      btnMascotClose.addEventListener("click", () => {
        playExtraSe("button.mp3", 0.5);
        mascotModal.classList.add("hidden");
      });
    }
    document.querySelectorAll(".mascot-choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const em = btn.dataset.emoji;
        const name = btn.dataset.name;
        saveMascot(em);
        playExtraSe("correct.mp3", 0.65);
        if (window.AppSpeech) window.AppSpeech.speak(`${name} と いっしょに あそぼうね！`);
        if (mascotModal) mascotModal.classList.add("hidden");
      });
    });

    // シールちょうタブ＆全はがし
    const tabStamps = document.getElementById("btn-tab-stamps");
    const tabBoard = document.getElementById("btn-tab-stickers");
    if (tabStamps) tabStamps.addEventListener("click", () => { playExtraSe("button.mp3", 0.5); setStampTab("stamps"); });
    if (tabBoard) tabBoard.addEventListener("click", () => { playExtraSe("button.mp3", 0.5); setStampTab("board"); });

    const btnClearStickers = document.getElementById("btn-clear-stickers");
    if (btnClearStickers) {
      btnClearStickers.addEventListener("click", () => {
        placedStickers = [];
        saveStickers();
        playExtraSe("button.mp3", 0.5);
        renderPlacedStickers();
      });
    }

    syncMascotUI();
  }

  window.addEventListener("DOMContentLoaded", init);
  window.AppExtras = { getMascot, playClap, playUnlock, renderStickerBoard };
})();
