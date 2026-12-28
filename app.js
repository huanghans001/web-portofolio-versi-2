import { initFoolUniverse, initMiniStudioViewport, ORBIT_SKILLS } from './fool-orrery.js';

const skillById = new Map(ORBIT_SKILLS.map((s) => [s.id, s]));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ============================================================================
// Custom Fool Logo Cursor (desktop fine pointer only, zero lag, R-39 affordance)
// ============================================================================
function initFoolCursor() {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!finePointer || prefersReducedMotion) return;

  const cursor = document.createElement('div');
  cursor.className = 'fool-cursor';
  cursor.id = 'fool-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML =
    '<span class="fool-cursor-ring"></span>' +
    '<span class="fool-cursor-ripple"></span>' +
    '<img class="fool-cursor-img" src="assets/fool-logo.png" alt="" width="32" height="32">';
  document.body.appendChild(cursor);

  const ripple = cursor.querySelector('.fool-cursor-ripple');
  const interactiveSelector =
    'a[href], button:not(:disabled), summary, select:not(:disabled), label[for], [role="button"]:not([aria-disabled="true"]), .orrery-stage-window, .studio-canvas';

  let enabled = false;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      if (!enabled) {
        enabled = true;
        document.documentElement.classList.add('has-fool-cursor');
      }
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      cursor.classList.add('is-visible');

      const target = e.target instanceof Element ? e.target.closest(interactiveSelector) : null;
      cursor.classList.toggle('is-interactive', Boolean(target));
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      cursor.classList.add('is-clicking');
      if (ripple) {
        ripple.classList.remove('is-burst');
        void ripple.offsetWidth;
        ripple.classList.add('is-burst');
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerup',
    () => {
      cursor.classList.remove('is-clicking');
    },
    { passive: true }
  );

  document.addEventListener('pointerleave', () => {
    cursor.classList.remove('is-visible', 'is-clicking');
  });

  window.addEventListener('blur', () => {
    cursor.classList.remove('is-visible', 'is-clicking');
  });
}

initFoolCursor();

// ============================================================================
// Initial Loading Curtain (progressive text illumination + 0-100% counter)
// ============================================================================
function initPageLoader() {
  const loader = document.getElementById('page-loader');
  const statementEl = document.getElementById('loader-statement');
  const percentEl = document.getElementById('loader-percent');
  const statusEl = document.getElementById('loader-status');
  const skipBtn = document.getElementById('loader-skip');

  if (!loader || !statementEl || !percentEl) return;

  if (prefersReducedMotion) {
    loader.hidden = true;
    return;
  }

  document.body.classList.add('is-loading');

  // Wrap each character inside word spans so lines wrap cleanly without mid-word breaks.
  const rawText = statementEl.textContent.trim().replace(/\s+/g, ' ');
  statementEl.textContent = '';
  const charSpans = [];
  const words = rawText.split(' ');
  words.forEach((word, wIdx) => {
    const wordWrap = document.createElement('span');
    wordWrap.style.display = 'inline-block';
    for (const ch of word) {
      const span = document.createElement('span');
      span.className = 'loader-char';
      span.textContent = ch;
      wordWrap.appendChild(span);
      charSpans.push(span);
    }
    statementEl.appendChild(wordWrap);
    if (wIdx < words.length - 1) {
      statementEl.appendChild(document.createTextNode(' '));
    }
  });

  let finished = false;
  let rafId = 0;

  function dismissLoader() {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(rafId);
    percentEl.textContent = '100%';
    charSpans.forEach((span) => span.classList.add('is-lit'));
    if (statusEl) statusEl.textContent = 'Entering Sefirah Castle...';
    loader.classList.add('is-leaving');
    document.body.classList.remove('is-loading');
    window.setTimeout(() => {
      loader.hidden = true;
    }, 1180);
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', dismissLoader);
  }

  const duration = 3100;
  const startTime = performance.now();

  function step(now) {
    if (finished) return;
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / duration);
    // Smooth sine-blended curve for an unhurried, silky climb to 100%.
    const smoothInOut = 0.5 - 0.5 * Math.cos(t * Math.PI);
    const eased = smoothInOut * 0.65 + (1 - Math.pow(1 - t, 2.2)) * 0.35;
    const pct = Math.min(100, Math.round(eased * 100));

    percentEl.textContent = `${pct}%`;

    const litCount = Math.floor((eased) * charSpans.length);
    for (let i = 0; i < charSpans.length; i += 1) {
      charSpans[i].classList.toggle('is-lit', i < litCount);
    }

    if (t < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      window.setTimeout(dismissLoader, 420);
    }
  }

  rafId = requestAnimationFrame(step);
}

initPageLoader();

// ============================================================================
// 3D Fool Tarot Card Navigation Menu (focus trap, Escape close, FLIP arc)
// ============================================================================
const tarotMenuBtn = document.getElementById('tarot-menu-btn');
const tarotOverlay = document.getElementById('tarot-menu-overlay');
const tarotCloseBtn = document.getElementById('tarot-close-btn');
const tarotBackdrop = document.getElementById('tarot-backdrop');
const foolTarotCard = document.getElementById('fool-tarot-card');

let menuOpen = false;
let closeTimer = 0;
let cardAnim = null;
let lastOrigin = { dx: 360, dy: -320, scale: 0.08 };

function getFocusableInTarot() {
  if (!tarotOverlay) return [];
  return Array.from(tarotOverlay.querySelectorAll('a[href], button:not(:disabled)'));
}

function measureCardOrigin() {
  if (!tarotMenuBtn || !foolTarotCard) return lastOrigin;
  const fromRect = tarotMenuBtn.getBoundingClientRect();
  const toRect = foolTarotCard.getBoundingClientRect();
  const dx = (fromRect.left + fromRect.width * 0.5) - (toRect.left + toRect.width * 0.5);
  const dy = (fromRect.top + fromRect.height * 0.5) - (toRect.top + toRect.height * 0.5);
  const scale = Math.max(0.06, Math.min(0.18, (fromRect.height * 0.8) / Math.max(1, toRect.height)));
  lastOrigin = { dx, dy, scale };
  return lastOrigin;
}

function setTarotMenuOpen(open) {
  if (!tarotMenuBtn || !tarotOverlay) return;
  window.clearTimeout(closeTimer);
  if (cardAnim) {
    cardAnim.cancel();
    cardAnim = null;
  }

  menuOpen = Boolean(open);
  tarotMenuBtn.setAttribute('aria-expanded', String(menuOpen));

  if (menuOpen) {
    tarotOverlay.classList.remove('is-closing', 'is-open');
    tarotOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    if (foolTarotCard) {
      foolTarotCard.classList.remove('is-flipped');
      foolTarotCard.setAttribute('aria-pressed', 'false');
    }

    if (!prefersReducedMotion && foolTarotCard && typeof foolTarotCard.animate === 'function') {
      const { dx, dy, scale } = measureCardOrigin();
      cardAnim = foolTarotCard.animate(
        [
          {
            opacity: 0.15,
            transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(-720deg) rotateZ(12deg)`,
          },
          {
            opacity: 1,
            offset: 0.14,
            transform: `translate3d(${(dx * 0.78).toFixed(1)}px, ${(dy * 0.65).toFixed(1)}px, 0) scale(${(scale * 2.4).toFixed(3)}) rotateY(-540deg) rotateZ(6deg)`,
          },
          {
            opacity: 1,
            offset: 0.65,
            transform: `translate3d(${(dx * 0.12).toFixed(1)}px, ${(dy * 0.08).toFixed(1)}px, 0) scale(0.92) rotateY(-120deg) rotateZ(-2deg)`,
          },
          {
            opacity: 1,
            transform: 'translate3d(0, 0, 0) scale(1) rotateY(0deg) rotateZ(0deg)',
          },
        ],
        {
          duration: 1080,
          easing: 'cubic-bezier(0.18, 0.92, 0.28, 1)',
          fill: 'forwards',
        }
      );
    }

    requestAnimationFrame(() => {
      tarotOverlay.classList.add('is-open');
      if (tarotCloseBtn) tarotCloseBtn.focus();
    });
  } else {
    tarotOverlay.classList.remove('is-open');
    tarotOverlay.classList.add('is-closing');
    document.body.style.overflow = '';

    if (!prefersReducedMotion && foolTarotCard && typeof foolTarotCard.animate === 'function') {
      const { dx, dy, scale } = lastOrigin;
      cardAnim = foolTarotCard.animate(
        [
          {
            opacity: 1,
            transform: 'translate3d(0, 0, 0) scale(1) rotateY(0deg) rotateZ(0deg)',
          },
          {
            opacity: 0.9,
            offset: 0.75,
            transform: `translate3d(${(dx * 0.85).toFixed(1)}px, ${(dy * 0.85).toFixed(1)}px, 0) scale(${(scale * 1.8).toFixed(3)}) rotateY(320deg) rotateZ(8deg)`,
          },
          {
            opacity: 0,
            transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(420deg) rotateZ(12deg)`,
          },
        ],
        {
          duration: 540,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          fill: 'forwards',
        }
      );
    }

    const hideDelay = prefersReducedMotion ? 0 : 550;
    closeTimer = window.setTimeout(() => {
      if (!menuOpen) {
        tarotOverlay.classList.remove('is-closing');
        tarotOverlay.hidden = true;
        if (cardAnim) {
          cardAnim.cancel();
          cardAnim = null;
        }
      }
    }, hideDelay);
    tarotMenuBtn.focus();
  }
}

if (tarotMenuBtn && tarotOverlay) {
  tarotMenuBtn.addEventListener('click', () => setTarotMenuOpen(!menuOpen));
  if (tarotCloseBtn) tarotCloseBtn.addEventListener('click', () => setTarotMenuOpen(false));
  if (tarotBackdrop) tarotBackdrop.addEventListener('click', () => setTarotMenuOpen(false));

  if (foolTarotCard) {
    foolTarotCard.addEventListener('click', () => {
      const flipped = foolTarotCard.classList.toggle('is-flipped');
      foolTarotCard.setAttribute('aria-pressed', String(flipped));
    });
  }

  tarotOverlay.querySelectorAll('.tarot-option').forEach((link) => {
    link.addEventListener('click', () => setTarotMenuOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (!menuOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setTarotMenuOpen(false);
      return;
    }
    if (e.key === 'Tab') {
      const items = getFocusableInTarot();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

// ============================================================================
// Full-viewport Three.js Sefirah Castle 3D Fool Universe
// ============================================================================
const universeCanvas = document.getElementById('fool-universe');
const sefirahBgImg = document.getElementById('sefirah-bg-img');
const sefirahBgScrim = document.getElementById('sefirah-bg-scrim');
const introSlot = document.getElementById('intro-emblem-slot');

// Subtle scroll dimming & gentle centered vertical depth on the Sefirah Castle backdrop
if (sefirahBgImg && sefirahBgScrim) {
  let bgRaf = 0;
  const updateSefirahBackdrop = () => {
    bgRaf = 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const norm = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const introFade = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight * 0.95)));

    // Keep Sefirah Castle clearly visible on opening cover, dimming gently behind lower text sections for WCAG AA
    sefirahBgScrim.style.setProperty('--sefirah-scroll-dim', (introFade * 0.68).toFixed(3));

    if (!prefersReducedMotion) {
      // Pure vertical drift only (no X shift, no over-zoom) so pillars, portal, and table stay dead-center and sharp
      const scrollLift = -norm * 18;
      sefirahBgImg.style.transform = `translate3d(0, ${scrollLift.toFixed(1)}px, 0) scale(1.015)`;
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!bgRaf) bgRaf = requestAnimationFrame(updateSefirahBackdrop);
    },
    { passive: true }
  );
  updateSefirahBackdrop();
}
const interactionLayer = document.getElementById('orrery-interaction-layer');
const fallback = document.getElementById('orrery-fallback');
const orbitToggle = document.getElementById('orbit-toggle');
const orbitReset = document.getElementById('orbit-reset');
const readoutTag = document.getElementById('readout-tag');
const readoutDetail = document.getElementById('readout-detail');
const orbitChips = Array.from(document.querySelectorAll('.orbit-chip'));

let selectedSkillId = null;

function updateOrbitReadout(id) {
  selectedSkillId = id;
  orbitChips.forEach((chip) => {
    chip.setAttribute('aria-pressed', String(chip.dataset.skill === id));
  });

  if (!id || !skillById.has(id)) {
    readoutTag.textContent = 'Sefirah Center / Fool Emblem';
    readoutDetail.textContent = 'Drag the emblem to rotate in 3D, or pick a planet below.';
    return;
  }

  const skill = skillById.get(id);
  readoutTag.textContent = `${skill.name} (${skill.tier})`;
  readoutDetail.textContent = skill.detail;
}

const universe = universeCanvas
  ? initFoolUniverse({
      canvas: universeCanvas,
      introSlot,
      interactionLayer,
      reducedMotion: prefersReducedMotion,
      onSelectSkill: updateOrbitReadout,
    })
  : null;

if (!universe && fallback) {
  fallback.hidden = false;
}

// Mini interactive 3D studio viewport in the 3D Design Commissions showcase.
const studioCanvas = document.getElementById('mini-studio-canvas');
const studioViewport = studioCanvas
  ? initMiniStudioViewport({ canvas: studioCanvas, reducedMotion: prefersReducedMotion })
  : null;

const vpButtons = Array.from(document.querySelectorAll('.vp-btn'));
vpButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.vpMode;
    if (studioViewport) studioViewport.setMode(mode);
    vpButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  });
});

const vpModelButtons = Array.from(document.querySelectorAll('.vp-model-btn'));
vpModelButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const model = btn.dataset.vpModel;
    if (studioViewport && studioViewport.setModel) studioViewport.setModel(model);
    vpModelButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  });
});

function syncPauseButton() {
  if (!orbitToggle || !universe) return;
  const paused = universe.isPaused();
  orbitToggle.setAttribute('aria-pressed', String(paused));
  orbitToggle.textContent = paused ? 'Resume motion' : 'Pause motion';
}

if (orbitToggle && universe) {
  syncPauseButton();
  orbitToggle.addEventListener('click', () => {
    const nextPaused = !universe.isPaused();
    universe.setPaused(nextPaused);
    if (studioViewport) studioViewport.setPaused(nextPaused);
    syncPauseButton();
  });
}

if (orbitReset && universe) {
  orbitReset.addEventListener('click', () => {
    universe.resetView();
    universe.selectSkill(null);
    updateOrbitReadout(null);
  });
}

orbitChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const id = chip.dataset.skill;
    const next = selectedSkillId === id ? null : id;
    updateOrbitReadout(next);
    if (universe) universe.selectSkill(next);
  });
});

// Sync Skills marquee hover directly with the 3D orbiting planets.
document.querySelectorAll('[data-orbit-link]').forEach((el) => {
  const id = el.dataset.orbitLink;
  el.addEventListener('pointerenter', () => {
    if (universe) universe.highlightSkill(id);
  });
  el.addEventListener('pointerleave', () => {
    if (universe) universe.highlightSkill(null);
  });
});

// ============================================================================
// Kinetic Skills Marquee: scroll-reactive tilt/skew + slow-motion on hover (R-39)
// ============================================================================
const skillsMarquee = document.getElementById('skills-marquee');
const skillsMarqueeToggle = document.getElementById('skills-marquee-toggle');

if (skillsMarquee && skillsMarqueeToggle) {
  let marqueePaused = Boolean(prefersReducedMotion);
  let hoveringMarquee = false;
  let speedFactor = marqueePaused ? 0 : 1;
  let lastScrollY = window.scrollY;
  let smoothScrollVel = 0;

  const rowEls = Array.from(skillsMarquee.querySelectorAll('.skills-row'));
  const rows = rowEls.map((el, idx) => {
    const track = el.querySelector('.skills-track');
    const dir = idx === 1 ? 1 : -1; // row 1 left, row 2 right, row 3 left
    const baseSpeed = idx === 0 ? 52 : idx === 1 ? 46 : 38; // px/sec
    return {
      el,
      track,
      dir,
      baseSpeed,
      offset: 0,
      trackWidth: track ? track.getBoundingClientRect().width : 800,
    };
  });

  const measureTracks = () => {
    rows.forEach((r, idx) => {
      if (r.track) {
        const w = r.track.getBoundingClientRect().width;
        if (w > 0) {
          r.trackWidth = w;
          if (r.offset === 0 && idx === 1) {
            r.offset = -w * 0.5;
          }
        }
      }
    });
  };

  window.addEventListener('resize', measureTracks);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measureTracks);
  }
  measureTracks();

  const syncSkillsMarquee = () => {
    skillsMarquee.classList.toggle('is-paused', marqueePaused);
    skillsMarqueeToggle.setAttribute('aria-pressed', String(marqueePaused));
    skillsMarqueeToggle.textContent = marqueePaused ? 'Resume motion' : 'Pause motion';
  };
  syncSkillsMarquee();

  skillsMarqueeToggle.addEventListener('click', () => {
    marqueePaused = !marqueePaused;
    syncSkillsMarquee();
  });

  skillsMarquee.addEventListener('pointerenter', () => {
    hoveringMarquee = true;
  });

  skillsMarquee.addEventListener('pointerleave', () => {
    hoveringMarquee = false;
  });

  let lastFrame = performance.now();
  function animateSkillsMarquee(now) {
    const dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;

    // Measure instant scroll velocity and smooth it for silky skew/tilt
    const curY = window.scrollY;
    const rawVel = (curY - lastScrollY) / Math.max(dt, 0.016);
    lastScrollY = curY;
    const clampedVel = Math.max(-2800, Math.min(2800, rawVel));
    const velEase = 1 - Math.exp(-dt * 5.2);
    smoothScrollVel += (clampedVel - smoothScrollVel) * velEase;

    // On hover, smoothly slow down to gentle glide (0.22x) instead of stopping dead
    const targetSpeedFactor = marqueePaused ? 0 : hoveringMarquee ? 0.22 : 1.0;
    speedFactor += (targetSpeedFactor - speedFactor) * (1 - Math.exp(-dt * 6.5));

    // Strong kinetic italic skew driven by scroll speed:
    // Scroll down (positive vel) -> leans left (+skewX); scroll up (negative vel) -> leans right (-skewX).
    const skewDeg = marqueePaused ? 0 : Math.max(-24, Math.min(24, smoothScrollVel * 0.015));
    const scrollBoost = marqueePaused ? 0 : Math.abs(smoothScrollVel) * 0.14;

    for (const r of rows) {
      const span = Math.max(1, r.trackWidth);
      const velocity = (r.baseSpeed + scrollBoost) * speedFactor * r.dir;
      r.offset += velocity * dt;

      // Seamless loop wrapping within [-span, 0]
      if (r.offset <= -span) r.offset += span;
      if (r.offset > 0) r.offset -= span;

      r.el.style.transform = `translate3d(${r.offset.toFixed(2)}px, 0, 0) skewX(${skewDeg.toFixed(2)}deg)`;
    }

    requestAnimationFrame(animateSkillsMarquee);
  }

  requestAnimationFrame(animateSkillsMarquee);
}

// ============================================================================
// Moving 3D Reviews Marquee (RAF-driven, smooth hover slow-down, Pause/Resume)
// ============================================================================
const reviewsMarquee = document.getElementById('reviews-marquee');
const reviewsMarqueeToggle = document.getElementById('marquee-toggle');

if (reviewsMarquee && reviewsMarqueeToggle) {
  let reviewsPaused = Boolean(prefersReducedMotion);
  let hoveringReviews = false;
  let reviewSpeedFactor = reviewsPaused ? 0 : 1;

  const reviewRowEls = Array.from(reviewsMarquee.querySelectorAll('.marquee-row'));
  const reviewRows = reviewRowEls.map((el, idx) => {
    const track = el.querySelector('.marquee-track');
    return {
      el,
      track,
      dir: idx === 1 ? 1 : -1,
      baseSpeed: idx === 0 ? 34 : 30,
      offset: 0,
      trackWidth: track ? track.getBoundingClientRect().width : 1200,
    };
  });

  const measureReviewTracks = () => {
    reviewRows.forEach((r, idx) => {
      if (r.track) {
        const w = r.track.getBoundingClientRect().width;
        if (w > 0) {
          r.trackWidth = w;
          if (r.offset === 0 && idx === 1) {
            r.offset = -w * 0.5;
          }
        }
      }
    });
  };

  window.addEventListener('resize', measureReviewTracks);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measureReviewTracks);
  }
  measureReviewTracks();

  const syncReviewsMarquee = () => {
    reviewsMarquee.classList.toggle('is-paused', reviewsPaused);
    reviewsMarqueeToggle.setAttribute('aria-pressed', String(reviewsPaused));
    reviewsMarqueeToggle.textContent = reviewsPaused ? 'Resume reviews' : 'Pause reviews';
  };
  syncReviewsMarquee();

  reviewsMarqueeToggle.addEventListener('click', () => {
    reviewsPaused = !reviewsPaused;
    syncReviewsMarquee();
  });

  reviewsMarquee.addEventListener('pointerenter', () => {
    hoveringReviews = true;
  });
  reviewsMarquee.addEventListener('pointerleave', () => {
    hoveringReviews = false;
  });

  let lastReviewFrame = performance.now();
  function animateReviewsMarquee(now) {
    const dt = Math.min((now - lastReviewFrame) / 1000, 0.05);
    lastReviewFrame = now;

    const targetFactor = reviewsPaused ? 0 : hoveringReviews ? 0.12 : 1.0;
    reviewSpeedFactor += (targetFactor - reviewSpeedFactor) * (1 - Math.exp(-dt * 6));

    for (const r of reviewRows) {
      const span = Math.max(1, r.trackWidth);
      r.offset += r.baseSpeed * reviewSpeedFactor * r.dir * dt;
      if (r.offset <= -span) r.offset += span;
      if (r.offset > 0) r.offset -= span;
      r.el.style.transform = `translate3d(${r.offset.toFixed(2)}px, 0, 0)`;
    }

    requestAnimationFrame(animateReviewsMarquee);
  }

  requestAnimationFrame(animateReviewsMarquee);
}

// ============================================================================
// Bi-Directional Staggered Scroll Reveals + Portrait Parallax
// ============================================================================
document.querySelectorAll('[data-stagger]').forEach((group) => {
  const items = group.querySelectorAll(':scope > .reveal');
  items.forEach((item, index) => {
    item.style.setProperty('--reveal-delay', `${Math.min(index * 90, 380)}ms`);
  });
});

const reveals = Array.from(document.querySelectorAll('.reveal'));
if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('is-visible'));
} else {
  // Bi-directional observer: elements appear smoothly when entering view and hide on exit to replay.
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
  );
  reveals.forEach((el) => revealObserver.observe(el));
}

// Gentle vertical parallax on the About portrait
const portraitWrap = document.querySelector('.portrait-wrap');
if (!prefersReducedMotion && portraitWrap) {
  let ticking = false;
  const updateParallax = () => {
    ticking = false;
    const vh = window.innerHeight;
    const rect = portraitWrap.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > vh) return;
    const offset = (rect.top + rect.height * 0.5 - vh * 0.5) * 0.055;
    const clamped = Math.max(-18, Math.min(18, offset));
    portraitWrap.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    },
    { passive: true }
  );
}

// ============================================================================
// Project Category Filter with Live Status & Empty-State Reset (R-26, R-27)
// ============================================================================
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const workItems = Array.from(document.querySelectorAll('#work-list [data-category]'));
const filterStatus = document.getElementById('filter-status');
const workEmpty = document.getElementById('work-empty');
const resetFilterBtn = document.getElementById('reset-filter-btn');

function applyFilter(category) {
  let visible = 0;
  workItems.forEach((item) => {
    const matches = category === 'all' || item.dataset.category === category;
    item.hidden = !matches;
    if (matches) visible += 1;
  });

  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === category;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (workEmpty) workEmpty.hidden = visible > 0;
  if (filterStatus) {
    filterStatus.textContent = `Showing ${visible} ${visible === 1 ? 'item' : 'items'}`;
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
});

if (resetFilterBtn) {
  resetFilterBtn.addEventListener('click', () => applyFilter('all'));
}

// ============================================================================
// Copy-to-Clipboard Buttons with Fallback and Live Status Feedback
// ============================================================================
const copyButtons = Array.from(document.querySelectorAll('.copy-btn'));
const copyFeedback = document.getElementById('copy-feedback');

async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return;
    } catch {
      // Fall through to selection-based copy when clipboard permissions are denied.
    }
  }
  const helper = document.createElement('textarea');
  helper.value = value;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.opacity = '0';
  document.body.appendChild(helper);
  helper.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(helper);
  if (!ok) throw new Error('Clipboard copy failed');
}

copyButtons.forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    const label = btn.dataset.label || 'Value';
    try {
      await copyText(text);
      btn.textContent = 'Copied';
      if (copyFeedback) copyFeedback.textContent = `${label} copied: ${text}`;
      window.setTimeout(() => {
        btn.textContent = 'Copy';
      }, 2000);
    } catch {
      if (copyFeedback) {
        copyFeedback.textContent = `Could not copy automatically. ${label}: ${text}`;
      }
    }
  });
});
