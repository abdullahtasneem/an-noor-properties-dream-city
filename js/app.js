/**
 * An Noor Properties - Dream City
 * Master Application Controller
 * Bilingual Engine (বাংলা / EN), Theme Switcher (Dark / Light),
 * 3D Floor Plan Viewer, Installment Simulator, Unique Bento Gallery,
 * Compact Animated Safety Tech Cards, and Special Offer Modal.
 */

(function() {
  'use strict';

  // Application State
  const state = {
    lang: localStorage.getItem('annoors_lang') || 'bn', // Default to Bengali for local demographic
    theme: localStorage.getItem('annoors_theme') || 'dark',
    activeFilter: 'all',
    lightboxIndex: 0,
    lightboxZoom: 1,
    lightboxItems: [],
    calcLandShare: 1750000,
    calcConstruction: 2000000,
    calcTenureMonths: 24,
    pinActiveIndex: 0,
    pinTimer: null,
    isPinHovered: false
  };

  // Cached Elements
  const el = {
    html: document.documentElement,
    body: document.body,
    langBtn: document.getElementById('lang-toggle-btn'),
    themeBtn: document.getElementById('theme-toggle-btn'),
    heroBgImg: document.getElementById('hero-bg-image'),
    galleryGrid: document.getElementById('gallery-grid'),
    legalTableBody: document.getElementById('legal-records-table-body'),
    safetyGrid: document.getElementById('safety-grid'),
    specsGrid: document.getElementById('specs-grid'),
    mobileNavDrawer: document.getElementById('mobile-nav-drawer'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileMenuClose: document.getElementById('mobile-menu-close'),
    lightboxModal: document.getElementById('lightbox-modal'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    lightboxCounter: document.getElementById('lightbox-counter'),
    lightboxClose: document.getElementById('lightbox-close-btn'),
    lightboxPrev: document.getElementById('lightbox-prev-btn'),
    lightboxNext: document.getElementById('lightbox-next-btn'),
    lightboxZoomIn: document.getElementById('lightbox-zoom-in'),
    lightboxZoomOut: document.getElementById('lightbox-zoom-out'),
    lightboxReset: document.getElementById('lightbox-reset-btn'),
    calcModal: document.getElementById('calculator-modal'),
    calcCloseBtn: document.getElementById('calc-close-btn'),
    openCalcBtns: document.querySelectorAll('.open-calc-trigger'),
    calcTenureSlider: document.getElementById('calc-slider-tenure'),
    calcMonthlyDisplay: document.getElementById('calc-display-monthly'),
    contactForm: document.getElementById('contact-form'),
    contactToast: document.getElementById('contact-toast'),
    offerModal: document.getElementById('offer-modal')
  };

  // Helper: Bengali Numerals Converter
  function toBengaliNumerals(str) {
    const map = { '0':'০', '1':'১', '2':'২', '3':'৩', '4':'৪', '5':'৫', '6':'৬', '7':'৭', '8':'৮', '9':'৯', ',':',', '.':'.' };
    return String(str).replace(/[0-9,\.]/g, m => map[m] || m);
  }

  // Format Currency (Pure BDT)
  function formatMoney(bdtAmount) {
    if (bdtAmount >= 10000000) {
      const cr = (bdtAmount / 10000000).toFixed(2);
      return state.lang === 'bn' ? `৳${toBengaliNumerals(cr)} কোটি` : `৳${cr} Cr`;
    } else if (bdtAmount >= 100000) {
      const lakh = (bdtAmount / 100000).toFixed(2);
      return state.lang === 'bn' ? `৳${toBengaliNumerals(lakh)} লাখ` : `৳${lakh} Lakh`;
    } else {
      const formatted = `৳${bdtAmount.toLocaleString('en-US')}`;
      return state.lang === 'bn' ? toBengaliNumerals(formatted) : formatted;
    }
  }

  function updateRateNotice() {
    const rateEl = document.getElementById('topbar-rate-notice');
    if (!rateEl) return;
    if (state.lang === 'bn') {
      rateEl.innerText = `বর্তমানে সেভ ২৫,০০,০০০/- • ২০২৭–২০২৯`;
    } else {
      rateEl.innerText = `Save ৳25,00,000 Direct via Land Share • 2027–2029`;
    }
  }

  // Switch Theme (Light / Dark)
  function applyTheme(theme) {
    state.theme = theme;
    localStorage.setItem('annoors_theme', theme);

    const themeLabel = document.getElementById('theme-label');
    const themeIcon = document.getElementById('theme-icon');

    const htmlElem = el.html || document.documentElement;
    if (theme === 'light') {
      if (htmlElem) htmlElem.classList.add('light');
      if (themeLabel) themeLabel.innerText = state.lang === 'bn' ? 'লাইট' : 'Light';
      if (themeIcon) themeIcon.className = 'fa-solid fa-moon text-amber-500 text-xs';
      if (el.themeBtn) el.themeBtn.setAttribute('title', 'Switch to Dark Mode');
    } else {
      if (htmlElem) htmlElem.classList.remove('light');
      if (themeLabel) themeLabel.innerText = state.lang === 'bn' ? 'ডার্ক' : 'Dark';
      if (themeIcon) themeIcon.className = 'fa-solid fa-sun text-yellow-400 text-xs';
      if (el.themeBtn) el.themeBtn.setAttribute('title', 'Switch to Light Mode');
    }
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  // Update Helper
  function setText(selector, text) {
    const target = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (target && text !== undefined && text !== null) {
      target.innerText = text;
    }
  }

  function setHtml(selector, html) {
    const target = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (target && html !== undefined && html !== null) {
      target.innerHTML = html;
    }
  }

  // Render Structural & Earthquake Safety Cards (Short, Compact & Horizontal Scroll Style)
  function renderSafety() {
    if (!el.safetyGrid) return;
    const t = window.SITE_DATA[state.lang].safety;
    el.safetyGrid.innerHTML = t.items.map((item, idx) => `
      <div class="safety-tech-card w-[260px] sm:w-[290px] lg:w-[310px] flex-shrink-0 snap-start glass-card rounded-2xl p-4 sm:p-4.5 border theme-border relative overflow-hidden flex flex-col justify-between group shadow-lg">
        <div>
          <!-- Top Header with Status Pill -->
          <div class="flex items-center justify-between gap-2 mb-2.5">
            <div class="safety-icon-wrapper w-9 h-9 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 text-sm transition-all duration-300 shadow-sm flex-shrink-0">
              <i class="${item.icon}"></i>
            </div>
            <span class="text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-gold-500/15 text-gold-300 border border-gold-500/30 shadow-xs truncate">
              ${state.lang === 'bn' ? (item.tagBn || 'নিরাপত্তা নিশ্চিত') : (item.tagEn || 'Verified')}
            </span>
          </div>

          <!-- Card Title (Compact, Short) -->
          <h3 class="text-xs sm:text-sm font-serif font-bold theme-text-primary mb-1.5 leading-snug group-hover:text-gold-300 transition-colors line-clamp-1">
            ${state.lang === 'bn' ? item.titleBn : item.title}
          </h3>

          <!-- Short Punchy Description (2 Lines Max) -->
          <p class="text-[11px] theme-text-secondary leading-relaxed font-light mb-3 line-clamp-2">
            ${state.lang === 'bn' ? item.shortBn : item.shortEn}
          </p>
        </div>

        <!-- Bottom Spec Rating & Micro-Meter (Short Compact) -->
        <div class="pt-2.5 border-t theme-border">
          <div class="flex items-center justify-between text-[10px] font-semibold text-gray-400 mb-1">
            <span class="flex items-center gap-1 text-emerald-400">
              <i class="fa-solid fa-shield-check text-[10px]"></i>
              <span>${state.lang === 'bn' ? 'প্রকৌশল মানদণ্ড' : 'Standard'}</span>
            </span>
            <span class="text-gold-400 num-font">${state.lang === 'bn' ? toBengaliNumerals(item.rating || '100%') : (item.rating || '100%')}</span>
          </div>
          <div class="w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div class="safety-meter-fill h-full bg-gold-500 rounded-full transition-all duration-500" style="width: ${item.rating || '100%'}"></div>
          </div>
        </div>
      </div>
    `).join('');

    // Trigger ScrollTrigger refresh if available
    if (window.DreamCityAnimations && typeof window.DreamCityAnimations.refreshScrollTriggers === 'function') {
      window.DreamCityAnimations.refreshScrollTriggers();
    }
  }

  // Safety Section Horizontal Scroll Controls (< and >)
  function initSafetyScrollControls() {
    const prevBtn = document.getElementById('safety-prev-btn');
    const nextBtn = document.getElementById('safety-next-btn');
    const track = document.getElementById('safety-grid');
    if (!track) return;

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -310, behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: 310, behavior: 'smooth' });
      });
    }
  }

  // Render Flat Specifications List
  function renderSpecs() {
    if (!el.specsGrid) return;
    const t = window.SITE_DATA[state.lang].specs;
    el.specsGrid.innerHTML = t.featuresList.map(item => `
      <div class="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border theme-border hover:border-gold/30 transition-all">
        <span class="w-10 h-10 rounded-lg bg-gold-500/10 text-gold-400 flex items-center justify-center text-base flex-shrink-0 shadow-sm border border-gold/20">
          <i class="${item.icon}"></i>
        </span>
        <div>
          <h4 class="text-sm font-bold theme-text-primary mb-1">${item.title}</h4>
          <p class="text-xs theme-text-secondary leading-relaxed">${item.desc}</p>
        </div>
      </div>
    `).join('');
  }

  // Render Architectural Gallery Showcase (Pinterest / Dribbble "Interactive Cards Opening" Style)
  // Reference: https://pin.it/3JijE2CCS (Dribbble 11012652 - Interactive Website • Cards Opening)
  const PIN_SLIDE_DURATION = 2000; // 2.0s fast smooth auto-slide interval

  // Pinterest Gallery Progress Bar Animation
  function animatePinProgressBar() {
    const bar = document.getElementById('pin-slide-progress');
    if (!bar) return;
    bar.style.transition = 'none';
    bar.style.width = '0%';
    const raf = (typeof requestAnimationFrame === 'function') ? requestAnimationFrame : (cb => setTimeout(cb, 16));
    raf(() => {
      raf(() => {
        bar.style.transition = `width ${PIN_SLIDE_DURATION}ms linear`;
        bar.style.width = '100%';
      });
    });
  }

  function restartPinAutoSlide() {
    if (state.pinTimer) {
      clearInterval(state.pinTimer);
      state.pinTimer = null;
    }
    animatePinProgressBar();
    state.pinTimer = setInterval(() => {
      if (!state.isPinHovered) {
        nextPinSlide();
      }
    }, PIN_SLIDE_DURATION);
  }

  function nextPinSlide() {
    const t = window.SITE_DATA[state.lang].gallery;
    const filtered = state.activeFilter === 'all'
      ? t.items
      : t.items.filter(item => item.category === state.activeFilter);
    if (!filtered || filtered.length === 0) return;
    state.pinActiveIndex = (state.pinActiveIndex + 1) % filtered.length;
    renderGallery(false);
  }

  function prevPinSlide() {
    const t = window.SITE_DATA[state.lang].gallery;
    const filtered = state.activeFilter === 'all'
      ? t.items
      : t.items.filter(item => item.category === state.activeFilter);
    if (!filtered || filtered.length === 0) return;
    state.pinActiveIndex = (state.pinActiveIndex - 1 + filtered.length) % filtered.length;
    renderGallery(false);
  }

  function renderGallery(rebuildTrack = false) {
    const t = window.SITE_DATA[state.lang].gallery;
    const filtered = state.activeFilter === 'all'
      ? t.items
      : t.items.filter(item => item.category === state.activeFilter);

    if (!filtered || filtered.length === 0) return;

    if (state.pinActiveIndex >= filtered.length) {
      state.pinActiveIndex = 0;
    }

    const activeItem = filtered[state.pinActiveIndex];

    // 1. Crossfading Dynamic Backdrop Images
    const bg1 = document.getElementById('pin-bg-layer-1');
    const bg2 = document.getElementById('pin-bg-layer-2');
    if (bg1 && bg2) {
      if (bg1.classList.contains('opacity-100')) {
        bg2.style.backgroundImage = `url('${activeItem.image}')`;
        bg2.classList.remove('opacity-0');
        bg2.classList.add('opacity-100');
        bg1.classList.remove('opacity-100');
        bg1.classList.add('opacity-0');
      } else {
        bg1.style.backgroundImage = `url('${activeItem.image}')`;
        bg1.classList.remove('opacity-0');
        bg1.classList.add('opacity-100');
        bg2.classList.remove('opacity-100');
        bg2.classList.add('opacity-0');
      }
    }

    // 2. Update Left Info Spotlight Details with smooth transition
    const catMap = (t && (t.categories || t.tabs)) || {};
    const categoryName = state.lang === 'bn' 
      ? (catMap[activeItem.category] || 'ভিজ্যুয়াল আর্কিটেকচার') 
      : ((catMap[activeItem.category] || activeItem.category || 'VISUAL ARCHITECTURE')).toUpperCase();

    const titleText = state.lang === 'bn' ? (activeItem.titleBn || activeItem.title) : activeItem.title;
    const descText = state.lang === 'bn' ? (activeItem.descBn || activeItem.desc) : activeItem.desc;

    setText('#pin-active-category', categoryName);
    setText('#pin-active-title', titleText);
    setText('#pin-active-desc', descText);
    setText('#pin-expand-btn-text', state.lang === 'bn' ? 'ফুলস্ক্রিন জুম করুন' : 'View Fullscreen');
    setText('#pin-gallery-brand-tag', state.lang === 'bn' ? 'ড্রিম সিটি • ইন্টারেক্টিভ ভিজ্যুয়াল আর্কিটেকচার' : 'Dream City • Architectural Interactive Showcase');
    setText('#pin-view-all-text', state.lang === 'bn' ? 'সকল দৃশ্য একসাথে দেখুন' : 'View All Visuals');
    setText('#pin-all-grid-heading', state.lang === 'bn' ? 'সকল স্থাপত্য ও ইন্টেরিয়র দৃশ্য (গ্রিড ভিউ)' : 'All Architectural & Interior Visuals (Grid View)');
    setText('#pin-auto-indicator', state.lang === 'bn' ? 'অটো স্লাইড চলছে' : 'Auto Sliding');

    // Bind Expand Button to open Lightbox Modal
    const expandBtn = document.getElementById('pin-active-expand-btn');
    if (expandBtn) {
      expandBtn.onclick = () => {
        openSingleLightbox(activeItem.image, titleText);
      };
    }

    // Bind Favorite / Bookmark Button
    const favBtn = document.getElementById('pin-active-fav-btn');
    if (favBtn) {
      favBtn.onclick = () => {
        favBtn.classList.toggle('bg-gold-500');
        favBtn.classList.toggle('text-navy-950');
        favBtn.classList.toggle('text-gold-400');
        showContactToast(
          state.lang === 'bn' ? 'পছন্দের তালিকায় সংরক্ষিত হয়েছে' : 'Saved to favorites'
        );
      };
    }

    // 3. Update Slide Numbers Counter (01 / 10 or ০১ / ১০)
    const currentNum = state.pinActiveIndex + 1;
    const totalNum = filtered.length;
    const pad = (n) => n < 10 ? '0' + n : '' + n;
    const currStr = state.lang === 'bn' ? toBengaliNumerals(pad(currentNum)) : pad(currentNum);
    const totStr = state.lang === 'bn' ? toBengaliNumerals(pad(totalNum)) : pad(totalNum);

    setText('#pin-counter-current', currStr);
    setText('#pin-counter-total', totStr);

    // 4. Render or Smoothly Update Right Sliding Queue of Vertical Cards
    const track = document.getElementById('pin-cards-track');
    if (track) {
      const existingCards = track.querySelectorAll('.pin-card-item');
      if (rebuildTrack || existingCards.length !== filtered.length) {
        track.innerHTML = filtered.map((item, idx) => {
          const isActive = idx === state.pinActiveIndex;
          const itemCat = state.lang === 'bn' 
            ? (catMap[item.category] || 'ভিউ') 
            : ((catMap[item.category] || item.category || 'VIEW')).toUpperCase();
          const itemTitle = state.lang === 'bn' ? (item.titleBn || item.title) : item.title;

          return `
            <div 
              class="pin-card-item w-40 sm:w-52 lg:w-56 h-60 sm:h-76 lg:h-84 ${isActive ? 'active-card' : 'opacity-80 hover:opacity-100'} group" 
              data-index="${idx}"
              title="${itemTitle}"
            >
              <img 
                src="${item.image}" 
                alt="${item.title}" 
                loading="lazy" 
                class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none"></div>

              <!-- Top Pill on Card -->
              <div class="absolute top-3 left-3 z-10">
                <span class="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-gold-300 border border-gold-500/30">
                  ${itemCat}
                </span>
              </div>

              <!-- Expand Lightbox Icon -->
              <button 
                class="card-zoom-btn absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-black/60 backdrop-blur-md text-white/90 hover:bg-gold-500 hover:text-navy-950 flex items-center justify-center transition-all shadow-md cursor-pointer"
                data-img="${item.image}"
                data-caption="${itemTitle}"
                title="Zoom"
              >
                <i class="fa-solid fa-expand text-[10px]"></i>
              </button>

              <!-- Card Bottom Info -->
              <div class="absolute bottom-3.5 left-3.5 right-3.5 z-10 pointer-events-none">
                <span class="text-[10px] font-semibold text-gold-400 block mb-0.5 tracking-wider">— ${itemCat}</span>
                <h5 class="text-xs sm:text-sm font-serif font-bold text-white uppercase tracking-tight leading-snug line-clamp-2 drop-shadow group-hover:text-gold-300 transition-colors">
                  ${itemTitle}
                </h5>
              </div>
            </div>
          `;
        }).join('');

        // Attach Card Click Handlers
        track.querySelectorAll('.pin-card-item').forEach(card => {
          card.addEventListener('click', (e) => {
            if (e.target.closest('.card-zoom-btn')) {
              const zoomBtn = e.target.closest('.card-zoom-btn');
              openSingleLightbox(zoomBtn.getAttribute('data-img'), zoomBtn.getAttribute('data-caption'));
              return;
            }
            const idx = parseInt(card.getAttribute('data-index'), 10);
            if (!isNaN(idx) && idx !== state.pinActiveIndex) {
              state.pinActiveIndex = idx;
              renderGallery(false);
              restartPinAutoSlide();
            }
          });
        });
      } else {
        // High-performance active class toggle without DOM destruction
        existingCards.forEach((card, idx) => {
          if (idx === state.pinActiveIndex) {
            card.classList.add('active-card');
            card.classList.remove('opacity-80');
            card.classList.add('opacity-100');
          } else {
            card.classList.remove('active-card');
            card.classList.remove('opacity-100');
            card.classList.add('opacity-80');
          }
        });
      }

      // Smooth horizontal scroll to center active card
      const activeCardEl = track.querySelector(`.pin-card-item[data-index="${state.pinActiveIndex}"]`);
      if (activeCardEl) {
        const trackCenter = track.clientWidth / 2;
        const cardCenter = activeCardEl.offsetLeft + (activeCardEl.clientWidth / 2);
        const targetScroll = cardCenter - trackCenter;
        track.scrollTo({ left: Math.max(0, targetScroll), behavior: 'smooth' });
      }
    }

    // 5. Trigger Progress Line Animation
    animatePinProgressBar();

    // 6. Secondary Grid View (Toggled by "সকল দৃশ্য একসাথে দেখুন")
    const gridEl = document.getElementById('gallery-grid');
    if (gridEl && (rebuildTrack || !gridEl.children || gridEl.children.length === 0)) {
      gridEl.innerHTML = filtered.map((item, idx) => {
        const itemTitle = state.lang === 'bn' ? (item.titleBn || item.title) : item.title;
        const itemCat = state.lang === 'bn' 
          ? (catMap[item.category] || 'ভিউ') 
          : ((catMap[item.category] || item.category || 'VIEW')).toUpperCase();
        return `
          <div class="group relative rounded-2xl overflow-hidden glass-card border theme-border shadow-lg cursor-pointer h-48 sm:h-56" data-img="${item.image}" data-caption="${itemTitle}">
            <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500" loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
            <div class="absolute top-2.5 left-2.5">
              <span class="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-black/60 text-gold-300 border border-gold-500/30">
                ${itemCat}
              </span>
            </div>
            <div class="absolute bottom-2.5 left-2.5 right-2.5">
              <h5 class="text-xs font-serif font-bold text-white line-clamp-1">${itemTitle}</h5>
            </div>
          </div>
        `;
      }).join('');

      gridEl.querySelectorAll('.glass-card').forEach(card => {
        card.addEventListener('click', () => {
          openSingleLightbox(card.getAttribute('data-img'), card.getAttribute('data-caption'));
        });
      });
    }

    // Refresh GSAP triggers if available
    if (window.DreamCityAnimations && typeof window.DreamCityAnimations.refreshScrollTriggers === 'function') {
      window.DreamCityAnimations.refreshScrollTriggers();
    }
  }

  // Render Verified Legal Records Table
  function renderLegalRecords() {
    if (!el.legalTableBody) return;
    const t = window.SITE_DATA[state.lang].documents;
    el.legalTableBody.innerHTML = t.records.map((rec, idx) => `
      <tr class="border-b theme-border hover:bg-white/[0.02] transition-colors">
        <td class="py-4 px-4 font-semibold text-xs sm:text-sm theme-text-primary whitespace-nowrap align-top w-1/4">
          <span class="inline-flex items-center gap-2">
            <i class="fa-solid fa-stamp text-gold-400 text-xs"></i>
            <span>${state.lang === 'bn' ? rec.keyBn : rec.key}</span>
          </span>
        </td>
        <td class="py-4 px-4 text-xs sm:text-sm theme-text-secondary leading-relaxed align-top">
          ${state.lang === 'bn' ? rec.valBn : rec.valEn}
        </td>
        <td class="py-4 px-4 align-top text-right whitespace-nowrap">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <i class="fa-solid fa-shield-check text-[10px]"></i>
            <span>${state.lang === 'bn' ? '১০০% যাচাইকৃত' : '100% Verified'}</span>
          </span>
        </td>
      </tr>
    `).join('');
  }

  // Render Pricing Dynamic Elements (Pure BDT)
  function renderPricing() {
    const t = window.SITE_DATA[state.lang].pricing;
    setText('#price-land-amount', t.landShareAmount);
    setText('#price-construction-amount', t.constructionAmount);
    setText('#price-total-amount', t.totalCostAmount);
    setText('#hero-spec-land', state.lang === 'bn' ? '১৭,৫০,০০০/-' : '৳17,50,000');
    setText('#hero-spec-construction', state.lang === 'bn' ? '২০,০০,০০০/-' : '৳20,00,000');
    setText('#hero-spec-total', state.lang === 'bn' ? '৩৭,৫০,০০০/-' : '৳37,50,000');
  }

  // Lightbox Handlers
  function openProspectusLightbox(index) {
    state.lightboxIndex = index;
    state.lightboxZoom = 1;
    updateLightboxUI();
    if (el.lightboxModal) {
      el.lightboxModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  }

  function openSingleLightbox(src, caption) {
    state.lightboxItems = [{ src, title: caption, desc: '', pageNum: '1' }];
    state.lightboxIndex = 0;
    state.lightboxZoom = 1;
    updateLightboxUI();
    if (el.lightboxModal) {
      el.lightboxModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    if (el.lightboxModal) {
      el.lightboxModal.classList.add('hidden');
      document.body.style.overflow = '';
      state.lightboxZoom = 1;
    }
  }

  function updateLightboxUI() {
    if (!state.lightboxItems.length) return;
    const item = state.lightboxItems[state.lightboxIndex];
    if (el.lightboxImg) {
      el.lightboxImg.src = item.src;
      el.lightboxImg.style.transform = `scale(${state.lightboxZoom})`;
    }
    if (el.lightboxCaption) {
      el.lightboxCaption.innerText = item.title;
    }
    if (el.lightboxCounter) {
      const total = state.lightboxItems.length;
      el.lightboxCounter.innerText = state.lang === 'bn'
        ? `${toBengaliNumerals(state.lightboxIndex + 1)} / ${toBengaliNumerals(total)}`
        : `${state.lightboxIndex + 1} / ${total}`;
    }
  }

  function nextLightbox() {
    if (!state.lightboxItems.length) return;
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
    state.lightboxZoom = 1;
    updateLightboxUI();
  }

  function prevLightbox() {
    if (!state.lightboxItems.length) return;
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
    state.lightboxZoom = 1;
    updateLightboxUI();
  }

  function zoomInLightbox() {
    state.lightboxZoom = Math.min(3, state.lightboxZoom + 0.35);
    if (el.lightboxImg) el.lightboxImg.style.transform = `scale(${state.lightboxZoom})`;
  }

  function zoomOutLightbox() {
    state.lightboxZoom = Math.max(0.7, state.lightboxZoom - 0.35);
    if (el.lightboxImg) el.lightboxImg.style.transform = `scale(${state.lightboxZoom})`;
  }

  function resetZoomLightbox() {
    state.lightboxZoom = 1;
    if (el.lightboxImg) el.lightboxImg.style.transform = `scale(1)`;
  }

  // Calculator Simulator
  function updateCalculator() {
    const tenureMonths = parseInt(el.calcTenureSlider ? el.calcTenureSlider.value : state.calcTenureMonths, 10);
    state.calcTenureMonths = tenureMonths;

    const tenureLabel = document.getElementById('calc-display-tenure');
    if (tenureLabel) {
      tenureLabel.innerText = state.lang === 'bn'
        ? `${toBengaliNumerals(tenureMonths)} মাস (${toBengaliNumerals((tenureMonths / 12).toFixed(1))} বছর)`
        : `${tenureMonths} Months (${(tenureMonths / 12).toFixed(1)} Yrs)`;
    }

    const monthlyBdt = Math.round(state.calcConstruction / tenureMonths);
    if (el.calcMonthlyDisplay) {
      const str = `৳${monthlyBdt.toLocaleString('en-US')}`;
      el.calcMonthlyDisplay.innerText = state.lang === 'bn' ? toBengaliNumerals(str) : str;
    }
  }

  function openCalculator() {
    if (el.calcModal) {
      el.calcModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      updateCalculator();
    }
  }

  function closeCalculator() {
    if (el.calcModal) {
      el.calcModal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  // Master Language Switcher Engine
  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem('annoors_lang', lang);

    const htmlElem = el.html || document.documentElement;
    const bodyElem = el.body || document.body;
    if (htmlElem) htmlElem.setAttribute('lang', lang);
    if (bodyElem && bodyElem.classList && typeof bodyElem.classList.toggle === 'function') {
      bodyElem.classList.toggle('lang-bn', lang === 'bn');
    }

    const enIndicator = document.getElementById('lang-indicator-en');
    const bnIndicator = document.getElementById('lang-indicator-bn');

    if (lang === 'en') {
      if (enIndicator) enIndicator.className = 'font-bold text-gold-400';
      if (bnIndicator) bnIndicator.className = 'opacity-60 theme-text-secondary';
    } else {
      if (enIndicator) enIndicator.className = 'opacity-60 theme-text-secondary';
      if (bnIndicator) bnIndicator.className = 'font-bold text-gold-400';
    }

    const t = window.SITE_DATA[lang];
    if (!t) return;

    // Guaranteed visibility for all section titles, badges, and headers across languages
    document.querySelectorAll('h1, h2, h3, h4, .pill-badge, [id$="-title"], [id$="-tag"], [id$="-subtitle"]').forEach(elem => {
      elem.style.opacity = '1';
      elem.style.visibility = 'visible';
    });

    // Document Titles & Meta
    document.title = t.meta.siteTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.meta.siteDescription);

    // Topbar
    setText('#topbar-address', t.topbar.address);
    setText('#topbar-timeline', t.topbar.timeline);
    setText('#topbar-savings-badge', t.topbar.savingsBadge);
    setText('#topbar-cta', t.topbar.cta);
    updateRateNotice();

    // Nav Links (Desktop & Mobile)
    setText('#nav-home', t.nav.home);
    setText('#nav-overview', t.nav.overview);
    setText('#nav-safety', t.nav.safety);
    setText('#nav-specs', t.nav.specs);
    setText('#nav-pricing', t.nav.pricing);
    setText('#nav-documents', t.nav.documents);
    setText('#nav-contact', t.nav.contact);
    setText('#nav-book-share-btn', t.nav.bookShare);
    setText('#nav-calc-label', t.nav.calcNavLabel);

    setText('#mobile-nav-home', t.nav.home);
    setText('#mobile-nav-overview', t.nav.overview);
    setText('#mobile-nav-safety', t.nav.safety);
    setText('#mobile-nav-specs', t.nav.specs);
    setText('#mobile-nav-pricing', t.nav.pricing);
    setText('#mobile-nav-documents', t.nav.documents);
    setText('#mobile-nav-contact', t.nav.contact);
    setText('#mobile-book-share-btn', t.nav.bookShare);
    setText('#mobile-calc-nav-label', t.nav.calcNavLabel);

    // Hero Section
    setText('#hero-badge-text', t.hero.badge);
    setText('#hero-title-line-1', t.hero.titleLine1);
    setText('#hero-title-line-2', t.hero.titleLine2);
    setText('#hero-subtitle', t.hero.subtitle);

    if (t.hero.trustBadges) {
      setText('#hero-pillar-1', t.hero.trustBadges[0]);
      setText('#hero-pillar-2', t.hero.trustBadges[1]);
      setText('#hero-pillar-3', t.hero.trustBadges[2]);
    }

    setText('#hero-cta-primary span', t.hero.ctaPrimary);
    setText('#hero-cta-secondary span', t.hero.ctaSecondary);
    setText('#hero-cta-tertiary span', lang === 'bn' ? 'জমির দলিল ও রেকর্ড' : 'Land Records');

    // Overview Section
    setText('#overview-tag', t.overview.tag);
    setText('#overview-title', t.overview.title);
    setText('#overview-subtitle', t.overview.subtitle);
    setText('#overview-p1', t.overview.p1);
    setText('#overview-p2', t.overview.p2);
    setText('#overview-quote', t.overview.quote);
    setText('#overview-badge-title', t.overview.badgeTitle);
    setText('#overview-location-highlight', t.overview.locationHighlight);

    if (t.overview.counters) {
      setText('#stat-val-1', lang === 'bn' ? toBengaliNumerals(t.overview.counters[0].value) : t.overview.counters[0].value);
      setText('#stat-label-1', lang === 'bn' ? t.overview.counters[0].bnLabel : t.overview.counters[0].label);
      setText('#stat-val-2', lang === 'bn' ? `৳${toBengaliNumerals(t.overview.counters[1].value)}` : `৳${t.overview.counters[1].value}`);
      setText('#stat-label-2', lang === 'bn' ? t.overview.counters[1].bnLabel : t.overview.counters[1].label);
      setText('#stat-val-3', lang === 'bn' ? `৳${toBengaliNumerals(t.overview.counters[2].value)}` : `৳${t.overview.counters[2].value}`);
      setText('#stat-label-3', lang === 'bn' ? t.overview.counters[2].bnLabel : t.overview.counters[2].label);
      setText('#stat-val-4', lang === 'bn' ? toBengaliNumerals(t.overview.counters[3].value) : t.overview.counters[3].value);
      setText('#stat-label-4', lang === 'bn' ? t.overview.counters[3].bnLabel : t.overview.counters[3].label);
    }

    // Safety Section
    setText('#safety-tag', t.safety.tag);
    setText('#safety-title', t.safety.title);
    setText('#safety-subtitle', t.safety.subtitle);
    setText('#safety-scroll-hint', lang === 'bn' ? 'স্ক্রোল করুন' : 'Scroll to view');
    renderSafety();

    // Specs & Floorplan Section
    setText('#specs-tag', t.specs.tag);
    setText('#specs-title', t.specs.title);
    setText('#specs-subtitle', t.specs.subtitle);
    setText('#specs-roads-title', t.specs.roadsInfo.title);
    setText('#specs-roads-desc', t.specs.roadsInfo.desc);
    setText('#specs-station-distance', t.specs.roadsInfo.stationDistance);
    renderSpecs();

    setText('#floorplan-tag', t.floorplan.tag);
    setText('#floorplan-title', t.floorplan.title);
    setText('#floorplan-subtitle', t.floorplan.subtitle);
    setText('#floorplan-road1-label', t.floorplan.road1);
    setText('#floorplan-road2-label', t.floorplan.road2);
    setText('#floorplan-quote', t.floorplan.quote);
    setText('#floorplan-zoom-btn-text', t.floorplan.clickToZoom);

    // Gallery Showcase
    setText('#gallery-tag', t.gallery.tag);
    setText('#gallery-title', t.gallery.title);
    setText('#gallery-subtitle', t.gallery.subtitle);
    setText('#tab-vis-all', t.gallery.tabs.all);
    setText('#tab-vis-exterior', t.gallery.tabs.exterior);
    setText('#tab-vis-interiors', t.gallery.tabs.interiors);
    setText('#tab-vis-parking', t.gallery.tabs.parking);
    setText('#tab-vis-floorplan', t.gallery.tabs.floorplan);
    setText('#tab-vis-documents', t.gallery.tabs.documents);
    renderGallery(true);
    restartPinAutoSlide();

    // Pricing & Installment Schedule
    setText('#pricing-tag', t.pricing.tag);
    setText('#pricing-title', t.pricing.title);
    setText('#pricing-subtitle', t.pricing.subtitle);
    setText('#price-land-title', t.pricing.landShareTitle);
    setText('#price-land-note', t.pricing.landShareNote);
    setText('#price-construction-title', t.pricing.constructionTitle);
    setText('#price-construction-note', t.pricing.constructionNote);
    setText('#price-total-title', t.pricing.totalCostTitle);
    setText('#price-savings-badge', t.pricing.savingsBadge);
    setText('#price-savings-note', t.pricing.savingsNote);
    setText('#timeline-title', t.pricing.timeline.title);
    setText('#timeline-start-label', t.pricing.timeline.startLabel);
    setText('#timeline-start-year', lang === 'bn' ? toBengaliNumerals(t.pricing.timeline.startYear) : t.pricing.timeline.startYear);
    setText('#timeline-end-label', t.pricing.timeline.endLabel);
    setText('#timeline-end-year', lang === 'bn' ? toBengaliNumerals(t.pricing.timeline.endYear) : t.pricing.timeline.endYear);
    setText('#timeline-duration', t.pricing.timeline.duration);
    renderPricing();

    // Legal Documents Table
    setText('#documents-tag', t.documents.tag);
    setText('#documents-title', t.documents.title);
    setText('#documents-subtitle', t.documents.subtitle);
    setText('#th-legal-field', t.documents.tableHeaders.field);
    setText('#th-legal-details', t.documents.tableHeaders.details);
    setText('#th-legal-status', t.documents.tableHeaders.status);
    setText('#documents-notice', t.documents.notice);
    renderLegalRecords();

    // Special Offer Modal (If present in translations)
    if (t.offer) {
      setText('#offer-badge-text', t.offer.badge);
      setText('#offer-title', t.offer.title);
      setText('#offer-subtitle', t.offer.subtitle);
      setText('#offer-point-1-title', t.offer.point1Title);
      setText('#offer-point-1-desc', t.offer.point1Desc);
      setText('#offer-point-2-title', t.offer.point2Title);
      setText('#offer-point-2-desc', t.offer.point2Desc);
      setText('#offer-point-3-title', t.offer.point3Title);
      setText('#offer-point-3-desc', t.offer.point3Desc);
      setText('#offer-call-btn span', t.offer.callBtn);
      setText('#offer-dismiss-btn', t.offer.dismiss);
    }

    // Contact & Office Section (Guaranteed Title Visibility)
    setText('#contact-tag', t.contact.tag);
    setText('#contact-title', t.contact.title);
    setText('#contact-subtitle', t.contact.subtitle);
    
    // Explicit visibility guarantee for Contact title
    const contactTitleElem = document.getElementById('contact-title');
    if (contactTitleElem) {
      contactTitleElem.style.opacity = '1';
      contactTitleElem.style.visibility = 'visible';
    }

    setText('#form-interest-label', t.contact.form.interestLabel);
    setText('#form-name-label', t.contact.form.fullName);
    setText('#form-phone-label', t.contact.form.phone);
    setText('#form-email-label', t.contact.form.email);
    setText('#form-payment-label', t.contact.form.paymentPlan);
    setText('#form-msg-label', t.contact.form.message);
    setText('#form-submit-text', t.contact.form.submitBtn);

    const nameInput = document.getElementById('contact-name');
    if (nameInput) nameInput.setAttribute('placeholder', t.contact.form.fullNamePlaceholder);
    const phoneInput = document.getElementById('contact-phone');
    if (phoneInput) phoneInput.setAttribute('placeholder', t.contact.form.phonePlaceholder);
    const emailInput = document.getElementById('contact-email');
    if (emailInput) emailInput.setAttribute('placeholder', t.contact.form.emailPlaceholder);
    const msgInput = document.getElementById('contact-notes');
    if (msgInput) msgInput.setAttribute('placeholder', t.contact.form.messagePlaceholder);

    // Office Details (Located at t.contact.office or t.office)
    const officeData = (t.contact && t.contact.office) ? t.contact.office : (t.office || {});
    setText('#office-company', officeData.company);
    setText('#office-company-name', officeData.company);
    setText('#office-tagline', officeData.tagline);
    setText('#office-addr-title', officeData.addressLabel);
    setText('#office-address-label', officeData.addressLabel);
    setText('#office-addr-1', officeData.addressLine1);
    setText('#office-address-1', officeData.addressLine1);
    setText('#office-addr-2', officeData.addressLine2);
    setText('#office-address-2', officeData.addressLine2);
    setText('#office-phone-title', officeData.phoneLabel);
    setText('#office-phone-label', officeData.phoneLabel);
    setText('#office-hours-title', officeData.hoursLabel);
    setText('#office-hours-label', officeData.hoursLabel);
    setText('#office-hours-val', officeData.hours);
    setText('#office-location-tip', officeData.locationTip);

    // Footer
    setText('#footer-company', t.footer.companyName);
    setText('#footer-company-name', t.footer.companyName);
    setText('#footer-tagline', t.footer.tagline);
    setText('#footer-tagline-text', t.footer.tagline);
    setText('#footer-bio', t.footer.bio);
    setText('#footer-legal-title', t.footer.legalNoticeTitle);
    setText('#footer-legal-text', t.footer.legalNoticeText);
    setText('#footer-hotlines', t.footer.hotlines);
    setText('#footer-copyright', t.footer.copyright);
    setText('#footer-address', t.footer.address);

    // Update Theme Label based on current language
    applyTheme(state.theme);
    updateCalculator();
  }

  // Toggle Language
  function toggleLanguage() {
    applyLanguage(state.lang === 'bn' ? 'en' : 'bn');
  }

  // Hero Background Smooth Auto Crossfade Carousel
  function initHeroCarousel() {
    const layer1 = document.getElementById('hero-bg-layer-1');
    const layer2 = document.getElementById('hero-bg-layer-2');
    if (!layer1 || !layer2) return;

    const slides = [
      'public/images/dream-city/islamic_villa_night.jpg',
      'public/images/dream-city/islamic_villa_sunset.jpg',
      'public/images/dream-city/floor_plan_3d.jpg',
      'public/images/dream-city/islamic_villa_mashrabiya.webp'
    ];

    let currentSlide = 0;
    let activeLayer = 1;

    setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      const nextUrl = slides[currentSlide];

      if (activeLayer === 1) {
        layer2.src = nextUrl;
        layer2.onload = () => {
          layer2.style.opacity = '1';
          layer1.style.opacity = '0';
          activeLayer = 2;
        };
      } else {
        layer1.src = nextUrl;
        layer1.onload = () => {
          layer1.style.opacity = '1';
          layer2.style.opacity = '0';
          activeLayer = 1;
        };
      }
    }, 3800);
  }

  // Pinterest Cards Opening Slider Navigation & Controls
  function initPinGalleryControls() {
    const prevBtn = document.getElementById('pin-nav-prev');
    const nextBtn = document.getElementById('pin-nav-next');
    const toggleGridBtn = document.getElementById('pin-toggle-all-view');
    const closeGridBtn = document.getElementById('pin-close-grid-btn');
    const gridContainer = document.getElementById('pin-all-grid-container');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevPinSlide();
        restartPinAutoSlide();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextPinSlide();
        restartPinAutoSlide();
      });
    }

    if (toggleGridBtn && gridContainer) {
      toggleGridBtn.addEventListener('click', () => {
        gridContainer.classList.toggle('hidden');
        if (!gridContainer.classList.contains('hidden')) {
          gridContainer.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    if (closeGridBtn && gridContainer) {
      closeGridBtn.addEventListener('click', () => {
        gridContainer.classList.add('hidden');
      });
    }

    // Only pause when hovering directly over control buttons, keeping auto-slide smooth & continuous
    const pauseElements = [prevBtn, nextBtn, toggleGridBtn];
    pauseElements.forEach(btn => {
      if (btn) {
        btn.addEventListener('mouseenter', () => { state.isPinHovered = true; });
        btn.addEventListener('mouseleave', () => { state.isPinHovered = false; });
      }
    });

    // Pause on hidden tab, resume on visible tab
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (state.pinTimer) clearInterval(state.pinTimer);
      } else {
        restartPinAutoSlide();
      }
    });

    // Start auto slide immediately
    restartPinAutoSlide();
  }

  // Gallery Filter Tabs
  function initGalleryFilters() {
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('bg-gold-500', 'text-navy-950', 'active', 'shadow-sm');
          b.classList.add('bg-white/5', 'theme-text-secondary', 'border', 'theme-border');
        });
        btn.classList.add('bg-gold-500', 'text-navy-950', 'active', 'shadow-sm');
        btn.classList.remove('bg-white/5', 'theme-text-secondary', 'border', 'theme-border');

        state.activeFilter = btn.getAttribute('data-filter') || 'all';
        state.pinActiveIndex = 0; // Reset to first card of selected category
        renderGallery(true);
        restartPinAutoSlide();
      });
    });
  }

  // Contact / Share Booking Form Handler
  function initContactForm() {
    if (!el.contactForm) return;
    el.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = window.SITE_DATA[state.lang].contact.form;
      const submitBtn = el.contactForm.querySelector('button[type="submit"]');
      const submitText = document.getElementById('form-submit-text');

      if (submitText) submitText.innerText = t.submitting;
      if (submitBtn) submitBtn.disabled = true;

      setTimeout(() => {
        if (submitText) submitText.innerText = t.submitBtn;
        if (submitBtn) submitBtn.disabled = false;
        el.contactForm.reset();

        // Show Toast
        if (el.contactToast) {
          const msgEl = document.getElementById('toast-msg');
          if (msgEl) msgEl.innerText = t.successMsg;
          el.contactToast.classList.remove('hidden');
          setTimeout(() => {
            el.contactToast.classList.add('hidden');
          }, 6000);
        }
      }, 900);
    });
  }

  // Mobile Drawer Navigation
  function initMobileDrawer() {
    if (el.mobileMenuBtn && el.mobileNavDrawer) {
      el.mobileMenuBtn.addEventListener('click', () => {
        el.mobileNavDrawer.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });
    }
    if (el.mobileMenuClose && el.mobileNavDrawer) {
      el.mobileMenuClose.addEventListener('click', () => {
        el.mobileNavDrawer.classList.add('hidden');
        document.body.style.overflow = '';
      });
    }
    // Close on clicking mobile link
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (el.mobileNavDrawer) el.mobileNavDrawer.classList.add('hidden');
        document.body.style.overflow = '';
      });
    });
  }

  // Circular Scroll Indicator
  function initCircularScroll() {
    const scrollWidget = document.getElementById('circular-scroll-indicator');
    const scrollCircle = document.getElementById('circular-scroll-circle');
    const scrollPct = document.getElementById('circular-scroll-percent');
    if (!scrollWidget || !scrollCircle || !scrollPct) return;

    const circumference = 2 * Math.PI * 45;
    scrollCircle.style.strokeDasharray = `${circumference}`;
    scrollCircle.style.strokeDashoffset = `${circumference}`;

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      const offset = circumference - (progress * circumference);
      scrollCircle.style.strokeDashoffset = offset;
      const pct = Math.round(progress * 100);
      scrollPct.innerText = `${pct}%`;

      if (scrollTop > 250) {
        scrollWidget.classList.add('visible');
      } else {
        scrollWidget.classList.remove('visible');
      }
    });

    scrollWidget.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Event Listeners Setup
  function initEvents() {
    // Language Toggle
    if (el.langBtn) el.langBtn.addEventListener('click', toggleLanguage);
    const mobileLangBtn = document.getElementById('mobile-lang-toggle-btn');
    if (mobileLangBtn) mobileLangBtn.addEventListener('click', toggleLanguage);

    // Theme Toggle
    if (el.themeBtn) el.themeBtn.addEventListener('click', toggleTheme);

    // Lightbox Controls
    if (el.lightboxClose) el.lightboxClose.addEventListener('click', closeLightbox);
    if (el.lightboxNext) el.lightboxNext.addEventListener('click', nextLightbox);
    if (el.lightboxPrev) el.lightboxPrev.addEventListener('click', prevLightbox);
    if (el.lightboxZoomIn) el.lightboxZoomIn.addEventListener('click', zoomInLightbox);
    if (el.lightboxZoomOut) el.lightboxZoomOut.addEventListener('click', zoomOutLightbox);
    if (el.lightboxReset) el.lightboxReset.addEventListener('click', resetZoomLightbox);

    // Lightbox Backdrop Click to close
    const lightboxBackdrop = document.getElementById('lightbox-backdrop');
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

    // Keyboard navigation for lightbox
    window.addEventListener('keydown', (e) => {
      if (el.lightboxModal && !el.lightboxModal.classList.contains('hidden')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextLightbox();
        if (e.key === 'ArrowLeft') prevLightbox();
        if (e.key === '+' || e.key === '=') zoomInLightbox();
        if (e.key === '-') zoomOutLightbox();
      }
      if (el.calcModal && !el.calcModal.classList.contains('hidden')) {
        if (e.key === 'Escape') closeCalculator();
      }
    });

    // 3D Floor Plan direct zoom button (User's 3D Isometric Blueprint Model)
    const fpZoomBtn = document.getElementById('floorplan-zoom-btn');
    if (fpZoomBtn) {
      fpZoomBtn.addEventListener('click', () => {
        openSingleLightbox(
          'public/images/dream-city/floor_plan_3d.jpg',
          state.lang === 'bn' ? 'ত্রিমাত্রিক (3D) ফ্লোর প্ল্যান • ড্রিম সিটি' : 'Interactive 3D Isometric Master Floor Plan • Dream City'
        );
      });
    }

    initHeroCarousel();
    initGalleryFilters();
    initPinGalleryControls();
    initContactForm();
    initMobileDrawer();
    initCircularScroll();
    initSafetyScrollControls();

    // Expose lightbox & offer triggers globally
    window.openSingleLightbox = openSingleLightbox;
    window.openProspectusLightbox = openProspectusLightbox;
  }

  // Initialize Application (Wrapped in try-finally for 100% preloader resilience)
  function init() {
    try {
      applyTheme(state.theme);
      applyLanguage(state.lang);
      initEvents();
    } catch (err) {
      console.error("Dream City application init notice:", err);
    } finally {
      // Trigger GSAP entrance & Preloader dismiss via DreamCityAnimations
      if (window.DreamCityAnimations && typeof window.DreamCityAnimations.init === 'function') {
        window.DreamCityAnimations.init();
      } else {
        const p = document.getElementById('site-preloader');
        if (p) {
          p.style.opacity = '0';
          p.style.pointerEvents = 'none';
          setTimeout(() => { p.style.display = 'none'; }, 400);
        }
      }
    }
  }

  // DOM Content Loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
