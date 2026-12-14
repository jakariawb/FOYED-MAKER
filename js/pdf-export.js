/**
 * FOYED MAKER - Client-Side PDF & PNG Export Utility (html2pdf.js)
 * Clean, direct, high-fidelity A4 PDF & PNG export without viewport or coordinate clipping.
 */

function _prepareExportSession(targetSelector, sanitizedFilename, titleText, subtitleText, customOptions = {}) {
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
    const errorMsg = `Export Error: Target container "${targetSelector}" was not found.`;
    console.error(errorMsg);
    if (typeof showToast === 'function') {
      showToast(errorMsg, 'error');
    } else {
      alert(errorMsg);
    }
    return { error: new Error(errorMsg) };
  }

  if (typeof html2pdf === 'undefined') {
    const errorMsg = 'html2pdf.js library is not loaded. Please use the Print button to Save as PDF directly.';
    console.error(errorMsg);
    if (typeof showToast === 'function') {
      showToast(errorMsg, 'error');
    }
    return { error: new Error(errorMsg) };
  }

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
      <h3 style="font-size: 17px; font-weight: 800; color: #0f172a; margin: 0 0 6px; letter-spacing: -0.02em;">${titleText}</h3>
      <p style="font-size: 12px; color: #64748b; margin: 0 0 14px; line-height: 1.5;">${subtitleText}</p>
      <div style="font-size: 11px; font-weight: 700; color: #4f46e5; background: #eef2ff; padding: 6px 12px; border-radius: 999px; display: inline-block;">${sanitizedFilename}</div>
    </div>
    <style>
      @keyframes fm-spin { to { transform: rotate(360deg); } }
    </style>
  `;
  document.body.appendChild(overlay);

  // 2. Ensure element is visible (unhide any hidden parent tab) and save original display values
  const hiddenAncestors = [];
  let ancestor = element.parentElement;
  while (ancestor && ancestor !== document.body) {
    if (window.getComputedStyle(ancestor).display === 'none') {
      hiddenAncestors.push({ el: ancestor, prevDisplay: ancestor.style.display });
      ancestor.style.display = 'block';
    }
    ancestor = ancestor.parentElement;
  }

  // Remove focus and carats from any active input or contenteditable before capture
  if (document.activeElement && typeof document.activeElement.blur === 'function') {
    document.activeElement.blur();
  }

  // Store current scroll position and temporarily disable smooth scrolling so scrollTo(0, 0) is immediate
  const prevScrollX = window.scrollX || window.pageXOffset || 0;
  const prevScrollY = window.scrollY || window.pageYOffset || 0;
  const prevScrollBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);

  // Inject temporary export layout overrides so html2pdf's container is pinned at (0, 0)
  // without flex-centering offset clipping or selection UI artifacts
  const exportStyle = document.createElement('style');
  exportStyle.id = 'fm-pdf-export-reset';
  exportStyle.textContent = `
    .html2pdf__overlay {
      position: fixed !important;
      left: 0 !important;
      top: 0 !important;
      right: 0 !important;
      bottom: 0 !important;
      width: 100% !important;
      margin: 0 !important;
      padding: 0 !important;
      transform: none !important;
    }
    .html2pdf__container {
      position: absolute !important;
      left: 0 !important;
      right: auto !important;
      top: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      width: 210mm !important;
      max-width: 210mm !important;
      min-height: 0 !important;
      height: auto !important;
      transform: none !important;
      box-shadow: none !important;
      border: none !important;
    }
    .html2pdf__container #${selector},
    .html2pdf__container #document-preview,
    .html2pdf__container #canva-a4-canvas,
    .html2pdf__container .a4-document {
      margin: 0 !important;
      width: 210mm !important;
      max-width: 210mm !important;
      min-height: 0 !important;
      height: auto !important;
      box-sizing: border-box !important;
      box-shadow: none !important;
      border: none !important;
      border-radius: 0 !important;
      transform: none !important;
      transition: none !important;
      animation: none !important;
    }
    .html2pdf__container [contenteditable="true"] {
      outline: none !important;
      background-color: transparent !important;
      box-shadow: none !important;
    }
    .html2pdf__container .canva-ui-only,
    .html2pdf__container .canva-resize-handle,
    .html2pdf__container .canva-drag-pill {
      display: none !important;
    }
    .html2pdf__container .canva-selected,
    .html2pdf__container .canva-block {
      outline: none !important;
      box-shadow: none !important;
    }
  `;
  document.head.appendChild(exportStyle);

  // 3. Configure html2pdf options: Exact A4 width (794px at 96 DPI) pinned at origin (0, 0)
  const defaultOptions = {
    margin: [0, 0, 0, 0],
    filename: sanitizedFilename,
    image: {
      type: 'jpeg',
      quality: 0.98
    },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      scrollX: 0,
      scrollY: 0,
      windowWidth: 794,
      logging: false,
      onclone: (clonedDoc) => {
        clonedDoc.documentElement.style.scrollBehavior = 'auto';
        clonedDoc.documentElement.style.margin = '0';
        clonedDoc.documentElement.style.padding = '0';
        clonedDoc.body.style.margin = '0';
        clonedDoc.body.style.padding = '0';
        clonedDoc.body.style.transform = 'none';
        clonedDoc.body.style.overflow = 'visible';

        const pdfOverlay = clonedDoc.querySelector('.html2pdf__overlay');
        if (pdfOverlay) {
          pdfOverlay.style.left = '0';
          pdfOverlay.style.top = '0';
          pdfOverlay.style.right = '0';
          pdfOverlay.style.bottom = '0';
          pdfOverlay.style.margin = '0';
          pdfOverlay.style.padding = '0';
        }

        const pdfContainer = clonedDoc.querySelector('.html2pdf__container');
        if (pdfContainer) {
          pdfContainer.style.position = 'absolute';
          pdfContainer.style.left = '0';
          pdfContainer.style.right = 'auto';
          pdfContainer.style.top = '0';
          pdfContainer.style.margin = '0';
          pdfContainer.style.padding = '0';
          pdfContainer.style.width = '210mm';
          pdfContainer.style.maxWidth = '210mm';
          pdfContainer.style.minHeight = '0';
          pdfContainer.style.height = 'auto';
          pdfContainer.style.transform = 'none';
        }

        const clonedTarget = clonedDoc.getElementById(selector) || (pdfContainer && pdfContainer.firstElementChild);
        if (clonedTarget) {
          clonedTarget.classList.remove('motion-card-lift', 'shadow-2xl', 'border', 'rounded-sm');
          clonedTarget.style.margin = '0';
          clonedTarget.style.width = '210mm';
          clonedTarget.style.maxWidth = '210mm';
          clonedTarget.style.minHeight = '0';
          clonedTarget.style.height = 'auto';
          clonedTarget.style.boxSizing = 'border-box';
          clonedTarget.style.boxShadow = 'none';
          clonedTarget.style.border = 'none';
          clonedTarget.style.borderRadius = '0';
          clonedTarget.style.transform = 'none';
          clonedTarget.style.transition = 'none';
          clonedTarget.style.animation = 'none';

          clonedTarget.querySelectorAll('.canva-ui-only, .canva-resize-handle, .canva-drag-pill').forEach(ui => ui.remove());
          clonedTarget.querySelectorAll('.canva-selected').forEach(sel => sel.classList.remove('canva-selected'));
        }
      }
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
    if (exportStyle && exportStyle.parentNode) {
      exportStyle.parentNode.removeChild(exportStyle);
    }
    if (overlay && overlay.parentNode) {
      overlay.parentNode.removeChild(overlay);
    }
    hiddenAncestors.forEach(({ el, prevDisplay }) => {
      el.style.display = prevDisplay;
    });
    window.scrollTo(prevScrollX, prevScrollY);
    document.documentElement.style.scrollBehavior = prevScrollBehavior;
  }

  return { element, finalOptions, cleanup };
}

/**
 * Exports an HTML element to a downloadable PDF file.
 */
function exportElementToPDF(targetSelector = 'document-preview', filename = 'Foyed_Maker_Document.pdf', customOptions = {}) {
  const sanitizedFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
  const session = _prepareExportSession(
    targetSelector,
    sanitizedFilename,
    'Generating Pristine PDF',
    'Rendering all sections, text, and A4 formatting without clipping...',
    customOptions
  );

  if (session.error) {
    return Promise.reject(session.error);
  }

  const { element, finalOptions, cleanup } = session;
  const fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
  return fontsReady
    .then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    .then(() => html2pdf().set(finalOptions).from(element).save())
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

/**
 * Exports an HTML element to a high-resolution PNG image using the same clean A4 pipeline.
 */
function exportElementToPNG(targetSelector = 'canva-a4-canvas', filename = 'Foyed_Maker_Design.png', customOptions = {}) {
  const sanitizedFilename = filename.endsWith('.png') ? filename : `${filename}.png`;
  const session = _prepareExportSession(
    targetSelector,
    sanitizedFilename,
    'Rendering High-Res PNG',
    'Capturing your custom template design in 300 DPI clarity...',
    customOptions
  );

  if (session.error) {
    return Promise.reject(session.error);
  }

  const { element, finalOptions, cleanup } = session;
  const fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
  return fontsReady
    .then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    .then(() => html2pdf().set(finalOptions).from(element).toCanvas().get('canvas'))
    .then((canvas) => {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = sanitizedFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      cleanup();
      if (typeof showToast === 'function') {
        showToast(`🖼️ "${sanitizedFilename}" downloaded as high-resolution PNG!`, 'success');
      }
    })
    .catch((err) => {
      cleanup();
      console.error('PNG export failed:', err);
      if (typeof showToast === 'function') {
        showToast('PNG export failed. Please try PDF or Print.', 'error');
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
