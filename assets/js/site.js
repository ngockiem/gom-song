/* ==========================================================================
   Lớp Gió — shared site behaviour
   Loaded with `defer` on every page. Functions are attached to `window`
   because a few inline handlers (onclick) still call them by name.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------------------------------------------------------------
     Mobile navigation drawer
     --------------------------------------------------------------------- */
  function toggleMobileMenu(force) {
    var menu = document.getElementById('mobile-menu');
    var button = document.getElementById('mobile-menu-btn');
    if (!menu) return;

    var shouldOpen = typeof force === 'boolean' ? force : menu.classList.contains('hidden');

    menu.classList.toggle('hidden', !shouldOpen);
    menu.classList.toggle('flex', shouldOpen);
    if (button) button.setAttribute('aria-expanded', String(shouldOpen));
  }

  window.toggleMobileMenu = toggleMobileMenu;

  document.addEventListener('click', function (event) {
    if (event.target.closest('#mobile-menu a')) toggleMobileMenu(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;

    toggleMobileMenu(false);

    var modal = document.getElementById('booking-modal');
    if (modal && !modal.classList.contains('hidden')) closeBookingModal();
  });

  /* ---------------------------------------------------------------------
     Hero slideshow — slow cross-fade with an alternating Ken Burns zoom.
     Even slides drift 1.12 → 1, odd slides drift 1 → 1.12, so each hand-off
     lands on the same scale as the next slide starts from: no visible jump.
     --------------------------------------------------------------------- */
  var HERO_ZOOM = 1.12;
  var HERO_INTERVAL = 9000; // how long each photo stays on screen
  var HERO_FADE = 1800;     // cross-fade length

  function initHeroSlider() {
    var slider = document.querySelector('[data-hero-slider]');
    if (!slider) return;

    var slides = Array.prototype.slice.call(slider.querySelectorAll('.hero-slide'));
    if (slides.length < 2 || reduceMotion.matches) return;

    var current = 0;
    var step = 0; // activation counter — drives the alternating zoom direction
    var timer = null;

    function activate(index, zoomIn) {
      var el = slides[index];
      var from = zoomIn ? 1 : HERO_ZOOM;
      var to = zoomIn ? HERO_ZOOM : 1;

      // Jump to the start scale without animating, then release the transform
      // so it drifts slowly for the whole time the photo is on screen.
      el.style.transition = 'transform 0s linear, opacity ' + HERO_FADE + 'ms cubic-bezier(0.4, 0, 0.2, 1)';
      el.style.transform = 'scale(' + from + ')';
      void el.offsetWidth;

      el.style.transition =
        'transform ' + HERO_INTERVAL + 'ms linear, opacity ' + HERO_FADE + 'ms cubic-bezier(0.4, 0, 0.2, 1)';
      el.style.transform = 'scale(' + to + ')';
      el.classList.add('is-active');
      el.setAttribute('aria-hidden', 'false');
    }

    function show(nextIndex) {
      slides[current].classList.remove('is-active');
      slides[current].setAttribute('aria-hidden', 'true');

      current = nextIndex % slides.length;
      step += 1;
      // Alternating directions keep the hand-off seamless even when the
      // three photos wrap around: every slide starts where the last one ended.
      activate(current, step % 2 === 1);
    }

    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }

    function start() {
      stop();
      if (document.hidden) return;
      timer = window.setInterval(function () {
        show(current + 1);
      }, HERO_INTERVAL);
    }

    activate(0, false);

    document.addEventListener('visibilitychange', start);
    start();
  }

  /* ---------------------------------------------------------------------
     Booking modal (home page)
     --------------------------------------------------------------------- */
  function openBookingModal(className) {
    var modal = document.getElementById('booking-modal');

    // Pages without a modal send visitors straight to the inline form.
    if (!modal) {
      selectAndScrollToBooking(className);
      return;
    }

    var form = document.getElementById('booking-form');
    var success = document.getElementById('booking-success');
    var select = document.getElementById('class-select');

    if (className && select) select.value = className;
    if (form) form.classList.remove('hidden');
    if (success) {
      success.classList.add('hidden');
      success.classList.remove('flex');
    }

    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');

    var firstField = modal.querySelector('select, input, button');
    if (firstField) firstField.focus({ preventScroll: true });
  }

  function closeBookingModal() {
    var modal = document.getElementById('booking-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  function submitBooking(event) {
    event.preventDefault();

    var form = document.getElementById('booking-form');
    var success = document.getElementById('booking-success');
    var summary = document.getElementById('booking-summary');
    var className = document.getElementById('class-select').value;
    var session = document.getElementById('session-select').value;
    var guests = document.getElementById('guests-select').value;
    var name = document.getElementById('visitor-name').value;
    var phone = document.getElementById('visitor-phone').value;

    // Same sentence as the inline booking form on the curriculum page.
    if (summary) {
      summary.textContent = name + ' (' + phone + ') · ' + className + ' · ' + guests + ' · ' + session + ' tại Lớp Gió Đà Nẵng.';
    }
    if (form) form.classList.add('hidden');
    if (success) {
      success.classList.remove('hidden');
      success.classList.add('flex');
    }
  }

  function resetBookingModal() {
    var form = document.getElementById('booking-form');
    var success = document.getElementById('booking-success');
    if (!form || !success) return;

    form.reset();
    form.classList.remove('hidden');
    success.classList.add('hidden');
    success.classList.remove('flex');

    var firstField = form.querySelector('select, input');
    if (firstField) firstField.focus({ preventScroll: true });
  }

  window.openBookingModal = openBookingModal;
  window.closeBookingModal = closeBookingModal;
  window.submitBooking = submitBooking;
  window.resetBookingModal = resetBookingModal;

  /* ---------------------------------------------------------------------
     Testimonials — auto-sliding track (right to left, no controls)
     The cards live in the HTML; we clone them once so the loop is seamless.
     --------------------------------------------------------------------- */
  function initTestimonials() {
    var track = document.getElementById('testimonials-track');
    if (!track) return;

    var originals = Array.prototype.slice.call(track.children);
    if (!originals.length) return;

    originals.forEach(function (card) {
      var clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    var cards = Array.prototype.slice.call(track.children);
    var index = 0;
    var timer = null;
    var step = 0; // px between two cards (card width + gap)
    var STEP_MS = 1200; // length of one glide — long enough to read as motion
    var HOLD_MS = 3200; // rest between glides
    var EASE = 'cubic-bezier(0.33, 0, 0.15, 1)';

    function visibleCount() {
      if (window.matchMedia('(min-width: 1024px)').matches) return 3;
      if (window.matchMedia('(min-width: 768px)').matches) return 2;
      return 1;
    }

    // Geometry is measured on load + resize only, so each glide is a single
    // composited transform with no layout work in between (that was the jank).
    function measure() {
      var styles = window.getComputedStyle(track);
      var gap = parseFloat(styles.columnGap || styles.gap) || 0;
      var count = Math.min(visibleCount(), cards.length);
      var width = (track.clientWidth - gap * (count - 1)) / count;
      step = width + gap;
      cards.forEach(function (card) {
        card.style.width = width + 'px';
      });
    }

    function place(animate) {
      track.style.transition = animate ? 'transform ' + STEP_MS + 'ms ' + EASE : 'none';
      track.style.transform = 'translate3d(' + -index * step + 'px, 0, 0)';
    }

    function advance() {
      index += 1;
      place(true);
    }

    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }

    function start() {
      stop();
      if (reduceMotion.matches) return;
      timer = window.setInterval(advance, HOLD_MS + STEP_MS);
    }

    track.addEventListener('transitionend', function (event) {
      if (event.propertyName !== 'transform' || index < originals.length) return;
      // The clone of the first card now sits exactly where card 1 started,
      // so rewinding without animation is invisible and the loop never jumps.
      index = 0;
      place(false);
      void track.offsetWidth;
    });

    measure();
    place(false);
    start();

    window.addEventListener('resize', function () {
      measure();
      place(false);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });

    reduceMotion.addEventListener('change', function () {
      if (reduceMotion.matches) {
        stop();
        index = 0;
        paint(false);
      } else {
        start();
      }
    });
  }

  /* ---------------------------------------------------------------------
     Curriculum filters
     --------------------------------------------------------------------- */
  function filterClasses(category, button) {
    var cards = document.querySelectorAll('#curriculum-grid .program-card');
    Array.prototype.forEach.call(cards, function (card) {
      var matches = category === 'all' || card.getAttribute('data-category') === category;
      card.classList.toggle('hidden', !matches);
    });

    var pills = document.querySelectorAll('.filter-pill');
    Array.prototype.forEach.call(pills, function (pill) {
      var isActive = pill === button;
      pill.classList.toggle('bg-primary', isActive);
      pill.classList.toggle('text-on-primary', isActive);
      pill.classList.toggle('bg-surface-container-low', !isActive);
      pill.classList.toggle('text-on-surface-variant', !isActive);
      pill.classList.toggle('border', !isActive);
      pill.classList.toggle('border-outline-variant/60', !isActive);
      // The resting pill turns primary on hover; an active pill is already navy,
      // so that hover rule would paint primary text on a primary background.
      pill.classList.toggle('hover:text-primary', !isActive);
      pill.setAttribute('aria-pressed', String(isActive));
    });
  }

  window.filterClasses = filterClasses;

  /* ---------------------------------------------------------------------
     Inline booking (curriculum page)
     --------------------------------------------------------------------- */
  function syncSelectedClassSummary() {
    var select = document.getElementById('inline-class-select');
    var priceEl = document.getElementById('inline-selected-price');
    var summaryEl = document.getElementById('inline-selected-summary');
    if (!select || !priceEl || !summaryEl) return;

    var option = select.options[select.selectedIndex];
    priceEl.textContent = option.getAttribute('data-price') || '';
    summaryEl.textContent = option.value + ' · ' + (option.getAttribute('data-duration') || '');
  }

  function selectAndScrollToBooking(className) {
    var select = document.getElementById('inline-class-select');
    var form = document.getElementById('inline-booking-form');
    var success = document.getElementById('inline-booking-success');

    if (select && className) {
      select.value = className;
      syncSelectedClassSummary();
    }
    if (form) form.classList.remove('hidden');
    if (success) {
      success.classList.add('hidden');
      success.classList.remove('flex');
    }

    var section = document.getElementById('dat-lop');
    if (section) section.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
  }

  function submitInlineBooking(event) {
    event.preventDefault();

    var form = document.getElementById('inline-booking-form');
    var success = document.getElementById('inline-booking-success');
    var summary = document.getElementById('inline-booking-summary');
    var className = document.getElementById('inline-class-select').value;
    var session = document.getElementById('inline-session-select').value;
    var guests = document.getElementById('inline-guests-select').value;
    var name = document.getElementById('inline-visitor-name').value;
    var phone = document.getElementById('inline-visitor-phone').value;

    if (summary) {
      summary.textContent = name + ' (' + phone + ') · ' + className + ' · ' + guests + ' · ' + session + ' tại Lớp Gió Đà Nẵng.';
    }
    if (form) form.classList.add('hidden');
    if (success) {
      success.classList.remove('hidden');
      success.classList.add('flex');
    }
  }

  function resetInlineBooking() {
    var form = document.getElementById('inline-booking-form');
    var success = document.getElementById('inline-booking-success');
    if (!form || !success) return;

    form.reset();
    syncSelectedClassSummary();
    form.classList.remove('hidden');
    success.classList.add('hidden');
    success.classList.remove('flex');
  }

  window.syncSelectedClassSummary = syncSelectedClassSummary;
  window.selectAndScrollToBooking = selectAndScrollToBooking;
  window.submitInlineBooking = submitInlineBooking;
  window.resetInlineBooking = resetInlineBooking;

  /* ---------------------------------------------------------------------
     Directions panel (about page)
     --------------------------------------------------------------------- */
  function toggleDirectionsPanel(button) {
    var panel = document.getElementById('directions-panel');
    if (!panel) return;

    var isOpening = panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !isOpening);
    panel.classList.toggle('flex', isOpening);
    if (button) button.setAttribute('aria-expanded', String(isOpening));
  }

  window.toggleDirectionsPanel = toggleDirectionsPanel;

  /* ---------------------------------------------------------------------
     FAQ accordion — animated open/close (Lớp học page only)
     --------------------------------------------------------------------- */
  function initFAQ() {
    var items = document.querySelectorAll('#lich-hoc details');
    if (!items.length) return;

    items.forEach(function (details) {
      var summary = details.querySelector('summary');
      var panel = details.querySelector('.faq-panel');
      if (!summary || !panel) return;

      details.classList.toggle('is-open', details.open);
      var animation = null;

      summary.addEventListener('click', function (event) {
        event.preventDefault();
        if (animation) {
          animation.cancel();
          animation = null;
        }

        var opening = !details.classList.contains('is-open');
        details.classList.toggle('is-open', opening);

        if (reduceMotion.matches) {
          details.open = opening;
          panel.style.height = '';
          return;
        }

        if (opening) {
          details.open = true;
          var target = panel.scrollHeight;
          animation = panel.animate(
            [{ height: '0px', opacity: 0 }, { height: target + 'px', opacity: 1 }],
            { duration: 300, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
          );
          animation.onfinish = function () {
            panel.style.height = 'auto';
            animation = null;
          };
        } else {
          var start = panel.scrollHeight;
          animation = panel.animate(
            [{ height: start + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
            { duration: 240, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
          );
          animation.onfinish = function () {
            panel.style.height = '0px';
            details.open = false;
            panel.style.height = '';
            animation = null;
          };
        }
      });
    });
  }

  /* ---------------------------------------------------------------------
     Boot
     --------------------------------------------------------------------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initHeroSlider();
      initTestimonials();
      initFAQ();
    });
  } else {
    initHeroSlider();
    initTestimonials();
    initFAQ();
  }
})();
