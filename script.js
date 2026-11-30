/* ==========================================================================
   ARVI SISTER APPRECIATION EXPERIENCE — INTERACTIVE SCRIPT
   Created with love by MOHIT SHARMA
   ========================================================================== */

// ==================== EASY CUSTOMIZATION CONFIG ====================
const EXPERIENCE_CONFIG = {
  sisterName: "ARVI",
  creatorName: "MOHIT SHARMA",
  burstEmojis: ["💜", "✨", "💙", "🌟", "💫", "🎁"],
  particleCountMobile: 38,
  particleCountDesktop: 75
};

document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const welcomeScreen = document.getElementById("welcomeScreen");
  const openSurpriseBtn = document.getElementById("openSurpriseBtn");
  const welcomeGiftStage = document.getElementById("welcomeGiftStage");
  const welcomeGiftBox = document.getElementById("welcomeGiftBox");
  const mainExperience = document.getElementById("mainExperience");

  const interactiveHeart = document.getElementById("interactiveHeart");
  const capsuleBtn = document.getElementById("capsuleBtn");
  const capsuleLabel = document.getElementById("capsuleLabel");
  const secretMessageCard = document.getElementById("secretMessageCard");
  const celebrateAgainBtn = document.getElementById("celebrateAgainBtn");

  const resetBtn = document.getElementById("resetBtn");
  const footerReplayBtn = document.getElementById("footerReplayBtn");
  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const audioIcon = document.getElementById("audioIcon");
  const audioLabel = document.getElementById("audioLabel");
  const burstLayer = document.getElementById("burstLayer");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ==================== 1. ORIGINAL WEB AUDIO AMBIENCE ====================
  // Safe, zero-dependency gentle harmonic pad synthesized via Web Audio API.
  // Never autoplays; starts only on user click.
  let audioCtx = null;
  let isAudioPlaying = false;
  let masterGain = null;
  let chimeTimer = null;

  function startAmbientAudio() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtx) {
        audioCtx = new AudioContextClass();
        masterGain = audioCtx.createGain();
        masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
        masterGain.connect(audioCtx.destination);

        // Warm soft harmonic drone (C4 + G4 + B4)
        const baseFreqs = [261.63, 392.0, 493.88];
        baseFreqs.forEach((freq) => {
          const osc = audioCtx.createOscillator();
          const oscGain = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
          oscGain.gain.setValueAtTime(0.035, audioCtx.currentTime);
          osc.connect(oscGain);
          oscGain.connect(masterGain);
          osc.start();
        });
      }

      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setTargetAtTime(0.22, audioCtx.currentTime, 0.5);
      isAudioPlaying = true;
      updateAudioUI();

      // Gentle periodic sparkle chime
      if (!chimeTimer) {
        const notes = [523.25, 659.25, 783.99, 987.77];
        chimeTimer = setInterval(() => {
          if (!isAudioPlaying || !audioCtx) return;
          playSoftChime(notes[Math.floor(Math.random() * notes.length)]);
        }, 3200);
      }
    } catch (err) {
      // Gracefully ignore if browser blocks audio
      isAudioPlaying = false;
      updateAudioUI();
    }
  }

  function stopAmbientAudio() {
    if (audioCtx && masterGain) {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.25);
    }
    isAudioPlaying = false;
    updateAudioUI();
  }

  function playSoftChime(frequency = 659.25) {
    if (!audioCtx || !isAudioPlaying) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(frequency, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.7);
    } catch (e) {
      // Safe fallback
    }
  }

  function updateAudioUI() {
    if (!audioToggleBtn) return;
    audioToggleBtn.setAttribute("aria-pressed", String(isAudioPlaying));
    audioIcon.textContent = isAudioPlaying ? "🔊" : "🔇";
    audioLabel.textContent = isAudioPlaying ? "Sound On" : "Sound Off";
  }

  audioToggleBtn.addEventListener("click", () => {
    if (isAudioPlaying) {
      stopAmbientAudio();
    } else {
      startAmbientAudio();
      playSoftChime(783.99);
    }
  });

  // ==================== 2. SPARKLE & HEART BURST EFFECT ====================
  function createBurst(x, y, count = 16) {
    if (prefersReducedMotion || !burstLayer) return;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement("span");
      particle.className = "burst-particle";
      particle.textContent =
        EXPERIENCE_CONFIG.burstEmojis[
          Math.floor(Math.random() * EXPERIENCE_CONFIG.burstEmojis.length)
        ];

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const distance = 65 + Math.random() * 110;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 20;

      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.setProperty("--dx", `${dx.toFixed(1)}px`);
      particle.style.setProperty("--dy", `${dy.toFixed(1)}px`);

      burstLayer.appendChild(particle);
      particle.addEventListener("animationend", () => particle.remove());
    }
  }

  function burstFromElement(el, count = 18) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    createBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, count);
  }

  // ==================== 3. WELCOME SCREEN & GIFT OPENING ====================
  function openMainSurprise() {
    if (welcomeGiftBox) {
      welcomeGiftBox.classList.add("opened");
    }
    burstFromElement(openSurpriseBtn, 24);
    if (isAudioPlaying) playSoftChime(987.77);

    setTimeout(() => {
      welcomeScreen.classList.add("exit");
      mainExperience.classList.remove("hidden");
      mainExperience.setAttribute("aria-hidden", "false");
      window.scrollTo({ top: 0, behavior: "instant" });
      triggerScrollRevealCheck();
    }, prefersReducedMotion ? 50 : 520);
  }

  function resetExperience() {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (welcomeGiftBox) {
      welcomeGiftBox.classList.remove("opened");
    }
    // Reset hidden capsule state
    if (capsuleBtn && secretMessageCard) {
      capsuleBtn.classList.remove("opened");
      capsuleBtn.setAttribute("aria-expanded", "false");
      capsuleLabel.textContent = "TAP TO OPEN CAPSULE";
      secretMessageCard.hidden = true;
    }

    mainExperience.classList.add("hidden");
    mainExperience.setAttribute("aria-hidden", "true");
    welcomeScreen.classList.remove("exit");
  }

  openSurpriseBtn.addEventListener("click", openMainSurprise);

  welcomeGiftStage.addEventListener("click", () => {
    welcomeGiftBox.classList.toggle("opened");
    burstFromElement(welcomeGiftStage, 14);
  });

  welcomeGiftStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openMainSurprise();
    }
  });

  resetBtn.addEventListener("click", resetExperience);
  footerReplayBtn.addEventListener("click", resetExperience);

  // ==================== 4. INTERACTIVE HEART & GIFT CAPSULE ====================
  interactiveHeart.addEventListener("click", () => {
    burstFromElement(interactiveHeart, 20);
    if (isAudioPlaying) playSoftChime(880);
  });

  interactiveHeart.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      burstFromElement(interactiveHeart, 20);
    }
  });

  capsuleBtn.addEventListener("click", () => {
    const isOpening = secretMessageCard.hidden;
    secretMessageCard.hidden = !isOpening;
    capsuleBtn.classList.toggle("opened", isOpening);
    capsuleBtn.setAttribute("aria-expanded", String(isOpening));
    capsuleLabel.textContent = isOpening ? "CAPSULE UNLOCKED 💜" : "TAP TO OPEN CAPSULE";

    if (isOpening) {
      burstFromElement(capsuleBtn, 22);
      if (isAudioPlaying) playSoftChime(1046.5);
    }
  });

  celebrateAgainBtn.addEventListener("click", () => {
    burstFromElement(celebrateAgainBtn, 22);
    if (isAudioPlaying) playSoftChime(783.99);
  });

  // ==================== 5. SCROLL REVEAL ANIMATIONS ====================
  const revealElements = document.querySelectorAll(".reveal-on-scroll");

  function triggerScrollRevealCheck() {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  triggerScrollRevealCheck();

  // ==================== 6. LIGHTWEIGHT STARFIELD CANVAS ====================
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let stars = [];
  let animationFrameId = null;

  function initCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isMobile = window.innerWidth < 768;
    const count = isMobile
      ? EXPERIENCE_CONFIG.particleCountMobile
      : EXPERIENCE_CONFIG.particleCountDesktop;

    const colors = ["#38bdf8", "#a855f7", "#e0f2fe", "#c084fc"];
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.8 + 0.6,
      speedY: -(Math.random() * 0.28 + 0.08),
      alpha: Math.random() * 0.7 + 0.25,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
  }

  function renderStars() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (const star of stars) {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = star.color;
      ctx.globalAlpha = star.alpha;
      ctx.fill();

      if (!prefersReducedMotion) {
        star.y += star.speedY;
        if (star.y < -5) {
          star.y = window.innerHeight + 5;
          star.x = Math.random() * window.innerWidth;
        }
      }
    }
    ctx.globalAlpha = 1;

    if (!prefersReducedMotion) {
      animationFrameId = requestAnimationFrame(renderStars);
    }
  }

  if (canvas && ctx) {
    initCanvas();
    renderStars();

    let resizeTimeout;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        initCanvas();
        renderStars();
      }, 200);
    });
  }
});
