window.initCount = function (audio, showScreen) {
  const el = id => document.getElementById(id);
  const speak = window.AppSpeech.speak;
  const key = "machigai_count_sets_v1";
  let sets = 0;
  try { sets = Number(localStorage.getItem(key)) || 0; } catch {}
  let level, totals, index;
  function shuffle(values) {
    for (let i = values.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [values[i], values[j]] = [values[j], values[i]];
    }
    return values;
  }
  function menu() {
    el("courses").hidden = false;
    el("round").hidden = true;
    el("count-record").textContent = "🏆 クリア " + sets + " かい";
    window.AppSpeech.stop();
  }
  el("btn-count").onclick = () => {
    audio.playButton();
    showScreen("count");
    menu();
    speak("かずあそび！すきな あそびを えらんでね");
  };
  el("count-home").onclick = () => {
    audio.playButton();
    if (el("courses").hidden) menu();
    else showScreen("title");
  };
  el("courses").querySelectorAll("button").forEach((button, i) => {
    button.onclick = () => {
      audio.playButton();
      level = i;
      index = 0;
      totals = shuffle(Array.from({length: [5,10,9][level]}, (_, n) => n + (level === 2 ? 2 : 1))).slice(0,5);
      el("courses").hidden = true;
      el("round").hidden = false;
      ask();
    };
  });

  function ask() {
    const total = totals[index];
    const adding = level === 2;
    const first = adding ? Math.ceil(total / 2) : total;
    const formula = adding ? first + " ＋ " + (total-first) : "";
    const fruit = el("fruit"), choices = el("choices"), next = el("advance");
    const say = text => {
      el("coach").textContent = text;
      speak(text);
    };
    next.hidden = true;
    fruit.replaceChildren();
    choices.replaceChildren();
    el("trail").textContent = "★".repeat(index) + "☆".repeat(5-index);
    el("question").textContent = adding ? formula + " ＝ ？" : "いくつ あるかな？";
    el("coach").textContent = "ひとつずつ タッチして かぞえよう！";
    speak(adding ? first + "たす" + (total-first) + "、あわせて いくつ？" : "いくつ あるかな？ ひとつずつ タッチしてね");
    let counted = 0;
    for (const size of adding ? [first,total-first] : [total]) {
      if (fruit.childElementCount) fruit.append("＋");
      const group = document.createElement("div");
      fruit.append(group);
      for (let i = 0; i < size; i++) {
        const item = document.createElement("button");
        item.textContent = ["🍎","🍓","🍊"][level];
        item.onclick = () => {
          item.disabled = true;
          item.dataset.number = ++counted;
          audio.playButton();
          say(counted + " こ" + (counted === total ? "！ おなじ すうじを おしてね" : ""));
        };
        group.append(item);
      }
    }
    const low = Math.max(1, Math.min(total - Math.floor(Math.random()*3), level ? 8 : 3));
    for (const number of shuffle([low, low+1, low+2])) {
      const answer = document.createElement("button");
      answer.textContent = number;
      choices.append(answer);
      answer.onclick = () => {
        if (total !== number) {
          answer.disabled = true;
          audio.playHint();
          say(counted === total ? "ぜんぶで " + total + " こだよ！" : "まだ かぞえていない くだものを おしてね");
          return;
        }
        for (const button of el("round").querySelectorAll("button")) button.disabled = true;
        answer.classList.add("right");
        index++;
        const done = index === totals.length;
        el("trail").textContent = "★".repeat(index) + "☆".repeat(5-index);
        el("question").textContent = (adding ? formula + " ＝ " : "ぜんぶで ") + total + (adding ? "" : " こ！");
        if (done) {
          sets++;
          try { localStorage.setItem(key, String(sets)); } catch {}
          audio.playClear();
        } else audio.playCorrect();
        say(done ? "５もん できたね！ はなまる！" : "せいかい！ " + total + " こだね！");
        next.hidden = next.disabled = false;
        next.textContent = done ? "あそびを えらぶ" : "つぎへ ▶";
        next.onclick = done ? menu : ask;
        next.focus({preventScroll:true});
      };
    }
  }
};
