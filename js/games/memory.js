(() => {
  // 🧠 おぼえて クイズ（5秒記憶 → 2択「さっき みた え は どっち？」3問チャレンジ）
  const TOTAL_Q = 3;
  const MEMORIZE_SEC = 5;

  let roundStages = [];
  let qIndex = 0;
  let score = 0;
  let answerSide = 0; // 0 = left/top, 1 = right/bottom
  let phase = "idle"; // memorize | quiz | result
  let timerId = null;
  let secLeft = MEMORIZE_SEC;
  let helpers = null;

  const progressEl = document.getElementById("memory-progress");
  const promptEl = document.getElementById("memory-prompt");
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

  function init(h) {
    helpers = h;
    document.getElementById("btn-memory-ready").addEventListener("click", () => {
      if (phase === "memorize") {
        helpers.playButton();
        enterQuizPhase();
      }
    });
    choiceA.addEventListener("click", () => handleChoice(0));
    choiceB.addEventListener("click", () => handleChoice(1));
    document.getElementById("btn-memory-reset").addEventListener("click", () => {
      helpers.playButton();
      start();
    });
  }

  function start() {
    stop();
    qIndex = 0;
    score = 0;
    // ランダムに3問ピックアップ
    const indices = STAGES.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    roundStages = indices.slice(0, TOTAL_Q).map((i) => STAGES[i]);
    startQuestion();
  }

  function startQuestion() {
    stop();
    phase = "memorize";
    const st = roundStages[qIndex];
    progressEl.textContent = `だい ${qIndex + 1} もん / ${TOTAL_Q}もん`;
    promptEl.textContent = `この え を よーく おぼえてね！`;
    feedbackEl.textContent = `どこに なにが あるかな？`;

    memorizeImg.src = st.origImage;
    memorizeBox.classList.remove("hidden");
    quizBox.classList.add("hidden");
    choiceA.className = "memory-choice-card";
    choiceB.className = "memory-choice-card";

    secLeft = MEMORIZE_SEC;
    timerText.textContent = `あと ${secLeft} びょう`;
    timerBar.style.width = "100%";

    window.AppSpeech && window.AppSpeech.speak(`だい ${qIndex + 1} もん！ この え を よーく おぼえてね！`);

    const startTime = Date.now();
    timerId = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      const remain = Math.max(0, MEMORIZE_SEC - elapsed);
      timerBar.style.width = `${(remain / MEMORIZE_SEC) * 100}%`;
      const ceilSec = Math.ceil(remain);
      if (ceilSec !== secLeft) {
        secLeft = ceilSec;
        timerText.textContent = `あと ${secLeft} びょう`;
      }
      if (remain <= 0) {
        enterQuizPhase();
      }
    }, 80);
  }

  function enterQuizPhase() {
    stop();
    phase = "quiz";
    const st = roundStages[qIndex];
    answerSide = Math.random() < 0.5 ? 0 : 1;

    choiceImgA.src = answerSide === 0 ? st.origImage : st.diffImage;
    choiceImgB.src = answerSide === 1 ? st.origImage : st.diffImage;

    memorizeBox.classList.add("hidden");
    quizBox.classList.remove("hidden");
    promptEl.textContent = "さっき みた え は どっち？";
    feedbackEl.textContent = "おなじ え を タップしてね！";
    window.AppSpeech && window.AppSpeech.speak("さっき みた え は どっちかな？");
  }

  function handleChoice(side) {
    if (phase !== "quiz") return;
    phase = "result";

    const isCorrect = side === answerSide;
    const correctCard = answerSide === 0 ? choiceA : choiceB;
    const wrongCard = answerSide === 0 ? choiceB : choiceA;

    correctCard.classList.add("correct");
    if (isCorrect) {
      score++;
      helpers.playCorrect();
      feedbackEl.textContent = "ピンポーン！ せいかい だよ！ 💮";
      window.AppSpeech && window.AppSpeech.speak("せいかい！ すごいね！");
    } else {
      wrongCard.classList.add("wrong");
      helpers.playMiss();
      feedbackEl.textContent = "おしい！ 〇が ついた ほう だったよ！";
      window.AppSpeech && window.AppSpeech.speak("おしい！ つぎ がんばろう！");
    }

    timerId = setTimeout(() => {
      qIndex++;
      if (qIndex < TOTAL_Q) {
        startQuestion();
      } else {
        helpers.playClear();
        helpers.recordMiniClear("memory");
        window.AppSpeech && window.AppSpeech.speak(`${TOTAL_Q}もん ちゅう ${score}もん せいかい！ よく がんばったね！`);
        helpers.showMiniClearModal({
          title: `${score} / ${TOTAL_Q} もん せいかい！ 💮`,
          emoji: "🧠",
          desc: score === TOTAL_Q ? "パーフェクト！ きおく マスター だね！" : "よく がんばったね！ もう1かい ちょうせんしよう！",
          onNext: () => start(),
          onAgain: () => start()
        });
      }
    }, 1500);
  }

  function stop() {
    if (timerId) {
      clearInterval(timerId);
      clearTimeout(timerId);
      timerId = null;
    }
  }

  window.MemoryGame = { init, start, stop };
})();
