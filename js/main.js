/**
 * FOYED MAKER - Main JavaScript
 * Tailwind Theme Config & Interactive UI Functionality
 */

// ---------------------------------------------------------
// 1. TAILWIND CONFIGURATION
// ---------------------------------------------------------
if (window.tailwind) {
  tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        fontFamily: {
          sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        },
        colors: {
          brand: {
            50: '#eef2ff',
            100: '#e0e7ff',
            200: '#c7d2fe',
            300: '#a5b4fc',
            400: '#818cf8',
            500: '#6366f1',
            600: '#4f46e5',
            700: '#4338ca',
            800: '#3730a3',
            900: '#312e81',
            950: '#1e1b4b',
          },
          accent: {
            teal: '#0d9488',
            emerald: '#10b981',
            violet: '#8b5cf6',
            amber: '#f59e0b',
            rose: '#f43f5e',
            cyan: '#06b6d4',
          }
        },
        animation: {
          'float-slow': 'floating 5s ease-in-out infinite',
          'float-delayed': 'floating 5s ease-in-out 2.5s infinite',
          'pulse-glow': 'pulseGlow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          'gradient-x': 'gradientX 8s ease infinite',
        },
        keyframes: {
          floating: {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-12px)' },
          },
          pulseGlow: {
            '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
            '50%': { opacity: '0.7', transform: 'scale(1.05)' },
          },
          gradientX: {
            '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
            '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
          }
        }
      }
    }
  };
}

// ---------------------------------------------------------
// 2. DOM INTERACTION & EVENT LISTENERS
// ---------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initNavbarScroll();
  initToolCategoryFilters();
});

/**
 * Mobile Menu Toggle with Animated Hamburger
 */
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerBars = document.querySelectorAll('.hamburger-bar');

  if (!mobileMenuBtn || !mobileMenu) return;

  let isMenuOpen = false;

  function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
      mobileMenu.classList.remove('hidden');
      if (hamburgerBars.length >= 3) {
        hamburgerBars[0].classList.add('rotate-45', 'translate-y-2');
        hamburgerBars[1].classList.add('opacity-0');
        hamburgerBars[2].classList.add('-rotate-45', '-translate-y-2');
      }
    } else {
      mobileMenu.classList.add('hidden');
      if (hamburgerBars.length >= 3) {
        hamburgerBars[0].classList.remove('rotate-45', 'translate-y-2');
        hamburgerBars[1].classList.remove('opacity-0');
        hamburgerBars[2].classList.remove('-rotate-45', '-translate-y-2');
      }
    }
  }

  mobileMenuBtn.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when clicking any nav item
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
  mobileNavItems.forEach(item => {
    item.addEventListener('click', () => {
      if (isMenuOpen) {
        toggleMobileMenu();
      }
    });
  });
}

/**
 * Navbar Dynamic Scroll Styling
 */
function initNavbarScroll() {
  const header = document.getElementById('main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('shadow-md', 'bg-white/95');
      header.classList.remove('glass-panel');
    } else {
      header.classList.remove('shadow-md', 'bg-white/95');
      header.classList.add('glass-panel');
    }
  });
}

/**
 * Maker Tools Category Filtering
 */
function initToolCategoryFilters() {
  const filterBtns = document.querySelectorAll('.tool-filter-btn');
  const toolCards = document.querySelectorAll('.tool-card');

  if (!filterBtns.length || !toolCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Reset button styles
      filterBtns.forEach(b => {
        b.classList.remove('bg-brand-600', 'text-white', 'shadow-md', 'shadow-brand-500/20');
        b.classList.add('bg-slate-100', 'text-slate-600');
      });

      // Highlight active button
      btn.classList.add('bg-brand-600', 'text-white', 'shadow-md', 'shadow-brand-500/20');
      btn.classList.remove('bg-slate-100', 'text-slate-600');

      const category = btn.getAttribute('data-category');

      // Filter grid cards
      toolCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.style.display = 'block';
          card.classList.remove('animate-fadeIn');
          void card.offsetWidth; // trigger reflow
          card.classList.add('animate-fadeIn');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

