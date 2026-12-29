/**
 * Helen's First Birthday - Wildest ONE in the West
 * Small enhancements: gentle reveal-on-scroll.
 * The page remains fully readable without JavaScript.
 */
(function () {
  'use strict';

  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!items.length) return;

    // Respect reduced-motion preference
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    // If IntersectionObserver isn't available, just show everything
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initSmoothScrollFallback() {
    // Native CSS smooth-scroll handles most cases; this adds a gentle fallback
    // for browsers that ignore scroll-behavior on anchor clicks.
    var supportsSmooth = 'scrollBehavior' in document.documentElement.style;
    if (supportsSmooth) return;

    var links = document.querySelectorAll('a[href^="#"]');
    Array.prototype.forEach.call(links, function (link) {
      link.addEventListener('click', function (e) {
        var id = link.getAttribute('href');
        if (!id || id === '#') return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.pageYOffset - 20;
        window.scrollTo(0, top);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initReveal();
      initSmoothScrollFallback();
    });
  } else {
    initReveal();
    initSmoothScrollFallback();
  }
})();
