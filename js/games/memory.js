(() => {
  // 🧠 5歳児向け おぼえて クイズ（ストーリーモード対応：選んだステージを記憶→カーテン→2択→クリアで次解放）
  let currentStageIdx = 0;
  let currentLevel = "easy";
  let memorizeSec = 6;
  let answerSide = 0;
  let phase = "idle"; // memorize | curtain | quiz | result
  let timerId = null;
  let secLeft = 6;
  let helpers = null;

  const titleEl = document.getElementById("memory-stage-title");
  const dotsEl = document.getElementById("memory-dots");
  const promptEl = document.getElementById("memory-prompt");
  const curtainEl = document.getElementById("memory-curtain");
  const memorizeBox = document.getElementById("memory-memorize-box");
  const memorizeImg = document.getElementById("memory-memorize-img");
  const timerBar = document.getElementById("memory-timer-bar");
  const timerText = document.getElementById("memory-timer-text");
  const quizBox = document.getElementById("memory-quiz-box");
  const choiceA = document.getElementById("memory-choice-a");
  const choiceB = document.getElementById("memory-choice-b");
  const choiceImgA = document.getElementById("memory-choice-img-a");
  const choiceImgB = document.getElementById("memory-choice-img-b");
  const feedbackEl = document.getElementById("memory-feedback");

  const pace = document.getElementById("pace");
  let relaxed = true;
  try { relaxed = localStorage.getItem("memory-pace") !== "timer"; } catch {}
  pace.onclick = () => {
    relaxed = !relaxed;
    try { localStorage.setItem("memory-pace", relaxed ? "free" : "timer"); } catch {}
    start(currentStageIdx, currentLevel);
  };

  function init(h) {
    helpers = h;
    document.getElementById("btn-memory-ready").addEventListener("click", () => {
      if (phase === "memorize") {
        helpers.playButton();
        transitionWithCurtain();
      }
    });
    choiceA.addEventListener("click", () => handleChoice(0));
    choiceB.addEventListener("click", () => handleChoice(1));
    document.getElementById("btn-memory-reset").addEventListener("click", () => {
      helpers.playButton();
      start(currentStageIdx, currentLevel);
    });
  }

  function start(stageIdx, level) {
    stop();
    currentStageIdx = typeof stageIdx === "number" ? stageIdx : 0;
    currentLevel = level || STAGES[currentStageIdx].level || "easy";
    memorizeSec = currentLevel === "easy" ? 7 : currentLevel === "normal" ? 5 : 3;

    phase = "memorize";
    const st = STAGES[currentStageIdx];
    if (titleEl) titleEl.textContent = `${st.stampEmoji || "🧠"} ${st.title}`;
    if (dotsEl) dotsEl.innerHTML = `<span class="memory-dot now">🧠</span>`;
    promptEl.textContent = "よーく おぼえてね！";
    feedbackEl.textContent = "じーっと みて おぼえよう！";

    curtainEl.classList.add("hidden");
    memorizeImg.src = st.origImage;
    memorizeBox.classList.remove("hidden");
    quizBox.classList.add("hidden");
    choiceA.className = "memory-choice-card";
    choiceB.className = "memory-choice-card";

    secLeft = memorizeSec;
    timerText.textContent = String(secLeft);
    timerBar.style.width = "100%";

    window.AppSpeech && window.AppSpeech.speak(`${st.title}！ この え を よーく おぼえてね！`);

    pace.textContent = relaxed ? "⏳ タイマーを つかう" : "🌱 ゆっくり あそぶ";
    pace.setAttribute("aria-pressed", String(!relaxed));
    timerBar.closest(".memory-timer-row").classList.toggle("hidden", relaxed);
    if (relaxed) {
      feedbackEl.textContent = "おぼえたら ボタンを おしてね！";
      return;
    }
    if (!memorizeImg.complete) {
      memorizeImg.onload = beginTimer;
    } else beginTimer();
  }

  function beginTimer() {
    memorizeImg.onload = null;
    const startTime = Date.now();
    timerId = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      const remain = Math.max(0, memorizeSec - elapsed);
      timerBar.style.width = `${(remain / memorizeSec) * 100}%`;
      const ceilSec = Math.ceil(remain);
      if (ceilSec !== secLeft) {
        secLeft = ceilSec;
        timerText.textContent = String(secLeft);
      }
      if (remain <= 0) {
        transitionWithCurtain();
      }
    }, 80);
  }

  function transitionWithCurtain() {
    stop();
    phase = "curtain";
    const st = STAGES[currentStageIdx];
    answerSide = Math.random() < 0.5 ? 0 : 1;
    choiceImgA.src = answerSide === 0 ? st.origImage : st.diffImage;
    choiceImgB.src = answerSide === 1 ? st.origImage : st.diffImage;

    curtainEl.classList.remove("hidden");
    timerId = setTimeout(() => {
      memorizeBox.classList.add("hidden");
      quizBox.classList.remove("hidden");
      promptEl.textContent = "さっき みた のは どっち？";
      feedbackEl.textContent = "おなじ え を タップしてね！";
      curtainEl.classList.add("hidden");
      phase = "quiz";
      window.AppSpeech && window.AppSpeech.speak("さっき みた え は どっちかな？");
    }, 650);
  }

  function handleChoice(side) {
    if (phase !== "quiz") return;
    phase = "result";

    const st = STAGES[currentStageIdx];
    const isCorrect = side === answerSide;
    const correctCard = answerSide === 0 ? choiceA : choiceB;
    const wrongCard = answerSide === 0 ? choiceB : choiceA;

    correctCard.classList.add("correct");

    if (isCorrect) {
      helpers.playClear();
      helpers.recordMiniClear("memory", st.id);
      if (dotsEl) dotsEl.innerHTML = `<span class="memory-dot ok">💮</span>`;
      feedbackEl.textContent = "すごい！ せいかい だよ！ 💮";
      window.AppSpeech && window.AppSpeech.speak("せいかい！ つぎの ステージが あいたよ！");
      const nextIdx = helpers.getNextInSameCourse(currentStageIdx);
      timerId = setTimeout(() => {
        helpers.showMiniClearModal({
          title: "せいかい！ すごいね！ 💮",
          emoji: "🧠",
          desc: `${st.title} クリア！`,
          hideNext: nextIdx < 0,
          onNext: () => nextIdx >= 0 && start(nextIdx, STAGES[nextIdx].level),
          onAgain: () => start(currentStageIdx, currentLevel)
        });
      }, 900);
    } else {
      wrongCard.classList.add("wrong");
      helpers.playMiss();
      feedbackEl.textContent = "おしい！ 💮 の ほう だったよ！ もう1かい やってみよう！";
      window.AppSpeech && window.AppSpeech.speak("おしい！ もう1かい ちょうせん しよう！");
      timerId = setTimeout(() => {
        start(currentStageIdx, currentLevel);
      }, 1700);
    }
  }

  function stop() {
    memorizeImg.onload = null;
    if (timerId) {
      clearInterval(timerId);
      clearTimeout(timerId);
      timerId = null;
    }
    if (curtainEl) curtainEl.classList.add("hidden");
  }

  window.MemoryGame = { init, start, stop };
})();
