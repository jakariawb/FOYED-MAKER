/**
 * ====================================================================
 * FOYED MAKER - Motion & Scroll Controller (js/motion.js)
 * True Scroll-Triggered Reveal (Bottom-to-Up 50px Entrance)
 * and Floating Scroll-to-Top ("Button to Up") Controller.
 * ====================================================================
 */

(function () {
  'use strict';

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMotionSystem);
  } else {
    initMotionSystem();
  }

  function initMotionSystem() {
    initScrollToTopButton();
    initScrollReveal();
    initInteractiveTilts();
  }

  /**
   * 1. Floating "Button to Up" (Scroll-to-Top Button)
   */
  function initScrollToTopButton() {
    let btn = document.getElementById('scroll-to-top-btn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'scroll-to-top-btn';
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Scroll back to top');
      btn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
      document.body.appendChild(btn);
    }

    const checkScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      if (scrollY > 240) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active');
      }
    };

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /**
   * 2. Pure Scroll-Triggered Reveal (Bottom to Up Motion)
   */
  function initScrollReveal() {
    // Automatically select all major cards and sections across the page
    const autoSelectors = [
      '#popular-tools .text-center',
      '#popular-tools .tool-card',
      '#how-it-works .text-center',
      '#how-it-works .rounded-2xl',
      '#templates .text-center',
      '#templates .group',
      '#pricing .text-center',
      '#pricing .rounded-3xl',
      'section.py-16 .bg-gradient-to-r',
      '.doc-card',
      '.template-card'
    ];

    // Auto-attach .motion-reveal-up with staggered delays to children
    document.querySelectorAll(autoSelectors.join(', ')).forEach((el, index) => {
      if (
        !el.classList.contains('motion-reveal-up') &&
        !el.classList.contains('motion-reveal-down') &&
        !el.classList.contains('motion-reveal-left') &&
        !el.classList.contains('motion-reveal-right') &&
        !el.classList.contains('motion-reveal-scale') &&
        !el.classList.contains('scroll-reveal')
      ) {
        el.classList.add('motion-reveal-up');
        // Add subtle staggered delay so cards in a grid pop in sequentially
        const stagger = (index % 4) * 110;
        if (stagger > 0 && !el.style.transitionDelay) {
          el.style.transitionDelay = `${stagger}ms`;
        }
      }
    });

    const selector = '.scroll-reveal, .motion-reveal-up, .motion-reveal-down, .motion-reveal-left, .motion-reveal-right, .motion-reveal-scale';
    const elements = document.querySelectorAll(selector);

    if (!elements.length) return;

    // 1. Reveal elements that are ALREADY in the viewport on initial page load (hero section)
    const winHeight = window.innerHeight || document.documentElement.clientHeight;
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < winHeight - 60 && rect.bottom > 0) {
        el.classList.add('is-visible');
      }
    });

    // 2. IntersectionObserver for elements below the fold
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      });

      elements.forEach(el => {
        if (!el.classList.contains('is-visible')) {
          observer.observe(el);
        }
      });
    }

    // 3. Robust Scroll Listener backup
    const handleScrollReveal = () => {
      const currentHeight = window.innerHeight || document.documentElement.clientHeight;
      elements.forEach(el => {
        if (!el.classList.contains('is-visible')) {
          const rect = el.getBoundingClientRect();
          if (rect.top < currentHeight - 40) {
            el.classList.add('is-visible');
          }
        }
      });
    };

    window.addEventListener('scroll', handleScrollReveal, { passive: true });
  }

  /**
   * 3. Interactive 3D Card Hover Tilt
   */
  function initInteractiveTilts() {
    const tiltCards = document.querySelectorAll('.motion-tilt, .tool-card');
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -4;
        const rotateY = ((x - centerX) / centerX) * 4;

        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -6px, 0)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

})();
