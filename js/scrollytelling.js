/**
 * AN NOOR PROPERTIES - DREAM CITY (স্বপ্নের আবাসন)
 * Awwwards-Tier Creative Scrollytelling Engine
 * 3D Architectural Deconstruction (Reference: POUR / PLAY)
 * Smooth 60fps • Self-Contained Fallbacks • Lenis & GSAP Ready
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // Global State
  const state = {
    mouseX: window.innerWidth / 2,
    mouseY: window.innerHeight / 2,
    ringX: window.innerWidth / 2,
    ringY: window.innerHeight / 2,
    scrollProgress: 0,
    activeStage: 1,
    isNavigating: false,
    navTimeout: null,
    isDemoRunning: false,
    demoProgress: 0,
    demoDirection: 1,
    demoInterval: null
  };

  // DOM Elements
  const scrollyContainer = document.getElementById('scrolly-container');
  const canvas = document.getElementById('scrolly-3d-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const cursorDot = document.getElementById('custom-cursor-dot');
  const cursorRing = document.getElementById('custom-cursor-ring');

  // Visual Layers
  const layerBuildingFull = document.getElementById('layer-building-full');
  const layerBuildingExploded = document.getElementById('layer-building-exploded');
  const layerFloorplan3D = document.getElementById('layer-floorplan-3d');
  const layerSavingsCard = document.getElementById('layer-savings-card');

  // Exploded Parts
  const wingLeft = document.getElementById('exploded-wing-left');
  const wingRight = document.getElementById('exploded-wing-right');
  const coreShear = document.getElementById('exploded-core');
  const roofParapet = document.getElementById('exploded-roof');
  const baseIso = document.getElementById('exploded-base');

  // Background Words
  const typoWords = {
    1: document.getElementById('typo-dream'),
    2: document.getElementById('typo-safety'),
    3: document.getElementById('typo-living'),
    4: document.getElementById('typo-savings')
  };

  // Narrative Slides
  const narrativeSlides = {
    1: document.getElementById('narrative-1'),
    2: document.getElementById('narrative-2'),
    3: document.getElementById('narrative-3'),
    4: document.getElementById('narrative-4')
  };

  // Stage Indicators & Demo Button
  const stageIndicators = document.querySelectorAll('.scrolly-stage-indicator');
  const toggleDemoBtn = document.getElementById('toggle-explode-demo');
  const demoBtnText = document.getElementById('demo-btn-text');
  const demoBtnIcon = document.getElementById('demo-btn-icon');

  // ==========================================================================
  // 2. LENIS SMOOTH SCROLLING (DIRECT RAF LOOP)
  // ==========================================================================
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    try {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.2
      });

      function lenisRaf(time) {
        lenis.raf(time);
        requestAnimationFrame(lenisRaf);
      }
      requestAnimationFrame(lenisRaf);

      lenis.on('scroll', () => {
        if (!state.isDemoRunning && !state.isNavigating) {
          handleScrollUpdate();
        }
      });
    } catch (e) {
      console.warn('Lenis notice:', e);
    }
  }

  // Native scroll listener as fallback
  window.addEventListener('scroll', () => {
    if (!state.isDemoRunning && !state.isNavigating) {
      handleScrollUpdate();
    }
  }, { passive: true });

  // Wheel listener clears programmatic navigation lock
  window.addEventListener('wheel', () => {
    if (state.isNavigating) {
      state.isNavigating = false;
      if (state.navTimeout) clearTimeout(state.navTimeout);
    }
    if (state.isDemoRunning) {
      stopAutoDemo();
    }
  }, { passive: true });

  // ==========================================================================
  // 3. SCROLL PROGRESS & STAGE CHOREOGRAPHY (POUR / PLAY MODEL)
  // ==========================================================================
  const mainNav = document.getElementById('main-nav');

  function updateStickyNavState() {
    if (!mainNav) return;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    mainNav.classList.toggle('is-scrolled', scrollY > 24);
  }

  function handleScrollUpdate() {
    updateStickyNavState();
    if (!scrollyContainer) return;

    const containerTop = scrollyContainer.offsetTop;
    const totalDistance = scrollyContainer.offsetHeight - window.innerHeight;

    if (totalDistance <= 0) return;

    const scrollY = window.scrollY || window.pageYOffset || 0;
    // Calculate progress smoothly starting right as user begins scrolling down
    const effectiveScroll = Math.max(0, scrollY - Math.max(0, containerTop - 100));
    const progress = Math.max(0, Math.min(1, effectiveScroll / totalDistance));
    state.scrollProgress = progress;

    updateScrollyStage(progress);
  }

  function updateScrollyStage(progress) {
    let currentStage = 1;
    if (progress < 0.12) {
      currentStage = 1;
    } else if (progress < 0.48) {
      currentStage = 2;
    } else if (progress < 0.78) {
      currentStage = 3;
    } else {
      currentStage = 4;
    }

    state.activeStage = currentStage;
    if (typeof window.__setHeroCarouselStageActive === 'function') {
      window.__setHeroCarouselStageActive(currentStage === 1);
    }

    // A. Update Background Words (Strict display control)
    for (let s = 1; s <= 4; s++) {
      if (typoWords[s]) {
        if (s === currentStage) {
          typoWords[s].style.display = 'block';
          typoWords[s].classList.add('active');
        } else {
          typoWords[s].style.display = 'none';
          typoWords[s].classList.remove('active');
        }
      }

      if (narrativeSlides[s]) {
        if (s === currentStage) {
          narrativeSlides[s].style.display = 'block';
          narrativeSlides[s].classList.add('active');
        } else {
          narrativeSlides[s].style.display = 'none';
          narrativeSlides[s].classList.remove('active');
        }
      }
    }

    // B. Update Right Indicators
    stageIndicators.forEach((btn) => {
      const sNum = parseInt(btn.getAttribute('data-goto-stage'), 10);
      if (sNum === currentStage) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // C. Visual Layers & Exploded Transforms
    if (currentStage === 1) {
      // Stage 1: Full Building Intact
      const p1 = progress / 0.12;
      if (layerBuildingFull) {
        layerBuildingFull.style.display = 'flex';
        layerBuildingFull.style.opacity = '1';
        layerBuildingFull.style.transform = `scale(${1 - p1 * 0.04})`;
      }
      if (layerBuildingExploded) {
        layerBuildingExploded.style.display = 'none';
        layerBuildingExploded.style.opacity = '0';
        layerBuildingExploded.style.pointerEvents = 'none';
      }
      if (layerFloorplan3D) {
        layerFloorplan3D.style.display = 'none';
        layerFloorplan3D.style.opacity = '0';
        layerFloorplan3D.style.pointerEvents = 'none';
      }
      if (layerSavingsCard) {
        layerSavingsCard.style.display = 'none';
        layerSavingsCard.style.opacity = '0';
        layerSavingsCard.style.pointerEvents = 'none';
      }
    } else if (currentStage === 2) {
      // Stage 2: 3D Exploded / Deconstruction (Reference: POUR / PLAY)
      const p2 = (progress - 0.12) / (0.48 - 0.12);
      const factor = Math.max(0.18, Math.min(1, p2 * 1.35));

      if (layerBuildingFull) {
        layerBuildingFull.style.display = 'none';
        layerBuildingFull.style.opacity = '0';
      }
      if (layerBuildingExploded) {
        layerBuildingExploded.style.display = 'flex';
        layerBuildingExploded.style.opacity = '1';
        layerBuildingExploded.style.pointerEvents = 'auto';
      }
      if (layerFloorplan3D) {
        layerFloorplan3D.style.display = 'none';
        layerFloorplan3D.style.opacity = '0';
        layerFloorplan3D.style.pointerEvents = 'none';
      }
      if (layerSavingsCard) {
        layerSavingsCard.style.display = 'none';
        layerSavingsCard.style.opacity = '0';
        layerSavingsCard.style.pointerEvents = 'none';
      }

      // Smooth Scrub on Exploded Components (adapted per viewport width)
      const vw = window.innerWidth;
      const isTiny = vw < 480;
      const isMobile = vw < 640;
      const xDist = isTiny ? 34 : (isMobile ? 55 : 95);
      const yRoof = isTiny ? 24 : (isMobile ? 35 : 55);
      const yBase = isTiny ? 20 : (isMobile ? 28 : 46);

      if (wingLeft) wingLeft.style.transform = `translate3d(${-xDist * factor}px, ${-14 * factor}px, 0) rotateY(${15 * factor}deg)`;
      if (wingRight) wingRight.style.transform = `translate3d(${xDist * factor}px, ${-14 * factor}px, 0) rotateY(${-15 * factor}deg)`;
      if (roofParapet) roofParapet.style.transform = `translate3d(0, ${-yRoof * factor}px, 0)`;
      if (baseIso) baseIso.style.transform = `translate3d(0, ${yBase * factor}px, 0)`;
      if (coreShear) coreShear.style.transform = `scale(${1 + factor * 0.05})`;

    } else if (currentStage === 3) {
      // Stage 3: 3D Isometric Floor Plan Unit
      if (layerBuildingFull) layerBuildingFull.style.display = 'none';
      if (layerBuildingExploded) {
        layerBuildingExploded.style.display = 'none';
        layerBuildingExploded.style.pointerEvents = 'none';
      }
      if (layerSavingsCard) {
        layerSavingsCard.style.display = 'none';
        layerSavingsCard.style.pointerEvents = 'none';
      }

      if (layerFloorplan3D) {
        layerFloorplan3D.style.display = 'flex';
        layerFloorplan3D.style.opacity = '1';
        layerFloorplan3D.style.pointerEvents = 'auto';
        layerFloorplan3D.style.transform = 'scale(1)';
      }
    } else {
      // Stage 4: Conversion & Direct Savings Medal
      if (layerBuildingFull) layerBuildingFull.style.display = 'none';
      if (layerBuildingExploded) {
        layerBuildingExploded.style.display = 'none';
        layerBuildingExploded.style.pointerEvents = 'none';
      }
      if (layerFloorplan3D) {
        layerFloorplan3D.style.display = 'none';
        layerFloorplan3D.style.pointerEvents = 'none';
      }

      if (layerSavingsCard) {
        layerSavingsCard.style.display = 'flex';
        layerSavingsCard.style.opacity = '1';
        layerSavingsCard.style.pointerEvents = 'auto';
        layerSavingsCard.style.transform = 'scale(1)';
      }
    }
  }

  // ==========================================================================
  // 4. INTERACTIVE AUTO-DEMO / PREVIEW LOOP (TOGGLE BUTTON)
  // ==========================================================================
  function stopAutoDemo() {
    state.isDemoRunning = false;
    if (state.demoInterval) {
      clearInterval(state.demoInterval);
      state.demoInterval = null;
    }
    if (demoBtnText) demoBtnText.textContent = '৩ডি এক্সপ্লোড প্রিভিউ';
    if (demoBtnIcon) demoBtnIcon.className = 'fa-solid fa-play text-gold-400 text-xs';
  }

  function startAutoDemo() {
    state.isDemoRunning = true;
    state.demoProgress = 0.02;
    state.demoDirection = 1;
    if (demoBtnText) demoBtnText.textContent = 'পজ করুন (Pause)';
    if (demoBtnIcon) demoBtnIcon.className = 'fa-solid fa-pause text-gold-400 text-xs';

    state.demoInterval = setInterval(() => {
      state.demoProgress += 0.007 * state.demoDirection;
      if (state.demoProgress >= 0.98) {
        state.demoProgress = 0.98;
        state.demoDirection = -1;
      } else if (state.demoProgress <= 0.02) {
        state.demoProgress = 0.02;
        state.demoDirection = 1;
      }

      updateScrollyStage(state.demoProgress);
    }, 32);
  }

  if (toggleDemoBtn) {
    toggleDemoBtn.addEventListener('click', function () {
      if (state.isDemoRunning) {
        stopAutoDemo();
        handleScrollUpdate();
      } else {
        startAutoDemo();
      }
    });
  }

  // Stage Indicator Clicks
  stageIndicators.forEach((btn) => {
    btn.addEventListener('click', function () {
      const stage = parseInt(this.getAttribute('data-goto-stage'), 10);
      if (state.isDemoRunning) {
        stopAutoDemo();
      }

      state.isNavigating = true;
      if (state.navTimeout) clearTimeout(state.navTimeout);
      state.navTimeout = setTimeout(() => {
        state.isNavigating = false;
      }, 1200);

      const targetPercent = { 1: 0.04, 2: 0.30, 3: 0.62, 4: 0.88 }[stage] || 0;
      updateScrollyStage(targetPercent);

      if (!scrollyContainer) return;
      const containerTop = scrollyContainer.offsetTop;
      const totalDistance = scrollyContainer.offsetHeight - window.innerHeight;
      const targetY = containerTop + totalDistance * targetPercent;

      if (lenis) {
        lenis.scrollTo(targetY, { duration: 1.0 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

  // Global Access for verification and external controls
  window.updateScrollyStage = updateScrollyStage;
  window.scrollyState = state;
  window.startAutoDemo = startAutoDemo;
  window.stopAutoDemo = stopAutoDemo;

  // Initial update
  handleScrollUpdate();

  // ==========================================================================
  // 5. 3D HOLOGRAPHIC CANVAS (GROUND GRID + PARTICLES)
  // ==========================================================================
  let canvasWidth = window.innerWidth;
  let canvasHeight = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const particles = [];
  const PARTICLE_COUNT = 55;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: (Math.random() - 0.5) * 1200,
      y: (Math.random() - 0.5) * 800,
      z: (Math.random() - 0.5) * 1200,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.002 + 0.001
    });
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = canvasWidth * dpr;
    canvas.height = canvasHeight * dpr;
    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;
    ctx.scale(dpr, dpr);
  }

  window.addEventListener('resize', () => {
    resizeCanvas();
    handleScrollUpdate();
  });
  resizeCanvas();

  function project3D(x, y, z, rotX, rotY) {
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const x1 = x * cosY - z * sinY;
    const z1 = z * cosY + x * sinY;

    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const y2 = y * cosX - z1 * sinX;
    const z2 = z1 * cosX + y * sinX;

    const fov = 750;
    const scale = fov / (fov + z2 + 450);

    return {
      x: canvasWidth / 2 + x1 * scale,
      y: canvasHeight / 2 + y2 * scale,
      scale: scale
    };
  }

  function render3DCanvas() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const time = Date.now() * 0.001;
    const mouseOffsetX = (state.mouseX / canvasWidth - 0.5) * 0.2;
    const mouseOffsetY = (state.mouseY / canvasHeight - 0.5) * 0.1;

    const rotY = 0.65 + Math.sin(time * 0.18) * 0.12 + mouseOffsetX;
    const rotX = -0.25 + mouseOffsetY;

    // Ground Grid
    ctx.save();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.07)';

    const gridSize = 650;
    const step = 65;
    const groundY = 190;

    for (let gx = -gridSize; gx <= gridSize; gx += step) {
      const p1 = project3D(gx, groundY, -gridSize, rotX, rotY);
      const p2 = project3D(gx, groundY, gridSize, rotX, rotY);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    for (let gz = -gridSize; gz <= gridSize; gz += step) {
      const p1 = project3D(-gridSize, groundY, gz, rotX, rotY);
      const p2 = project3D(gridSize, groundY, gz, rotX, rotY);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    ctx.restore();

    // Floating Golden Particles
    ctx.fillStyle = 'rgba(245, 222, 152, 0.55)';
    particles.forEach((pt) => {
      pt.x += Math.sin(time + pt.speed) * 0.35;
      pt.y += Math.cos(time + pt.speed) * 0.35;
      const proj = project3D(pt.x, pt.y, pt.z, rotX, rotY);
      if (proj.scale > 0) {
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, pt.size * proj.scale, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    requestAnimationFrame(render3DCanvas);
  }
  requestAnimationFrame(render3DCanvas);

  // ==========================================================================
  // 6. CUSTOM MAGNETIC CURSOR FOLLOWER
  // ==========================================================================
  if (cursorDot && cursorRing) {
    window.addEventListener('mousemove', (e) => {
      state.mouseX = e.clientX;
      state.mouseY = e.clientY;
    });

    const hoverTargets = document.querySelectorAll(
      'a, button, input, select, textarea, .glass-panel, .gallery-item, .deconstruction-pin, .scrolly-stage-indicator'
    );
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hovered'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hovered'));
    });

    function renderCursor() {
      state.ringX += (state.mouseX - state.ringX) * 0.18;
      state.ringY += (state.mouseY - state.ringY) * 0.18;

      cursorDot.style.transform = `translate3d(${state.mouseX}px, ${state.mouseY}px, 0)`;
      cursorRing.style.transform = `translate3d(${state.ringX}px, ${state.ringY}px, 0)`;

      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);
  }

  // ==========================================================================
  // 7. HERO CAROUSEL, MINIMIZED SEQUENTIAL GALLERY & LIGHTBOX
  // ==========================================================================
  function toBnDigits(value) {
    const map = { '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪', '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯' };
    return String(value).replace(/[0-9]/g, (d) => map[d] || d);
  }

  function formatBnPair(index, total) {
    const num = String(index + 1).padStart(2, '0');
    const den = String(total).padStart(2, '0');
    return `${toBnDigits(num)} / ${toBnDigits(den)}`;
  }

  // Enhanced Lightbox Modal (supports both single items and multi-image gallery browsing)
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close-btn');
  const lightboxPrev = document.getElementById('lightbox-prev-btn');
  const lightboxNext = document.getElementById('lightbox-next-btn');

  const lightboxState = {
    items: [],
    index: 0,
    isOpen: false
  };

  function renderLightboxItem() {
    if (!lightboxImg || lightboxState.items.length === 0) return;
    const item = lightboxState.items[lightboxState.index];
    lightboxImg.src = item.src;
    if (lightboxCaption) {
      lightboxCaption.textContent = item.caption || 'ড্রিম সিটি — আবাসন প্রকল্প';
    }
    const hasMulti = lightboxState.items.length > 1;
    if (lightboxCounter) {
      if (hasMulti) {
        lightboxCounter.textContent = formatBnPair(lightboxState.index, lightboxState.items.length);
        lightboxCounter.classList.remove('hidden');
      } else {
        lightboxCounter.classList.add('hidden');
      }
    }
    if (lightboxPrev) lightboxPrev.classList.toggle('hidden', !hasMulti);
    if (lightboxNext) lightboxNext.classList.toggle('hidden', !hasMulti);
  }

  function openLightboxList(items, startIndex = 0) {
    if (!lightbox || !lightboxImg || !items || items.length === 0) return;
    lightboxState.items = items;
    lightboxState.index = Math.max(0, Math.min(startIndex, items.length - 1));
    lightboxState.isOpen = true;
    renderLightboxItem();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (typeof window.__syncHeroCarouselAutoplay === 'function') {
      window.__syncHeroCarouselAutoplay();
    }
  }

  window.openLightbox = function (src, caption) {
    openLightboxList([{ src, caption }], 0);
  };

  function closeLightbox() {
    if (!lightbox) return;
    lightboxState.isOpen = false;
    lightbox.classList.remove('active');
    if (lightboxImg) lightboxImg.src = '';
    document.body.style.overflow = '';
    if (typeof window.__syncHeroCarouselAutoplay === 'function') {
      window.__syncHeroCarouselAutoplay();
    }
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      if (lightboxState.items.length <= 1) return;
      lightboxState.index = (lightboxState.index - 1 + lightboxState.items.length) % lightboxState.items.length;
      renderLightboxItem();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      if (lightboxState.items.length <= 1) return;
      lightboxState.index = (lightboxState.index + 1) % lightboxState.items.length;
      renderLightboxItem();
    });
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (!lightboxState.isOpen) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft' && lightboxState.items.length > 1) {
      lightboxState.index = (lightboxState.index - 1 + lightboxState.items.length) % lightboxState.items.length;
      renderLightboxItem();
    } else if (e.key === 'ArrowRight' && lightboxState.items.length > 1) {
      lightboxState.index = (lightboxState.index + 1) % lightboxState.items.length;
      renderLightboxItem();
    }
  });

  // --------------------------------------------------------------------------
  // 7A. HERO ARCHITECTURAL CAROUSEL (Looping, Scroll-Snap, Reduced-Motion Safe)
  // --------------------------------------------------------------------------
  (function initHeroCarousel() {
    const carousel = document.getElementById('hero-carousel');
    const track = document.getElementById('hero-carousel-track');
    const markersNav = document.getElementById('hero-carousel-markers');
    const statusEl = document.getElementById('hero-carousel-status');
    const progressBar = document.getElementById('hero-carousel-progress');

    if (!carousel || !track || !markersNav) return;

    const slides = Array.from(track.children);
    const total = slides.length;
    if (total === 0) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const AUTO_INTERVAL_MS = 4200;

    if (!CSS.supports('order: sibling-count()')) {
      track.style.setProperty('--children-count', String(total));
    }

    // Build marker buttons from slides
    const markers = slides.map((slide, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hero-carousel-marker';
      btn.setAttribute('aria-label', slide.getAttribute('data-marker-name') || `স্লাইড ${toBnDigits(idx + 1)}`);
      if (idx === 0) btn.setAttribute('aria-current', 'true');
      markersNav.appendChild(btn);
      return btn;
    });

    let currentDomIndex = 0;
    let lastSettledIndex = 0;
    let pendingTargetSlide = null;
    let settleIgnoreScrollLeft = null;
    let isStageActive = state.activeStage === 1;
    let isPointerOrFocusInside = false;
    let userPaused = reducedMotionQuery.matches;
    let autoTimer = null;
    let rafScrollPending = false;
    let fallbackSettleTimer = null;
    let isParkingInProgress = false;
    let inDomOrderTrip = false;
    let queuedDirection = 0;
    let isSuppressingStatus = false;

    function getVisualSlides() {
      return slides
        .map((slide, domIndex) => ({
          slide,
          domIndex,
          order: parseInt(getComputedStyle(slide).order, 10) || 0
        }))
        .sort((a, b) => (a.order !== b.order ? a.order - b.order : a.domIndex - b.domIndex))
        .map((entry) => entry.slide);
    }

    function getNearestSlide() {
      const center = track.scrollLeft + track.clientWidth / 2;
      let bestSlide = slides[0];
      let bestDist = Infinity;
      for (const slide of slides) {
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
        const dist = Math.abs(slideCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          bestSlide = slide;
        }
      }
      return bestSlide;
    }

    function syncMarkersAndCounter(domIdx) {
      if (domIdx === currentDomIndex && markers[domIdx]?.getAttribute('aria-current') === 'true') {
        return;
      }
      currentDomIndex = domIdx;
      markers.forEach((m, i) => {
        if (i === domIdx) {
          m.setAttribute('aria-current', 'true');
        } else {
          m.removeAttribute('aria-current');
        }
      });
    }

    function scrollToSlide(targetSlide, instant = false) {
      const targetLeft = Math.max(
        0,
        targetSlide.offsetLeft - (track.clientWidth - targetSlide.offsetWidth) / 2
      );
      if (instant || reducedMotionQuery.matches) {
        const prevBehavior = track.style.scrollBehavior;
        track.style.scrollBehavior = 'auto';
        track.scrollLeft = targetLeft;
        track.style.scrollBehavior = prevBehavior;
      } else {
        track.scrollTo({ left: targetLeft, behavior: 'smooth' });
      }
    }

    function applyCurrentParking(domIdx, options = {}) {
      const { resetToDomOrder = false, skipOverflowLock = false, silent = true } = options;
      const anchorSlide = getNearestSlide();
      const beforeLeft = anchorSlide.offsetLeft;
      const nextValue = resetToDomOrder ? 'initial' : String(domIdx);
      const currentProp = track.style.getPropertyValue('--current');

      if ((!resetToDomOrder && currentProp === nextValue) || (resetToDomOrder && !currentProp)) {
        return;
      }

      isParkingInProgress = true;
      isSuppressingStatus = silent;

      const prevSnap = track.style.scrollSnapType;
      const prevOverflow = track.style.overflowX;
      track.style.scrollSnapType = 'none';
      if (!skipOverflowLock) {
        track.style.overflowX = 'hidden';
      }

      if (resetToDomOrder) {
        track.style.removeProperty('--current');
      } else {
        track.style.setProperty('--current', nextValue);
      }

      const afterLeft = anchorSlide.offsetLeft;
      const delta = afterLeft - beforeLeft;
      if (delta !== 0) {
        const prevBehavior = track.style.scrollBehavior;
        track.style.scrollBehavior = 'auto';
        track.scrollLeft += delta;
        track.style.scrollBehavior = prevBehavior;
      }

      track.style.scrollSnapType = prevSnap;

      if (!skipOverflowLock) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            track.style.overflowX = prevOverflow;
            isParkingInProgress = false;
            isSuppressingStatus = false;
          });
        });
      } else {
        isParkingInProgress = false;
        isSuppressingStatus = false;
      }
    }

    function stepBy(direction) {
      if (total < 2) return;
      if (inDomOrderTrip) {
        queuedDirection = direction;
        return;
      }
      const visual = getVisualSlides();
      const baseSlide = pendingTargetSlide || getNearestSlide();
      const visualIdx = visual.indexOf(baseSlide);
      const targetVisualIdx = (visualIdx + direction + visual.length) % visual.length;
      const targetSlide = visual[targetVisualIdx];
      const targetDomIdx = slides.indexOf(targetSlide);

      pendingTargetSlide = targetSlide;
      settleIgnoreScrollLeft = Math.round(track.scrollLeft);
      syncMarkersAndCounter(targetDomIdx);
      scrollToSlide(targetSlide, false);
      resetAutoplayProgress();
    }

    function handleSettled() {
      if (isParkingInProgress) return;
      const currentLeft = Math.round(track.scrollLeft);
      if (pendingTargetSlide && settleIgnoreScrollLeft !== null && currentLeft === settleIgnoreScrollLeft) {
        return;
      }

      const settledSlide = getNearestSlide();
      const settledDomIdx = slides.indexOf(settledSlide);

      if (pendingTargetSlide && settledSlide !== pendingTargetSlide) {
        // Ignore intermediate settle events belonging to a prior scroll
        const distToPending = Math.abs(
          pendingTargetSlide.offsetLeft - (track.clientWidth - pendingTargetSlide.offsetWidth) / 2 - track.scrollLeft
        );
        if (distToPending > 4) return;
      }

      pendingTargetSlide = null;
      settleIgnoreScrollLeft = null;
      syncMarkersAndCounter(settledDomIdx);

      if (total >= 3) {
        applyCurrentParking(settledDomIdx, {
          skipOverflowLock: inDomOrderTrip || queuedDirection !== 0,
          silent: true
        });
      }

      const wasDomTrip = inDomOrderTrip;
      inDomOrderTrip = false;

      if (!isSuppressingStatus && settledDomIdx !== lastSettledIndex && statusEl) {
        statusEl.textContent = `স্লাইড ${toBnDigits(settledDomIdx + 1)} / ${toBnDigits(total)}`;
      }
      lastSettledIndex = settledDomIdx;

      if (wasDomTrip && queuedDirection !== 0) {
        const dir = queuedDirection;
        queuedDirection = 0;
        stepBy(dir);
      }
    }

    function resetAutoplayProgress() {
      if (!progressBar) return;
      progressBar.style.transition = 'none';
      progressBar.style.width = '0%';
      const shouldRun = !userPaused && isStageActive && !isPointerOrFocusInside && !document.hidden && !lightboxState.isOpen && !reducedMotionQuery.matches;
      if (!shouldRun) return;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          progressBar.style.transition = `width ${AUTO_INTERVAL_MS}ms linear`;
          progressBar.style.width = '100%';
        });
      });
    }

    function stopAutoplay() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
      if (progressBar) {
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';
      }
    }

    function syncAutoplay() {
      const shouldRun =
        !userPaused &&
        isStageActive &&
        !isPointerOrFocusInside &&
        !document.hidden &&
        !lightboxState.isOpen &&
        !reducedMotionQuery.matches;

      if (!shouldRun) {
        stopAutoplay();
        return;
      }

      if (!autoTimer) {
        resetAutoplayProgress();
        autoTimer = setInterval(() => {
          stepBy(1);
        }, AUTO_INTERVAL_MS);
      }
    }

    window.__setHeroCarouselStageActive = function (active) {
      isStageActive = Boolean(active);
      syncAutoplay();
    };
    window.__syncHeroCarouselAutoplay = syncAutoplay;

    markers.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const targetSlide = slides[idx];
        if (!targetSlide) return;
        const activeSlide = getNearestSlide();
        if (targetSlide === activeSlide && !pendingTargetSlide) return;

        pendingTargetSlide = targetSlide;
        settleIgnoreScrollLeft = Math.round(track.scrollLeft);
        inDomOrderTrip = total >= 3;
        if (total >= 3) {
          applyCurrentParking(idx, { resetToDomOrder: true, skipOverflowLock: true, silent: true });
        }
        syncMarkersAndCounter(idx);
        scrollToSlide(targetSlide, false);
        resetAutoplayProgress();
      });
    });

    function openActiveHeroSlideInLightbox() {
      const heroGalleryItems = slides.map((s) => ({
        src: s.getAttribute('data-lightbox-src') || s.querySelector('img')?.getAttribute('src') || '',
        caption: s.getAttribute('data-lightbox-caption') || s.querySelector('.hero-carousel-title')?.textContent || 'ড্রিম সিটি'
      }));
      openLightboxList(heroGalleryItems, currentDomIndex);
    }

    slides.forEach((slide) => {
      slide.addEventListener('click', openActiveHeroSlideInLightbox);
    });

    track.addEventListener('scroll', () => {
      if (!pendingTargetSlide && !isParkingInProgress && !rafScrollPending) {
        rafScrollPending = true;
        requestAnimationFrame(() => {
          rafScrollPending = false;
          if (!pendingTargetSlide && !isParkingInProgress) {
            const nearest = getNearestSlide();
            syncMarkersAndCounter(slides.indexOf(nearest));
          }
        });
      }
      if (!('onscrollend' in window)) {
        clearTimeout(fallbackSettleTimer);
        fallbackSettleTimer = setTimeout(handleSettled, 150);
      }
    }, { passive: true });

    if ('onscrollend' in window) {
      track.addEventListener('scrollend', handleSettled, { passive: true });
    }

    carousel.addEventListener('mouseenter', () => {
      isPointerOrFocusInside = true;
      syncAutoplay();
    });
    carousel.addEventListener('mouseleave', () => {
      isPointerOrFocusInside = false;
      syncAutoplay();
    });
    carousel.addEventListener('focusin', () => {
      isPointerOrFocusInside = true;
      syncAutoplay();
    });
    carousel.addEventListener('focusout', (e) => {
      if (!carousel.contains(e.relatedTarget)) {
        isPointerOrFocusInside = false;
        syncAutoplay();
      }
    });
    document.addEventListener('visibilitychange', syncAutoplay);

    // Initial parking & state sync (silent on load)
    if (total >= 3) {
      applyCurrentParking(0, { skipOverflowLock: true, silent: true });
    }
    syncMarkersAndCounter(0);
    syncAutoplay();
  })();

  // --------------------------------------------------------------------------
  // 7B. MINIMIZED UNIQUE SEQUENTIAL GALLERY (Scroll Reveal + Finite Strip)
  // --------------------------------------------------------------------------
  (function initMiniGallery() {
    const gallerySection = document.getElementById('gallery');
    const shell = document.getElementById('mini-gallery-shell');
    const track = document.getElementById('mini-gallery-track');
    const cards = Array.from(document.querySelectorAll('.mini-gallery-card'));
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const prevBtn = document.getElementById('mini-gallery-prev');
    const nextBtn = document.getElementById('mini-gallery-next');
    const counterEl = document.getElementById('mini-gallery-counter');
    const progressFill = document.getElementById('mini-gallery-progress-fill');
    const statusTextEl = document.getElementById('mini-gallery-status');

    if (!gallerySection || !shell || !track || cards.length === 0) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visibleCards = [...cards];
    let hasRevealedOnce = false;
    let seqDoneTimer = null;

    function assignSequentialOrder() {
      visibleCards.forEach((card, idx) => {
        card.style.setProperty('--seq-order', String(idx));
        const seqBadge = card.querySelector('.mini-card-seq');
        if (seqBadge) {
          seqBadge.textContent = toBnDigits(String(idx + 1).padStart(2, '0'));
        }
      });
    }

    function updateGalleryProgress() {
      const total = visibleCards.length;
      if (total === 0) return;

      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const scrollLeft = track.scrollLeft;
      const atStart = scrollLeft <= 4;
      const atEnd = maxScroll <= 4 || scrollLeft >= maxScroll - 4;

      shell.classList.toggle('can-scroll-left', !atStart);
      shell.classList.toggle('can-scroll-right', !atEnd);

      // Redirect focus before disabling focused button (WCAG)
      if (prevBtn) {
        if (atStart && document.activeElement === prevBtn && nextBtn && !atEnd) {
          nextBtn.focus();
        }
        prevBtn.disabled = atStart;
      }
      if (nextBtn) {
        if (atEnd && document.activeElement === nextBtn && prevBtn && !atStart) {
          prevBtn.focus();
        }
        nextBtn.disabled = atEnd;
      }

      // Compute active/reached card count based on scroll position
      let reachedIdx = 0;
      if (atEnd) {
        reachedIdx = total - 1;
      } else {
        const rightEdge = scrollLeft + track.clientWidth;
        visibleCards.forEach((card, idx) => {
          const cardMid = card.offsetLeft + card.offsetWidth * 0.5;
          if (cardMid <= rightEdge) {
            reachedIdx = idx;
          }
        });
      }

      if (counterEl) {
        counterEl.textContent = formatBnPair(reachedIdx, total);
      }
      if (progressFill) {
        const pct = maxScroll <= 4 ? 100 : Math.max(12, Math.round(((reachedIdx + 1) / total) * 100));
        progressFill.style.width = `${pct}%`;
      }
      if (statusTextEl) {
        statusTextEl.textContent = atEnd
          ? `${toBnDigits(total)}টি ছবির সবগুলো প্রদর্শিত হয়েছে`
          : 'স্ক্রল করে একে একে সব ছবি দেখুন';
      }
    }

    function triggerSequentialReveal() {
      if (reducedMotion) {
        track.classList.remove('seq-ready');
        track.classList.add('seq-revealed', 'seq-done');
        return;
      }
      hasRevealedOnce = true;
      track.classList.remove('seq-done');
      track.classList.add('seq-ready');
      // Force layout before adding seq-revealed so stagger transitions fire cleanly
      void track.offsetWidth;
      track.classList.add('seq-revealed');
      clearTimeout(seqDoneTimer);
      seqDoneTimer = setTimeout(() => {
        track.classList.add('seq-done');
      }, visibleCards.length * 95 + 500);
    }

    // Sequential reveal on vertical scroll into #gallery
    if (!reducedMotion && 'IntersectionObserver' in window) {
      track.classList.add('seq-ready');
      const revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              triggerSequentialReveal();
              revealObserver.disconnect();
              break;
            }
          }
        },
        { threshold: 0.18 }
      );
      revealObserver.observe(shell);
    } else {
      track.classList.add('seq-revealed', 'seq-done');
    }

    // Finite Previous / Next step buttons
    function stepGallery(direction) {
      const cardStep = (visibleCards[0]?.offsetWidth || 190) + 14;
      track.scrollBy({
        left: direction * cardStep * 2,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => stepGallery(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepGallery(1));

    // Filter buttons
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', function () {
        const filter = this.getAttribute('data-filter');

        filterBtns.forEach((b) => b.classList.remove('active'));
        this.classList.add('active');

        visibleCards = [];
        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const show = filter === 'all' || cat === filter;
          card.style.display = show ? 'flex' : 'none';
          if (show) visibleCards.push(card);
        });

        assignSequentialOrder();
        track.scrollTo({ left: 0, behavior: 'auto' });
        if (hasRevealedOnce && !reducedMotion) {
          track.classList.remove('seq-revealed', 'seq-done');
          requestAnimationFrame(() => {
            triggerSequentialReveal();
          });
        }
        updateGalleryProgress();
      });
    });

    // Click any minimized card to open full Lightbox with Prev/Next across visible cards
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const items = visibleCards.map((c) => ({
          src: c.getAttribute('data-src') || c.querySelector('img')?.getAttribute('src') || '',
          caption: c.getAttribute('data-caption') || c.querySelector('.mini-card-title')?.textContent || 'ড্রিম সিটি'
        }));
        const idx = Math.max(0, visibleCards.indexOf(card));
        openLightboxList(items, idx);
      });
    });

    let galleryScrollRaf = false;
    track.addEventListener('scroll', () => {
      if (!galleryScrollRaf) {
        galleryScrollRaf = true;
        requestAnimationFrame(() => {
          galleryScrollRaf = false;
          updateGalleryProgress();
        });
      }
    }, { passive: true });

    window.addEventListener('resize', updateGalleryProgress);

    assignSequentialOrder();
    updateGalleryProgress();
  })();

  // ==========================================================================
  // 8. BOOKING FORM HANDLER & DIRECT WHATSAPP INTEGRATION
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('contact-toast');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (document.getElementById('form-name')?.value || '').trim();
      const phone = (document.getElementById('form-phone')?.value || '').trim();
      const intent = document.getElementById('form-intent')?.value || 'ফ্ল্যাট শেয়ার বুকিং';
      const msg = (document.getElementById('form-msg')?.value || '').trim();

      if (!name || !phone) {
        alert('অনুগ্রহ করে আপনার নাম ও ফোন নম্বর প্রদান করুন।');
        return;
      }

      if (toast) {
        toast.classList.remove('hidden');
        toast.classList.add('flex');
        setTimeout(() => {
          toast.classList.add('hidden');
          toast.classList.remove('flex');
        }, 5000);
      }

      const waText = encodeURIComponent(
        `আসসালামু আলাইকুম।\nনাম: ${name}\nফোন নম্বর: ${phone}\nআবেদনের বিষয়: ${intent}\nবার্তা: ${
          msg || 'ড্রিম সিটি ফ্ল্যাট শেয়ার সম্পর্কে বিস্তারিত জানতে চাই।'
        }`
      );
      const waUrl = `https://wa.me/8801752522322?text=${waText}`;

      contactForm.reset();

      setTimeout(() => {
        if (
          confirm(
            'আলহামদুলিল্লাহ! আপনার বুকিং আবেদনটি সফলভাবে গৃহীত হয়েছে। আপনি কি সরাসরি আমাদের অফিসিয়াল হোয়াটসঅ্যাপে কথা বলতে চান?'
          )
        ) {
          window.open(waUrl, '_blank');
        }
      }, 400);
    });
  }

  // ==========================================================================
  // 9. FLOATING RIGHT-SIDE CONTACT DOCK (WhatsApp, Direct Call & Options)
  // ==========================================================================
  (function initFloatingContactDock() {
    const dock = document.getElementById('floating-contact-dock');
    const trigger = document.getElementById('floating-contact-trigger');
    const panel = document.getElementById('floating-contact-panel');
    const bookingLink = document.getElementById('floating-contact-booking-link');
    const copyBtn = document.getElementById('floating-copy-phone');
    const copyLabel = document.getElementById('floating-copy-label');

    if (!dock || !trigger || !panel) return;

    let isOpen = false;
    let copyResetTimer = null;

    function setOpen(nextOpen, restoreFocus = false) {
      isOpen = Boolean(nextOpen);
      trigger.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        panel.hidden = false;
        panel.classList.add('is-open');
      } else {
        panel.classList.remove('is-open');
        panel.hidden = true;
        if (restoreFocus) {
          trigger.focus();
        }
      }
    }

    trigger.addEventListener('click', () => {
      setOpen(!isOpen);
    });

    document.addEventListener('click', (e) => {
      if (isOpen && !dock.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        e.stopPropagation();
        setOpen(false, true);
      }
    });

    if (bookingLink) {
      bookingLink.addEventListener('click', () => {
        setOpen(false);
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const phoneNumber = '01752522322';
        let copied = false;
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          try {
            await navigator.clipboard.writeText(phoneNumber);
            copied = true;
          } catch (err) {
            copied = false;
          }
        }
        if (!copied) {
          const tempInput = document.createElement('input');
          tempInput.value = phoneNumber;
          document.body.appendChild(tempInput);
          tempInput.select();
          try {
            copied = document.execCommand('copy');
          } catch (err) {
            copied = false;
          }
          document.body.removeChild(tempInput);
        }
        if (copyLabel) {
          copyLabel.textContent = copied ? 'নম্বর কপি হয়েছে ✓' : '01752522322';
          clearTimeout(copyResetTimer);
          copyResetTimer = setTimeout(() => {
            copyLabel.textContent = 'নম্বর কপি করুন';
          }, 2200);
        }
      });
    }
  })();

  // ==========================================================================
  // 10. RESPONSIVE MOBILE & TABLET NAVIGATION DRAWER
  // ==========================================================================
  (function initMobileNav() {
    const toggle = document.getElementById('mobile-nav-toggle');
    const drawer = document.getElementById('mobile-nav-drawer');
    if (!toggle || !drawer) return;

    let isOpen = false;

    function setNavOpen(nextOpen, restoreFocus = false) {
      isOpen = Boolean(nextOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'নেভিগেশন মেনু বন্ধ করুন' : 'নেভিগেশন মেনু খুলুন');
      if (isOpen) {
        drawer.hidden = false;
        drawer.classList.add('is-open');
      } else {
        drawer.classList.remove('is-open');
        drawer.hidden = true;
        if (restoreFocus) toggle.focus();
      }
    }

    toggle.addEventListener('click', () => setNavOpen(!isOpen));

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setNavOpen(false));
    });

    document.addEventListener('click', (e) => {
      if (isOpen && mainNav && !mainNav.contains(e.target)) {
        setNavOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        setNavOpen(false, true);
      }
    });

    window.addEventListener('resize', () => {
      if (isOpen && window.innerWidth >= 1024) {
        setNavOpen(false);
      }
    });
  })();
});
