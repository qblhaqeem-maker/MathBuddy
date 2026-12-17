/* ==========================================================================
   MATHBUDDY POLISH ENGINE: TEXT-TO-SPEECH & CELEBRATION CONFETTI
   ========================================================================== */
const UXEffects = (function () {
  let isSpeaking = false;

  // --- 1. BILINGUAL TEXT-TO-SPEECH (TTS) ---
  function speakText(rawText, lang = null) {
    if (!('speechSynthesis' in window)) {
      alert("Pelayar anda tidak menyokong fungsi Text-to-Speech.");
      return;
    }

    // Stop existing narration if currently active
    window.speechSynthesis.cancel();
    if (isSpeaking) {
      isSpeaking = false;
      updateSpeakerIcon(false);
      return;
    }

    // Strip HTML tags for clean speech synthesis
    const cleanText = rawText.replace(/<[^>]*>?/gm, '').trim();
    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    const activeLang = lang || localStorage.getItem('app_lang') || 'ms';

    utterance.lang = activeLang === 'en' ? 'en-US' : 'ms-MY';
    utterance.rate = 0.95; // Slightly paced for primary school comprehension
    utterance.pitch = 1.1; // Cheerful companion voice

    // Voice selection fallback
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const match = voices.find(v => v.lang.startsWith(activeLang === 'en' ? 'en' : 'id') || v.lang.startsWith('ms'));
      if (match) utterance.voice = match;
    }

    utterance.onstart = () => {
      isSpeaking = true;
      updateSpeakerIcon(true);
    };

    utterance.onend = utterance.onerror = () => {
      isSpeaking = false;
      updateSpeakerIcon(false);
    };

    window.speechSynthesis.speak(utterance);
  }

  function updateSpeakerIcon(speaking) {
    const btn = document.getElementById('btn-tts-speaker');
    if (!btn) return;
    btn.innerHTML = speaking ? '⏹️' : '🔊';
    btn.title = speaking ? 'Hentikan Suara' : 'Dengar Arahan';
    btn.classList.toggle('animate-pulse', speaking);
  }

  // --- 2. EMBEDDED PROCEDURAL CANVAS CONFETTI (No External Script Required) ---
  function launchConfetti(durationMs = 2500) {
    const canvas = document.createElement('canvas');
    canvas.id = 'victory-confetti-canvas';
    canvas.style.cssText = `
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 999999;
    `;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#f59e0b', '#ec4899', '#6366f1', '#10b981', '#3b82f6', '#ef4444'];
    const particles = [];

    for (let i = 0; i < 90; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height * 0.45,
        r: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.7) * 18,
        gravity: 0.35,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 8
      });
    }

    let animationId;
    const start = performance.now();

    function render(now) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.rotSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.4);
        ctx.restore();
      });

      if (now - start < durationMs) {
        animationId = requestAnimationFrame(render);
      } else {
        cancelAnimationFrame(animationId);
        canvas.remove();
      }
    }

    animationId = requestAnimationFrame(render);
  }

  return {
    speakText,
    launchConfetti
  };
})();

window.UXEffects = UXEffects;