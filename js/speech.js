(() => {
  const VOICE_KEY = "machigai_land_voice_v1";
  let voiceEnabled = true;
  let jaVoice = null;

  try {
    voiceEnabled = localStorage.getItem(VOICE_KEY) !== "off";
  } catch {
    voiceEnabled = true;
  }

  function pickJaVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ja") && /female|kyoko|haruka|nanami|o-ren/i.test(v.name)) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ja")) ||
      null
    );
  }

  if ("speechSynthesis" in window) {
    jaVoice = pickJaVoice();
    window.speechSynthesis.onvoiceschanged = () => {
      jaVoice = pickJaVoice();
    };
  }

  function speak(text) {
    if (!voiceEnabled || !text || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "ja-JP";
      utter.rate = 1.02;
      utter.pitch = 1.15;
      utter.volume = 0.9;
      if (!jaVoice) jaVoice = pickJaVoice();
      if (jaVoice) utter.voice = jaVoice;
      window.speechSynthesis.speak(utter);
    } catch {
      // 音声合成非対応環境では無視
    }
  }

  function stop() {
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch {}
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
