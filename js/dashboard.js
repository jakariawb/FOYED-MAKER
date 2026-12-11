/**
 * FOYED MAKER - Dashboard Interactivity
 * Sidebar Toggle, Document Filtering, Search, Delete Modal & Downloads
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileSidebar();
  initDocumentFilters();
  initDocumentSearch();
  initDeleteModal();
  initDownloadActions();
  initSidebarNav();
});

/**
 * 1. Mobile Sidebar Drawer & Overlay
 */
function initMobileSidebar() {
  const openBtn = document.getElementById('open-sidebar-btn');
  const closeBtn = document.getElementById('close-sidebar-btn');
  const sidebar = document.getElementById('dashboard-sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  if (!sidebar || !overlay) return;

  function openSidebar() {
    sidebar.classList.remove('-translate-x-full');
    overlay.classList.remove('hidden');
    document.body.classList.add('overflow-hidden', 'lg:overflow-auto');
  }

  function closeSidebar() {
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
    document.body.classList.remove('overflow-hidden', 'lg:overflow-auto');
  }

  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);
}

/**
 * 2. Document Category Filtering
 */
function initDocumentFilters() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const docCards = document.querySelectorAll('.doc-card');
  const visibleCountEl = document.getElementById('visible-docs-count');
  const noDocsState = document.getElementById('no-docs-state');

  if (!filterTabs.length || !docCards.length) return;

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Style updates
      filterTabs.forEach(t => {
        t.classList.remove('bg-brand-600', 'text-white');
        t.classList.add('bg-white', 'text-slate-600', 'hover:bg-slate-100', 'border', 'border-slate-200');
      });

      tab.classList.add('bg-brand-600', 'text-white');
      tab.classList.remove('bg-white', 'text-slate-600', 'hover:bg-slate-100', 'border', 'border-slate-200');

      const filterVal = tab.getAttribute('data-filter');
      let visibleCount = 0;

      docCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterVal === 'all' || category === filterVal) {
          card.style.display = 'flex';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (visibleCountEl) {
        visibleCountEl.textContent = `${visibleCount} item${visibleCount === 1 ? '' : 's'}`;
      }

      if (noDocsState) {
        if (visibleCount === 0) {
          noDocsState.classList.remove('hidden');
        } else {
          noDocsState.classList.add('hidden');
        }
      }
    });
  });
}

/**
 * 3. Real-Time Document Search
 */
function initDocumentSearch() {
  const searchInput = document.getElementById('search-input');
  const docCards = document.querySelectorAll('.doc-card');
  const visibleCountEl = document.getElementById('visible-docs-count');
  const noDocsState = document.getElementById('no-docs-state');
  const resetBtn = document.getElementById('reset-search-btn');

  if (!searchInput || !docCards.length) return;

  function filterBySearch() {
    const query = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    docCards.forEach(card => {
      const titleEl = card.querySelector('.doc-title');
      const textContent = (card.textContent || '').toLowerCase();
      const titleText = titleEl ? titleEl.textContent.toLowerCase() : '';

      if (query === '' || titleText.includes(query) || textContent.includes(query)) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (visibleCountEl) {
      visibleCountEl.textContent = `${visibleCount} item${visibleCount === 1 ? '' : 's'}`;
    }

    if (noDocsState) {
      if (visibleCount === 0) {
        noDocsState.classList.remove('hidden');
      } else {
        noDocsState.classList.add('hidden');
      }
    }
  }

  searchInput.addEventListener('input', filterBySearch);

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      searchInput.value = '';
      filterBySearch();
    });
  }
}

/**
 * 4. Delete Confirmation Modal & Logic
 */
function initDeleteModal() {
  const modal = document.getElementById('delete-modal');
  const modalDocName = document.getElementById('modal-doc-name');
  const cancelBtn = document.getElementById('modal-cancel-btn');
  const confirmBtn = document.getElementById('modal-confirm-delete-btn');
  const deleteBtns = document.querySelectorAll('.btn-delete');
  const totalDocsStat = document.getElementById('stat-total-docs');
  const badgeTotalDocs = document.getElementById('badge-total-docs');
  const visibleCountEl = document.getElementById('visible-docs-count');

  let currentTargetCard = null;

  function openModal(docTitle, card) {
    currentTargetCard = card;
    if (modalDocName) modalDocName.textContent = `"${docTitle}"`;
    if (modal) {
      modal.classList.remove('hidden');
    }
  }

  function closeModal() {
    currentTargetCard = null;
    if (modal) {
      modal.classList.add('hidden');
    }
  }

  deleteBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.doc-card');
      const docTitle = btn.getAttribute('data-doc-title') || 'this document';
      openModal(docTitle, card);
    });
  });

  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      if (currentTargetCard) {
        const deletedTitle = currentTargetCard.querySelector('.doc-title')?.textContent.trim() || 'Document';
        
        // Remove animation
        currentTargetCard.style.transition = 'all 0.3s ease';
        currentTargetCard.style.opacity = '0';
        currentTargetCard.style.transform = 'scale(0.9)';

        setTimeout(() => {
          currentTargetCard.remove();
          closeModal();
          showToast(`"${deletedTitle}" deleted successfully.`, 'info');

          // Update counts
          const remainingCards = document.querySelectorAll('.doc-card').length;
          if (totalDocsStat) totalDocsStat.textContent = remainingCards;
          if (badgeTotalDocs) badgeTotalDocs.textContent = remainingCards;
          if (visibleCountEl) visibleCountEl.textContent = `${remainingCards} items`;
        }, 300);
      }
    });
  }
}

/**
 * 5. Download Action Simulator
 */
function initDownloadActions() {
  const downloadBtns = document.querySelectorAll('.btn-download');

  downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const filename = btn.getAttribute('data-filename') || 'Document.pdf';
      showToast(`Generating & downloading ${filename}...`, 'success');
    });
  });
}

/**
 * 6. Sidebar Navigation Active States
 */
function initSidebarNav() {
  const navLinks = document.querySelectorAll('.sidebar-nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      navLinks.forEach(l => {
        l.classList.remove('active', 'bg-brand-50', 'text-brand-700');
        l.classList.add('text-slate-600', 'hover:bg-slate-100', 'hover:text-slate-900');
        const indicator = l.querySelector('.w-1\\.5');
        if (indicator) indicator.remove();
      });

      link.classList.add('active', 'bg-brand-50', 'text-brand-700');
      link.classList.remove('text-slate-600', 'hover:bg-slate-100', 'hover:text-slate-900');
      
      // Add active dot if not present
      if (!link.querySelector('.w-1\\.5')) {
        const dot = document.createElement('span');
        dot.className = 'w-1.5 h-1.5 rounded-full bg-brand-600';
        link.appendChild(dot);
      }
    });
  });
}

/**
 * Modern Toast Notifications Utility
 */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold transition-all duration-300 translate-y-3 opacity-0';

  if (type === 'success') {
    toast.classList.add('bg-slate-900', 'text-white', 'border-slate-800');
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-400 text-sm"></i> <span>${message}</span>`;
  } else {
    toast.classList.add('bg-slate-900', 'text-white', 'border-slate-800');
    toast.innerHTML = `<i class="fa-solid fa-circle-info text-brand-400 text-sm"></i> <span>${message}</span>`;
  }

  container.appendChild(toast);

  // Trigger enter animation
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-3', 'opacity-0');
  });

  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.add('translate-y-3', 'opacity-0');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3200);
}

