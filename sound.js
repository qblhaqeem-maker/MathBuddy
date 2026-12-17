/* ==========================================================================
   MATHBUDDY UNIFIED AUDIO & BGM ENGINE
   ========================================================================== */
const AudioEngine = (function () {
  let audioCtx = null;
  let bgmGainNode = null;
  let isBgmPlaying = false;
  let bgmTimer = null;
  let currentNoteIdx = 0;

  const settings = {
    bgmEnabled: localStorage.getItem('MATH_BGM_ENABLED') !== 'false',
    sfxEnabled: localStorage.getItem('MATH_SFX_ENABLED') !== 'false',
    bgmVolume: parseFloat(localStorage.getItem('MATH_BGM_VOL') || '0.25')
  };

  const PROFILE = {
    oscType: 'triangle',
    tempoMs: 360,
    noteDuration: 0.32,
    gain: 0.075,
    notes: [
      261.63, 293.66, 329.63, 392.00,
      440.00, 392.00, 329.63, 293.66,
      220.00, 261.63, 329.63, 392.00
    ],
    correctChord: [261.63, 329.63, 392.00, 523.25],
    wrongPitch: [190, 135]
  };

  function getContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      bgmGainNode = audioCtx.createGain();
      bgmGainNode.gain.setValueAtTime(settings.bgmVolume, audioCtx.currentTime);
      bgmGainNode.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playNextBgmNote() {
    if (!settings.bgmEnabled || !isBgmPlaying) return;
    const ctx = getContext();
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = PROFILE.oscType;
    osc.frequency.setValueAtTime(PROFILE.notes[currentNoteIdx], ctx.currentTime);

    noteGain.gain.setValueAtTime(PROFILE.gain, ctx.currentTime);
    noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + PROFILE.noteDuration);

    osc.connect(noteGain);
    noteGain.connect(bgmGainNode);

    osc.start();
    osc.stop(ctx.currentTime + PROFILE.noteDuration);

    currentNoteIdx = (currentNoteIdx + 1) % PROFILE.notes.length;
    bgmTimer = setTimeout(playNextBgmNote, PROFILE.tempoMs);
  }

  function startBgm() {
    if (!settings.bgmEnabled || isBgmPlaying) return;
    isBgmPlaying = true;
    currentNoteIdx = 0;
    playNextBgmNote();
  }

  function stopBgm() {
    isBgmPlaying = false;
    if (bgmTimer) clearTimeout(bgmTimer);
  }

  function restartBgm() {
    stopBgm();
    if (settings.bgmEnabled) setTimeout(startBgm, 100);
  }

  function toggleBgm() {
    settings.bgmEnabled = !settings.bgmEnabled;
    localStorage.setItem('MATH_BGM_ENABLED', settings.bgmEnabled);
    if (settings.bgmEnabled) startBgm();
    else stopBgm();
    return settings.bgmEnabled;
  }

  function setBgmVolume(val) {
    settings.bgmVolume = parseFloat(val);
    localStorage.setItem('MATH_BGM_VOL', settings.bgmVolume);
    if (bgmGainNode && audioCtx) {
      bgmGainNode.gain.setValueAtTime(settings.bgmVolume, audioCtx.currentTime);
    }
  }

  function toggleSfx() {
    settings.sfxEnabled = !settings.sfxEnabled;
    localStorage.setItem('MATH_SFX_ENABLED', settings.sfxEnabled);
    return settings.sfxEnabled;
  }

  function playClick() {
    if (!settings.sfxEnabled) return;
    const ctx = getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = PROFILE.oscType;
    osc.frequency.setValueAtTime(480, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  }

  function playCorrect() {
    if (!settings.sfxEnabled) return;
    const ctx = getContext();
    PROFILE.correctChord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = ctx.currentTime + idx * 0.07;

      osc.type = PROFILE.oscType;
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.11, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.28);
    });
  }

  function playWrong() {
    if (!settings.sfxEnabled) return;
    const ctx = getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(PROFILE.wrongPitch[0], ctx.currentTime);
    osc.frequency.setValueAtTime(PROFILE.wrongPitch[1], ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.11, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  }

  function initAutoplayUnlock() {
    const unlock = () => {
      getContext();
      if (settings.bgmEnabled && !isBgmPlaying) startBgm();
      document.removeEventListener('click', unlock);
      document.removeEventListener('keydown', unlock);
    };
    document.addEventListener('click', unlock);
    document.addEventListener('keydown', unlock);
  }

  initAutoplayUnlock();

  return {
    toggleBgm,
    toggleSfx,
    setBgmVolume,
    startBgm,
    stopBgm,
    restartBgm,
    getSettings: () => settings,
    playClick,
    playCorrect,
    playWrong
  };
})();

window.AudioEngine = AudioEngine;
window.playClickSound = AudioEngine.playClick;
window.playCorrectSound = AudioEngine.playCorrect;
window.playWrongSound = AudioEngine.playWrong;
