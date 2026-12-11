/**
 * FOYED MAKER - Client-Side PDF Export Utility (html2pdf.js)
 * Clean, direct, high-fidelity A4 PDF export without viewport or coordinate clipping.
 */

/**
 * Exports an HTML element to a downloadable PDF file.
 * @param {string} targetSelector - ID or query selector of the target container (e.g. 'document-preview' or '#document-preview')
 * @param {string} filename - Output PDF filename (e.g. 'My_CV.pdf')
 * @param {Object} customOptions - Optional overrides for html2pdf options
 * @returns {Promise} Resolves when the PDF generation and download starts
 */
function exportElementToPDF(targetSelector = 'document-preview', filename = 'Foyed_Maker_Document.pdf', customOptions = {}) {
  // Sync all live form inputs before export
  if (typeof syncAllFormData === 'function') {
    try { syncAllFormData(); } catch (e) { console.warn('syncAllFormData error:', e); }
  }
  if (typeof updateLivePreview === 'function') {
    try { updateLivePreview(); } catch (e) { console.warn('updateLivePreview error:', e); }
  }

  // Normalize selector to find element
  const selector = targetSelector.startsWith('#') ? targetSelector.slice(1) : targetSelector;
  const element = document.getElementById(selector) || document.querySelector(targetSelector);

  if (!element) {
    const errorMsg = `PDF Export Error: Target container "${targetSelector}" was not found.`;
    console.error(errorMsg);
    if (typeof showToast === 'function') {
      showToast(errorMsg, 'error');
    } else {
      alert(errorMsg);
    }
    return Promise.reject(new Error(errorMsg));
  }

  // Check if html2pdf library is loaded
  if (typeof html2pdf === 'undefined') {
    const errorMsg = 'html2pdf.js library is not loaded. Please use the Print button to Save as PDF directly.';
    console.error(errorMsg);
    if (typeof showToast === 'function') {
      showToast(errorMsg, 'error');
    }
    return Promise.reject(new Error(errorMsg));
  }

  const sanitizedFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;

  // 1. Create a full-screen loading overlay to give visual confirmation
  const overlay = document.createElement('div');
  overlay.id = 'pdf-export-loading-overlay';
  overlay.style.position = 'fixed';
  overlay.style.inset = '0';
  overlay.style.backgroundColor = 'rgba(15, 23, 42, 0.72)';
  overlay.style.backdropFilter = 'blur(6px)';
  overlay.style.webkitBackdropFilter = 'blur(6px)';
  overlay.style.zIndex = '9999999';
  overlay.style.display = 'flex';
  overlay.style.flexDirection = 'column';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.fontFamily = "'Plus Jakarta Sans', sans-serif";
  overlay.innerHTML = `
    <div style="background: #ffffff; border-radius: 24px; padding: 32px 40px; text-align: center; box-shadow: 0 25px 60px -15px rgba(0,0,0,0.35); max-width: 400px; margin: 20px; border: 1px solid rgba(226, 232, 240, 0.9);">
      <div style="width: 52px; height: 52px; border: 4px solid #e0e7ff; border-top-color: #4f46e5; border-radius: 50%; animation: fm-spin 0.75s linear infinite; margin: 0 auto 18px;"></div>
      <h3 style="font-size: 17px; font-weight: 800; color: #0f172a; margin: 0 0 6px; letter-spacing: -0.02em;">Generating Pristine PDF</h3>
      <p style="font-size: 12px; color: #64748b; margin: 0 0 14px; line-height: 1.5;">Rendering all sections, text, and A4 formatting without clipping...</p>
      <div style="font-size: 11px; font-weight: 700; color: #4f46e5; background: #eef2ff; padding: 6px 12px; border-radius: 999px; display: inline-block;">${sanitizedFilename}</div>
    </div>
    <style>
      @keyframes fm-spin { to { transform: rotate(360deg); } }
    </style>
  `;
  document.body.appendChild(overlay);

  // 2. Ensure element is visible (unhide any hidden parent tab)
  const hiddenAncestors = [];
  let ancestor = element.parentElement;
  while (ancestor && ancestor !== document.body) {
    if (window.getComputedStyle(ancestor).display === 'none') {
      hiddenAncestors.push(ancestor);
      ancestor.style.display = 'block';
    }
    ancestor = ancestor.parentElement;
  }

  // Remove focus and carats from any active input or contenteditable before capture
  if (document.activeElement && typeof document.activeElement.blur === 'function') {
    document.activeElement.blur();
  }

  // Store current scroll position to avoid html2canvas viewport offset clipping
  const prevScrollX = window.scrollX || window.pageXOffset || 0;
  const prevScrollY = window.scrollY || window.pageYOffset || 0;
  window.scrollTo(0, 0);

  // 3. Configure html2pdf options: Direct capture without artificial crop coordinates
  const defaultOptions = {
    margin: [0, 0, 0, 0],
    filename: sanitizedFilename,
    image: {
      type: 'jpeg',
      quality: 0.98
    },
    html2canvas: {
      scale: 2, // 2x gives crisp 300 DPI equivalent print quality
      useCORS: true,
      letterRendering: true,
      scrollX: 0,
      scrollY: 0,
      windowWidth: 1200, // Guarantees full A4 canvas width without mobile viewport clipping of contact details
      logging: false
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
      compress: true
    },
    pagebreak: {
      mode: ['css', 'legacy']
    }
  };

  const finalOptions = Object.assign({}, defaultOptions, customOptions);

  function cleanup() {
    if (overlay && overlay.parentNode) {
      overlay.parentNode.removeChild(overlay);
    }
    hiddenAncestors.forEach(el => {
      el.style.display = 'none';
    });
    window.scrollTo(prevScrollX, prevScrollY);
  }

  // 4. Render and save PDF via html2pdf directly from the element
  return html2pdf()
    .set(finalOptions)
    .from(element)
    .save()
    .then(() => {
      cleanup();
      if (typeof showToast === 'function') {
        showToast(`🎉 "${sanitizedFilename}" downloaded successfully with all text intact!`, 'success');
      }
    })
    .catch((err) => {
      cleanup();
      console.error('PDF export failed:', err);
      if (typeof showToast === 'function') {
        showToast('PDF generator error. You can also use the Print button to Save as PDF directly.', 'error');
      }
      throw err;
    });
}

// Global initialization for any button with data-pdf-download attribute
document.addEventListener('DOMContentLoaded', () => {
  const pdfDownloadBtns = document.querySelectorAll('[data-pdf-download]');
  pdfDownloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.getAttribute('data-pdf-target') || 'document-preview';
      const filename = btn.getAttribute('data-pdf-filename') || 'Foyed_Maker_CV.pdf';
      
      const originalHtml = btn.innerHTML;
      btn.disabled = true;
      btn.classList.add('opacity-75', 'cursor-wait');

      exportElementToPDF(target, filename)
        .finally(() => {
          btn.disabled = false;
          btn.classList.remove('opacity-75', 'cursor-wait');
          btn.innerHTML = originalHtml;
        });
    });
  });
});
