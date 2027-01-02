(() => {
  const VOICE_KEY = "machigai_land_voice_v2";
  let voiceEnabled = true;
  let currentAudio = null;

  try {
    voiceEnabled = localStorage.getItem(VOICE_KEY) !== "off";
  } catch {
    voiceEnabled = true;
  }

  // テキスト内容から事前収録したずんだもんボイス（assets/voice/*.mp3）へ自動マッピング
  function resolveVoiceKey(text) {
    if (!text) return null;
    if (text.includes("おしゃべり オン")) return "voice_on";
    if (text.includes("ぜんぶ みつけた")) return "clear_all";
    if (text.includes("パズルが かんせい")) return "puzzle_clear";
    if (text.includes("パズルを はめて")) return "puzzle_start";
    if (text.includes("どこにいるかな")) return "find_start";
    if (text.includes("よーく おぼえてね")) return "mem_start";
    if (text.includes("さっき みた え")) return "mem_quiz";
    if (text.includes("せいかい")) return "mem_ok";
    if (text.includes("おしい")) return "mem_ng";
    if (text.includes("まえの ステージ")) return "locked";
    if (text.includes("あたらしい ステージ")) return "unlocked";
    if (text.includes("まるの なかを")) return "hint_circle";
    if (text.includes("ひだりうえ")) return "hint_tl";
    if (text.includes("みぎうえ")) return "hint_tr";
    if (text.includes("ひだりした")) return "hint_bl";
    if (text.includes("みぎした")) return "hint_br";
    if (text.includes("いぬ と いっしょ")) return "mascot_dog";
    if (text.includes("ねこ と いっしょ")) return "mascot_cat";
    if (text.includes("うさぎ と いっしょ")) return "mascot_rabbit";
    if (text.includes("くま と いっしょ")) return "mascot_bear";
    if (text.includes("かずあそび")) return "count_menu";
    if (text.includes("いくつ あるかな")) return "count_howmany";
    if (text.includes("あわせて いくつ")) return "count_add";

    // 「あと Nこ」系
    const m = text.match(/あと\s*(\d+)\s*こ/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (text.includes("みつけてね")) return "start_diff";
      if (n >= 1 && n <= 7) return `rem_${n}`;
      return "rem_other";
    }
    if (text.includes("みつけてね")) return "start_diff";
    return null;
  }

  function stop() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch {}
      currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function speak(text) {
    if (!voiceEnabled || !text) return;
    stop();

    const key = resolveVoiceKey(text);
    if (key) {
      try {
        const audio = new Audio(`assets/voice/${key}.mp3?v=15`);
        audio.volume = 0.95;
        currentAudio = audio;
        const p = audio.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
        return;
      } catch {
        // 再生不可時は無音のまま終了（機械音声には戻さない）
      }
    }
  }

  function isEnabled() {
    return voiceEnabled;
  }

  function toggle() {
    voiceEnabled = !voiceEnabled;
    try { localStorage.setItem(VOICE_KEY, voiceEnabled ? "on" : "off"); } catch {}
    if (!voiceEnabled) stop();
    else speak("おしゃべり オン に したよ！");
    return voiceEnabled;
  }

  window.AppSpeech = { speak, stop, isEnabled, toggle };
})();
