/**
 * Dream City | An Noor Properties
 * Master GSAP & Lenis Animation Engine
 * Production-ready 60fps animations with Preloader, ScrollTrigger, Parallax, and Offer Popup.
 */

window.DreamCityAnimations = (function() {
  'use strict';

  let lenisInstance = null;
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Initialize Lenis Smooth Scrolling
  function initLenis() {
    if (isReducedMotion || typeof Lenis === 'undefined') return;

    try {
      lenisInstance = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      lenisInstance.on('scroll', () => {
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.update();
        }
      });

      if (typeof gsap !== 'undefined') {
        gsap.ticker.add((time) => {
          lenisInstance.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      }
    } catch (e) {
      console.warn("Lenis initialization notice:", e);
    }
  }

  // Preloader with Animated Golden Line & Monogram
  function initPreloader() {
    const preloader = document.getElementById('site-preloader');
    const progressLine = document.getElementById('preloader-progress-line');
    const statusText = document.getElementById('preloader-status-text');

    function dismissPreloader() {
      if (!preloader || preloader.style.display === 'none') {
        document.body.style.overflow = '';
        initHeroEntrance();
        initScrollTriggers();
        return;
      }

      preloader.style.pointerEvents = 'none';

      if (typeof gsap !== 'undefined') {
        gsap.to(preloader, {
          opacity: 0,
          scale: 1.02,
          duration: 0.45,
          ease: 'power2.out',
          onComplete: () => {
            preloader.style.display = 'none';
            document.body.style.overflow = '';
            initHeroEntrance();
            initScrollTriggers();
          }
        });
      } else {
        preloader.style.opacity = '0';
        setTimeout(() => {
          preloader.style.display = 'none';
          document.body.style.overflow = '';
          initHeroEntrance();
          initScrollTriggers();
        }, 350);
      }
    }

    // Safety fallback: Never leave user stuck on preloader
    const safetyTimeout = setTimeout(dismissPreloader, 1300);

    if (progressLine && typeof gsap !== 'undefined' && !isReducedMotion) {
      gsap.to(progressLine, {
        width: '100%',
        duration: 0.65,
        ease: 'power2.inOut',
        onComplete: () => {
          clearTimeout(safetyTimeout);
          dismissPreloader();
        }
      });
    } else {
      setTimeout(dismissPreloader, 400);
    }
  }

  // Hero Staggered Entrance Animation
  function initHeroEntrance() {
    if (typeof gsap === 'undefined' || isReducedMotion) {
      // Trigger offer modal with slight delay even if reduced motion
      setTimeout(openOfferModal, 1200);
      return;
    }

    const heroTl = gsap.timeline({
      onComplete: () => {
        setTimeout(openOfferModal, 1100);
      }
    });

    heroTl
      .from('#main-nav', { y: -20, opacity: 0, duration: 0.6, ease: 'power2.out' })
      .from('.hero-badge-anim', { y: 20, opacity: 0, scale: 0.95, duration: 0.5, ease: 'back.out(1.4)' }, '-=0.25')
      .from('.hero-title-line', {
        y: 45,
        opacity: 0,
        stagger: 0.15,
        duration: 0.75,
        ease: 'power3.out'
      }, '-=0.3')
      .from('.hero-subtitle-anim', { y: 20, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.35')
      .from('.hero-search-anim', {
        y: 30,
        opacity: 0,
        scale: 0.97,
        duration: 0.7,
        ease: 'back.out(1.2)'
      }, '-=0.35')
      .from('#hero-cta-primary, #hero-cta-secondary, #hero-cta-tertiary', {
        y: 15,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.3');
  }

  // Offer Modal Controls with GSAP Animation
  function openOfferModal() {
    const modal = document.getElementById('offer-modal');
    const card = document.getElementById('offer-card');
    const backdrop = document.getElementById('offer-backdrop');
    if (!modal || !card) return;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    if (typeof gsap !== 'undefined' && !isReducedMotion) {
      gsap.fromTo(backdrop, 
        { opacity: 0 }, 
        { opacity: 1, duration: 0.35, ease: 'power2.out' }
      );
      gsap.fromTo(card, 
        { scale: 0.82, opacity: 0, y: 35 }, 
        { scale: 1, opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.3)' }
      );
    } else {
      card.classList.remove('scale-95', 'opacity-0');
      card.classList.add('scale-100', 'opacity-100');
    }
  }

  function closeOfferModal() {
    const modal = document.getElementById('offer-modal');
    const card = document.getElementById('offer-card');
    const backdrop = document.getElementById('offer-backdrop');
    if (!modal || !card) return;

    if (typeof gsap !== 'undefined' && !isReducedMotion) {
      gsap.to(card, {
        scale: 0.9,
        opacity: 0,
        y: 20,
        duration: 0.3,
        ease: 'power2.in'
      });
      gsap.to(backdrop, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          modal.classList.add('hidden');
          document.body.style.overflow = '';
        }
      });
    } else {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  // Staggered Scroll Triggers for Cards & Sections
  function initScrollTriggers() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || isReducedMotion) {
      document.querySelectorAll('.pill-badge, h2, [id$="-title"]').forEach(el => {
        el.style.opacity = '1';
        el.style.visibility = 'visible';
      });
      return;
    }

    // Reveal Section Badges & Headings (Guaranteed Non-Destructive Visibility)
    gsap.utils.toArray('.pill-badge, h2').forEach(elem => {
      elem.style.opacity = '1';
      elem.style.visibility = 'visible';

      gsap.fromTo(elem,
        { y: 16 },
        {
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: elem,
            start: 'top 95%',
            toggleActions: 'play none none none',
            once: true,
            onEnter: () => {
              elem.style.opacity = '1';
              elem.style.visibility = 'visible';
            }
          }
        }
      );
    });

    // Safety Tech Cards Staggered Reveal
    ScrollTrigger.batch('.safety-tech-card', {
      interval: 0.08,
      batchMax: 4,
      onEnter: batch => gsap.fromTo(batch,
        { opacity: 0, y: 35, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.08, duration: 0.65, ease: 'back.out(1.2)', overwrite: 'auto' }
      ),
      start: 'top 88%'
    });

    // Pinterest Cards Opening Queue Staggered Reveal
    ScrollTrigger.batch('.pin-card-item', {
      interval: 0.08,
      batchMax: 4,
      onEnter: batch => gsap.fromTo(batch,
        { opacity: 0, y: 35, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.08, duration: 0.65, ease: 'power3.out', overwrite: 'auto' }
      ),
      start: 'top 92%'
    });

    // Navigation Anchor Links Smooth Scrolling & Visibility Guarantee
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          // Immediately guarantee visibility of all section headings
          target.querySelectorAll('h2, .pill-badge, [id$="-title"]').forEach(h => {
            h.style.opacity = '1';
            h.style.visibility = 'visible';
          });
          if (lenisInstance) {
            e.preventDefault();
            lenisInstance.scrollTo(target, { offset: -70, duration: 1.1 });
          }
        }
      });
    });

    // Refresh ScrollTrigger positions after short delay
    setTimeout(() => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    }, 400);
  }

  // Navbar smart styling on scroll
  function initNavbarScroll() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        nav.classList.add('shadow-2xl', 'bg-navy-950/95');
      } else {
        nav.classList.remove('shadow-2xl', 'bg-navy-950/95');
      }
    });
  }

  // Public Initialization
  function init() {
    initLenis();
    initNavbarScroll();
    initPreloader();

    // Bind Offer Modal Close triggers
    const closeBtn = document.getElementById('offer-close-btn');
    const dismissBtn = document.getElementById('offer-dismiss-btn');
    const backdrop = document.getElementById('offer-backdrop');

    if (closeBtn) closeBtn.addEventListener('click', closeOfferModal);
    if (dismissBtn) dismissBtn.addEventListener('click', closeOfferModal);
    if (backdrop) backdrop.addEventListener('click', closeOfferModal);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modal = document.getElementById('offer-modal');
        if (modal && !modal.classList.contains('hidden')) {
          closeOfferModal();
        }
      }
    });
  }

  return {
    init: init,
    openOfferModal: openOfferModal,
    closeOfferModal: closeOfferModal,
    refreshScrollTriggers: () => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    }
  };

})();

// Backward compatibility with previous template caller
window.LumiereAnimations = window.DreamCityAnimations;
