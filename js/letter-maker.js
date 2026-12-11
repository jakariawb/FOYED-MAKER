/**
 * Foyed Maker - Letter & Application Maker Studio
 * Path: js/letter-maker.js
 * Handles step navigation, live synchronization, letter type presets, and PDF export.
 */

let currentStep = 1;
let selectedType = 'job_application';

const letterPresets = {
  job_application: {
    subject: "Application for Senior Product Designer Position (Ref: #ENG-904)",
    salutation: "Dear Ms. Jenkins,",
    p1: "I am writing to express my strong enthusiasm and interest in the Senior Product Designer role recently announced at Apex Global Technologies. With over seven years of dedicated experience building high-traffic SaaS applications and leading cross-functional design sprints, I am eager to contribute to your design systems and user growth.",
    p2: "Throughout my career, I have orchestrated comprehensive redesigns for products serving upwards of 500,000 active monthly users, cutting churn by 18% and increasing task completion speed by 35%. My technical background bridging Figma workflows with front-end HTML/Tailwind CSS allows me to collaborate smoothly with engineering teams to bring pixel-perfect, accessible solutions to life.",
    p3: "I look forward to discussing how my experience, design methodology, and customer-first focus align with your goals for the coming year. Thank you for your time, consideration, and review of my enclosed portfolio.",
    signoff: "Sincerely,"
  },
  resignation: {
    subject: "Formal Notice of Resignation - Johnathan Doe",
    salutation: "Dear Management Team,",
    p1: "Please accept this letter as formal notification that I am resigning from my position as Senior Product Designer at Apex Global Technologies. In accordance with my employment contract, my final day will be December 15, 2026.",
    p2: "I want to express my deepest gratitude for the opportunities I have had during my tenure with the company. I have truly enjoyed working with such a talented, supportive team, and I appreciate the professional growth and friendships developed during my time here.",
    p3: "During the remaining weeks of my notice period, I am fully committed to ensuring a seamless transition. I will finalize pending design files, document workflows, and assist in onboarding team members to take over my active responsibilities.",
    signoff: "With warm regards,"
  },
  formal_request: {
    subject: "Formal Request for Academic Research Leave (Sprint Q1 2027)",
    salutation: "Dear Department Director,",
    p1: "I am formally writing to request an official research and development leave spanning two weeks, beginning January 10, 2027, to participate in the International Design Systems Summit and Advanced HCI Workshop.",
    p2: "This professional training program will significantly enhance our department's ability to implement multi-platform design tokens and modern automated accessibility pipelines, which directly aligns with our 2027 enterprise goals.",
    p3: "All ongoing sprint deliverables have been scheduled ahead of time, and my colleague will provide backup coverage for urgent queries. Thank you very much for your continuous guidance and consideration of this request.",
    signoff: "Respectfully yours,"
  }
};

function goToStep(step) {
  if (step < 1 || step > 4) return;
  currentStep = step;

  // Show/Hide step panes
  for (let i = 1; i <= 4; i++) {
    const pane = document.getElementById(`step-${i}`);
    if (pane) {
      if (i === step) {
        pane.classList.remove('hidden');
      } else {
        pane.classList.add('hidden');
      }
    }

    // Header Stepper Nav Indicators
    const navBtn = document.getElementById(`step-nav-${i}`);
    if (navBtn) {
      const circle = navBtn.querySelector('span:first-child');
      if (i === step) {
        navBtn.className = 'step-nav-btn flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200';
        if (circle) circle.className = 'w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center text-[10px]';
      } else if (i < step) {
        navBtn.className = 'step-nav-btn flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200';
        if (circle) circle.className = 'w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]';
      } else {
        navBtn.className = 'step-nav-btn flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-900';
        if (circle) circle.className = 'w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-[10px]';
      }
    }
  }

  // Handle Dynamic Mount Transfer for #document-preview
  const previewDoc = document.getElementById('document-preview');
  const mount3 = document.getElementById('step-3-preview-mount');
  const mount4 = document.getElementById('step-4-preview-mount');

  if (previewDoc && mount3 && mount4) {
    if (step === 4) {
      mount4.appendChild(previewDoc);
    } else {
      mount3.appendChild(previewDoc);
    }
  }

  // Scroll smoothly to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectLetterType(type) {
  selectedType = type;
  document.querySelectorAll('.letter-type-card').forEach(card => {
    const cardType = card.getAttribute('data-type');
    const badge = card.querySelector('span');
    if (cardType === type) {
      card.classList.add('border-purple-500', 'shadow-lg', 'shadow-purple-500/10');
      card.classList.remove('border-slate-200');
      if (!badge) {
        const newBadge = document.createElement('span');
        newBadge.className = 'absolute top-4 right-4 bg-purple-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full';
        newBadge.textContent = 'Selected';
        card.appendChild(newBadge);
      }
    } else {
      card.classList.remove('border-purple-500', 'shadow-lg', 'shadow-purple-500/10');
      card.classList.add('border-slate-200');
      if (badge) badge.remove();
    }
  });

  loadPresetContent(type);
}

function loadPresetContent(type) {
  const data = letterPresets[type] || letterPresets.job_application;
  
  const subjInput = document.getElementById('letter-subject');
  const salInput = document.getElementById('letter-salutation');
  const p1Input = document.getElementById('body-paragraph-1');
  const p2Input = document.getElementById('body-paragraph-2');
  const p3Input = document.getElementById('body-paragraph-3');
  const signoffInput = document.getElementById('letter-signoff');

  if (subjInput) subjInput.value = data.subject;
  if (salInput) salInput.value = data.salutation;
  if (p1Input) p1Input.value = data.p1;
  if (p2Input) p2Input.value = data.p2;
  if (p3Input) p3Input.value = data.p3;
  if (signoffInput) signoffInput.value = data.signoff;

  syncAllFieldsToPreview();
}

function loadSampleContent() {
  loadPresetContent(selectedType);
}

function syncAllFieldsToPreview() {
  const mappings = [
    { input: 'sender-name', target: 'preview-sender-name' },
    { input: 'sender-title', target: 'preview-sender-title' },
    { input: 'sender-email', target: 'preview-sender-email' },
    { input: 'sender-phone', target: 'preview-sender-phone' },
    { input: 'sender-address', target: 'preview-sender-address' },
    { input: 'letter-date', target: 'preview-letter-date' },
    { input: 'recipient-name', target: 'preview-recipient-name' },
    { input: 'recipient-title', target: 'preview-recipient-title' },
    { input: 'recipient-company', target: 'preview-recipient-company' },
    { input: 'recipient-address', target: 'preview-recipient-address' },
    { input: 'letter-subject', target: 'preview-letter-subject' },
    { input: 'letter-salutation', target: 'preview-letter-salutation' },
    { input: 'body-paragraph-1', target: 'preview-paragraph-1' },
    { input: 'body-paragraph-2', target: 'preview-paragraph-2' },
    { input: 'body-paragraph-3', target: 'preview-paragraph-3' },
    { input: 'letter-signoff', target: 'preview-letter-signoff' },
    { input: 'letter-signer-name', target: 'preview-signer-name' }
  ];

  mappings.forEach(m => {
    const inputEl = document.getElementById(m.input);
    const targetEl = document.getElementById(m.target);
    if (inputEl && targetEl) {
      targetEl.textContent = inputEl.value;
    }
  });

  const signerInput = document.getElementById('letter-signer-name');
  const sigStyle = document.getElementById('preview-signature-style');
  if (signerInput && sigStyle) {
    sigStyle.textContent = signerInput.value;
  }
}

function changeLetterColor(colorHex) {
  const bar = document.getElementById('letter-accent-bar');
  if (bar) bar.style.backgroundColor = colorHex;

  const senderTitle = document.getElementById('preview-sender-title');
  if (senderTitle) senderTitle.style.color = colorHex;

  const subjPrefix = document.querySelector('#preview-letter-subject')?.previousElementSibling;
  if (subjPrefix) subjPrefix.style.color = colorHex;

  const sigStyle = document.getElementById('preview-signature-style');
  if (sigStyle) sigStyle.style.color = colorHex;
}

function changeLetterFont(fontFamily) {
  const doc = document.getElementById('document-preview');
  if (doc) doc.style.fontFamily = fontFamily;
}

function setLetterheadStyle(style) {
  const btns = document.querySelectorAll('.letterhead-btn');
  btns.forEach(b => {
    b.classList.remove('border-purple-500', 'text-purple-700', 'border-2');
    b.classList.add('border-slate-200', 'text-slate-600', 'border');
  });
  event.target.classList.add('border-purple-500', 'text-purple-700', 'border-2');
  event.target.classList.remove('border-slate-200', 'text-slate-600');

  const bar = document.getElementById('letter-accent-bar');
  if (bar) {
    if (style === 'classic') {
      bar.classList.add('hidden');
    } else {
      bar.classList.remove('hidden');
    }
  }
}

function exportLetterPDF() {
  const senderName = document.getElementById('sender-name')?.value || 'Professional';
  const cleanName = senderName.replace(/[^a-zA-Z0-9]/g, '_');
  const filename = `${cleanName}_Formal_Letter.pdf`;

  if (typeof exportElementToPDF === 'function') {
    exportElementToPDF('document-preview', filename);
  } else {
    window.print();
  }
}

// Attach Live Event Listeners on DOM load
document.addEventListener('DOMContentLoaded', () => {
  const inputs = document.querySelectorAll('#step-2 input, #step-2 textarea');
  inputs.forEach(input => {
    input.addEventListener('input', syncAllFieldsToPreview);
    input.addEventListener('change', syncAllFieldsToPreview);
  });
});

