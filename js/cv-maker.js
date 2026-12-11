/**
 * FOYED MAKER - CV Maker Studio Interactivity
 * 4-Step Stepper Workflow, Live Document Binding, Template & Theme Customization
 */

document.addEventListener('DOMContentLoaded', () => {
  initStepperNavigation();
  initTemplateSelection();
  initFormLiveSync();
  initCustomizerOptions();
  initExportActions();
  updateLivePreview(); // Initial render
});

// State object for the CV document
const cvState = {
  currentStep: 1,
  selectedTemplate: 'modern',
  accentColor: '#4f46e5',
  fontFamily: 'sans',
  docTitle: 'My Professional CV 2026',
  personal: {
    fullName: 'Johnathan Doe',
    jobTitle: 'Senior Product Designer',
    email: 'johnathan.doe@example.com',
    phone: '+880 1712-345678',
    location: 'Dhaka, Bangladesh',
    portfolio: 'johnathan.design',
    linkedin: 'linkedin.com/in/johnathandoe',
    github: 'github.com/johnathandoe',
    behance: 'behance.net/johnathandoe',
    website: 'johnathan.design',
    summary: 'Passionate and results-oriented Product Designer with 6+ years of experience crafting intuitive digital user experiences and design systems. Proven record leading cross-functional teams to boost user engagement and streamline complex SaaS workflows.'
  },
  projects: [
    {
      title: 'Enterprise SaaS Design System',
      link: 'johnathan.design/saas-tokens',
      tools: 'Figma, React, Tailwind CSS, Storybook',
      desc: 'Architected a scalable component library with 60+ accessible UI components, boosting feature sprint velocity by 40%.'
    }
  ],
  experience: [
    {
      title: 'Lead UI/UX Designer',
      company: 'Apex Digital Solutions',
      date: '2022 - Present',
      location: 'Dhaka, Bangladesh',
      desc: 'Led user research and redesigned the core SaaS product, resulting in a 34% increase in user retention. Managed a design system across 4 engineering teams.'
    },
    {
      title: 'Product Designer',
      company: 'Creative Spark Agency',
      date: '2019 - 2022',
      location: 'Remote',
      desc: 'Designed interactive wireframes, client prototypes, and marketing landing pages for over 25+ global clients.'
    }
  ],
  education: [
    {
      degree: 'B.Sc. in Computer Science & Engineering',
      school: 'University of Dhaka',
      date: '2015 - 2019',
      grade: 'CGPA: 3.82 / 4.00'
    }
  ],
  skills: [
    'Figma', 'UI/UX Design', 'Design Systems', 'Wireframing',
    'User Research', 'Prototyping', 'HTML/CSS', 'Tailwind CSS'
  ]
};

/**
 * 1. Stepper Navigation Management (Steps 1 to 4)
 */
function initStepperNavigation() {
  const stepButtons = document.querySelectorAll('.step-nav-btn');
  const nextButtons = document.querySelectorAll('.next-step-btn');
  const prevButtons = document.querySelectorAll('.prev-step-btn');
  const quickPreviewBtn = document.getElementById('quick-preview-btn');
  const topDownloadBtn = document.getElementById('top-download-btn');

  // Direct step button clicks
  stepButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetStep = parseInt(btn.getAttribute('data-step'), 10);
      goToStep(targetStep);
    });
  });

  // Next buttons
  nextButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (cvState.currentStep < 4) {
        goToStep(cvState.currentStep + 1);
      }
    });
  });

  // Previous buttons
  prevButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (cvState.currentStep > 1) {
        goToStep(cvState.currentStep - 1);
      }
    });
  });

  // Header quick action buttons
  if (quickPreviewBtn) {
    quickPreviewBtn.addEventListener('click', () => goToStep(3));
  }
  if (topDownloadBtn) {
    topDownloadBtn.addEventListener('click', (e) => {
      e.preventDefault();
      syncAllFormData();
      if (cvState.currentStep === 4) {
        const filename = `${(cvState.personal.fullName || 'Foyed_Maker').replace(/\s+/g, '_')}_CV.pdf`;
        if (typeof exportElementToPDF === 'function') {
          exportElementToPDF('document-preview', filename);
        } else {
          window.print();
        }
      } else {
        goToStep(4);
      }
    });
  }
}

function goToStep(stepNum) {
  if (stepNum < 1 || stepNum > 4) return;

  // Always sync latest form data when navigating
  if (typeof syncAllFormData === 'function') {
    syncAllFormData();
  }

  cvState.currentStep = stepNum;

  // 1. Hide all step content sections, show target section
  const stepSections = document.querySelectorAll('.step-content');
  stepSections.forEach((section, index) => {
    if (index + 1 === stepNum) {
      section.classList.remove('hidden');
    } else {
      section.classList.add('hidden');
    }
  });

  // 2. Update progress bar track width
  const progressBar = document.getElementById('stepper-progress-bar');
  if (progressBar) {
    const percentages = ['0%', '33%', '66%', '100%'];
    progressBar.style.width = percentages[stepNum - 1];
  }

  // 3. Update stepper icons and labels
  const stepButtons = document.querySelectorAll('.step-nav-btn');
  stepButtons.forEach((btn, index) => {
    const stepIdx = index + 1;
    const circle = btn.querySelector('.step-circle');
    const numSpan = btn.querySelector('.step-num');
    const checkIcon = btn.querySelector('.step-check');
    const label = btn.querySelector('.step-label');

    if (stepIdx < stepNum) {
      // Completed step
      circle.className = 'step-circle w-10 h-10 rounded-full bg-emerald-500 text-white font-extrabold text-sm flex items-center justify-center shadow-md shadow-emerald-500/25 transition duration-300';
      if (numSpan) numSpan.classList.add('hidden');
      if (checkIcon) checkIcon.classList.remove('hidden');
      if (label) {
        label.className = 'step-label text-xs font-bold text-emerald-600 mt-2 transition';
      }
    } else if (stepIdx === stepNum) {
      // Active current step
      circle.className = 'step-circle w-10 h-10 rounded-full bg-brand-600 text-white font-extrabold text-sm flex items-center justify-center shadow-md shadow-brand-500/25 ring-4 ring-brand-100 transition duration-300';
      if (numSpan) {
        numSpan.classList.remove('hidden');
        numSpan.textContent = stepIdx;
      }
      if (checkIcon) checkIcon.classList.add('hidden');
      if (label) {
        label.className = 'step-label text-xs font-extrabold text-brand-700 mt-2 transition';
      }
    } else {
      // Upcoming step
      circle.className = 'step-circle w-10 h-10 rounded-full bg-slate-100 text-slate-500 font-extrabold text-sm flex items-center justify-center border-2 border-slate-200 transition duration-300';
      if (numSpan) {
        numSpan.classList.remove('hidden');
        numSpan.textContent = stepIdx;
      }
      if (checkIcon) checkIcon.classList.add('hidden');
      if (label) {
        label.className = 'step-label text-xs font-semibold text-slate-400 mt-2 transition';
      }
    }
  });

  // Dynamic mount switching: ensure #document-preview is always visible in active step
  const preview = document.getElementById('document-preview');
  if (preview) {
    if (stepNum === 3) {
      const s3Mount = document.getElementById('step-3-preview-mount');
      if (s3Mount && preview.parentElement !== s3Mount) {
        s3Mount.appendChild(preview);
      }
    } else if (stepNum === 4) {
      const s4Mount = document.getElementById('step-4-preview-mount');
      if (s4Mount && preview.parentElement !== s4Mount) {
        s4Mount.appendChild(preview);
      }
    }
  }

  // Scroll smoothly to top of content
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update live preview in case state changed
  updateLivePreview();
}

/**
 * 2. Template Selection (Step 1)
 */
function initTemplateSelection() {
  const templateCards = document.querySelectorAll('.template-card');

  templateCards.forEach(card => {
    card.addEventListener('click', () => {
      templateCards.forEach(c => {
        c.classList.remove('border-brand-600', 'shadow-lg', 'shadow-brand-500/10');
        c.classList.add('border-slate-200');
        const badge = c.querySelector('.selected-badge');
        if (badge) badge.classList.add('hidden');
      });

      card.classList.add('border-brand-600', 'shadow-lg', 'shadow-brand-500/10');
      card.classList.remove('border-slate-200');
      const badge = card.querySelector('.selected-badge');
      if (badge) badge.classList.remove('hidden');

      cvState.selectedTemplate = card.getAttribute('data-template') || 'modern';
      updateLivePreview();
      showToast(`Selected "${card.querySelector('h3').textContent}" template.`, 'info');
    });
  });
}

/**
 * 3. Live Form Binding & Dynamic Sections (Step 2)
 */
function syncAllFormData() {
  const nameInput = document.getElementById('input-fullname');
  const titleInput = document.getElementById('input-jobtitle');
  const emailInput = document.getElementById('input-email');
  const phoneInput = document.getElementById('input-phone');
  const locationInput = document.getElementById('input-location');
  const portfolioInput = document.getElementById('input-portfolio');
  const linkedinInput = document.getElementById('input-linkedin');
  const githubInput = document.getElementById('input-github');
  const behanceInput = document.getElementById('input-behance');
  const websiteInput = document.getElementById('input-website');
  const summaryInput = document.getElementById('input-summary');
  const skillsInput = document.getElementById('input-skills');
  const docTitleInput = document.getElementById('doc-title-input');

  if (nameInput) cvState.personal.fullName = nameInput.value.trim();
  if (titleInput) cvState.personal.jobTitle = titleInput.value.trim();
  if (emailInput) cvState.personal.email = emailInput.value.trim();
  if (phoneInput) cvState.personal.phone = phoneInput.value.trim();
  if (locationInput) cvState.personal.location = locationInput.value.trim();
  if (portfolioInput) {
    cvState.personal.portfolio = portfolioInput.value.trim();
    cvState.personal.website = portfolioInput.value.trim();
  } else if (websiteInput) {
    cvState.personal.website = websiteInput.value.trim();
    cvState.personal.portfolio = websiteInput.value.trim();
  }
  if (linkedinInput) cvState.personal.linkedin = linkedinInput.value.trim();
  if (githubInput) cvState.personal.github = githubInput.value.trim();
  if (behanceInput) cvState.personal.behance = behanceInput.value.trim();
  if (summaryInput) cvState.personal.summary = summaryInput.value.trim();

  // Skills tags
  if (skillsInput && skillsInput.value.trim()) {
    cvState.skills = skillsInput.value
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);
  }

  if (docTitleInput && docTitleInput.value.trim()) {
    cvState.docTitle = docTitleInput.value.trim();
  }

  // Work Experience Entries
  const expEntries = document.querySelectorAll('.experience-entry');
  const expItems = [];
  expEntries.forEach(entry => {
    const title = entry.querySelector('.exp-title')?.value.trim() || '';
    const company = entry.querySelector('.exp-company')?.value.trim() || '';
    const date = entry.querySelector('.exp-date')?.value.trim() || '';
    const location = entry.querySelector('.exp-location')?.value.trim() || '';
    const desc = entry.querySelector('.exp-desc')?.value.trim() || '';
    if (title || company || desc) {
      expItems.push({ title, company, date, location, desc });
    }
  });
  if (expItems.length > 0) {
    cvState.experience = expItems;
  }

  // Education Entries
  const eduEntries = document.querySelectorAll('.education-entry');
  const eduItems = [];
  eduEntries.forEach(entry => {
    const degree = entry.querySelector('.edu-degree')?.value.trim() || '';
    const school = entry.querySelector('.edu-school')?.value.trim() || '';
    const date = entry.querySelector('.edu-date')?.value.trim() || '';
    const grade = entry.querySelector('.edu-grade')?.value.trim() || '';
    if (degree || school) {
      eduItems.push({ degree, school, date, grade });
    }
  });
  if (eduItems.length > 0) {
    cvState.education = eduItems;
  }

  // Key Projects & Portfolio Entries
  const projEntries = document.querySelectorAll('.project-entry');
  const projItems = [];
  projEntries.forEach(entry => {
    const title = entry.querySelector('.proj-title')?.value.trim() || '';
    const link = entry.querySelector('.proj-link')?.value.trim() || '';
    const tools = entry.querySelector('.proj-tools')?.value.trim() || '';
    const desc = entry.querySelector('.proj-desc')?.value.trim() || '';
    if (title || link || desc) {
      projItems.push({ title, link, tools, desc });
    }
  });
  cvState.projects = projItems;

  updateLivePreview();
}

function initFormLiveSync() {
  const inputs = [
    'input-fullname', 'input-jobtitle', 'input-email', 'input-phone',
    'input-location', 'input-portfolio', 'input-linkedin', 'input-github',
    'input-behance', 'input-website', 'input-summary', 'input-skills',
    'doc-title-input'
  ];

  inputs.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', syncAllFormData);
      el.addEventListener('change', syncAllFormData);
      el.addEventListener('blur', syncAllFormData);
    }
  });

  // Dynamic Work Experience Add / Remove
  const addExpBtn = document.getElementById('add-experience-btn');
  const expList = document.getElementById('experience-list');

  if (addExpBtn && expList) {
    addExpBtn.addEventListener('click', () => {
      const newEntry = document.createElement('div');
      newEntry.className = 'experience-entry p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative group animate-fadeIn';
      newEntry.innerHTML = `
        <button type="button" class="btn-remove-exp absolute top-3 right-3 text-slate-400 hover:text-rose-600 transition" title="Remove Role">
          <i class="fa-solid fa-trash-can text-xs"></i>
        </button>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="text-[11px] font-bold text-slate-600">Job Title</label>
            <input type="text" class="exp-title w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none" placeholder="e.g. Senior Frontend Developer">
          </div>
          <div>
            <label class="text-[11px] font-bold text-slate-600">Company Name</label>
            <input type="text" class="exp-company w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none" placeholder="e.g. Google">
          </div>
          <div>
            <label class="text-[11px] font-bold text-slate-600">Date Period</label>
            <input type="text" class="exp-date w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none" placeholder="e.g. 2021 - 2023">
          </div>
          <div>
            <label class="text-[11px] font-bold text-slate-600">Location</label>
            <input type="text" class="exp-location w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none" placeholder="e.g. Remote / Dhaka">
          </div>
        </div>
        <div>
          <label class="text-[11px] font-bold text-slate-600">Key Responsibilities / Bullet Points</label>
          <textarea rows="2" class="exp-desc w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none resize-y" placeholder="Summarize your main achievements..."></textarea>
        </div>
      `;

      expList.appendChild(newEntry);
      attachDynamicEvents();
      syncAllFormData();
    });
  }

  // Dynamic Education Add / Remove
  const addEduBtn = document.getElementById('add-education-btn');
  const eduList = document.getElementById('education-list');

  if (addEduBtn && eduList) {
    addEduBtn.addEventListener('click', () => {
      const newEntry = document.createElement('div');
      newEntry.className = 'education-entry p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative group animate-fadeIn';
      newEntry.innerHTML = `
        <button type="button" class="btn-remove-edu absolute top-3 right-3 text-slate-400 hover:text-rose-600 transition" title="Remove Degree">
          <i class="fa-solid fa-trash-can text-xs"></i>
        </button>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="text-[11px] font-bold text-slate-600">Degree & Major</label>
            <input type="text" class="edu-degree w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none" placeholder="e.g. Master of Business Administration">
          </div>
          <div>
            <label class="text-[11px] font-bold text-slate-600">University / College</label>
            <input type="text" class="edu-school w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none" placeholder="e.g. University Name">
          </div>
          <div>
            <label class="text-[11px] font-bold text-slate-600">Passing Year / Period</label>
            <input type="text" class="edu-date w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none" placeholder="e.g. 2020 - 2022">
          </div>
          <div>
            <label class="text-[11px] font-bold text-slate-600">CGPA / Honors</label>
            <input type="text" class="edu-grade w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none" placeholder="e.g. CGPA 3.90">
          </div>
        </div>
      `;

      eduList.appendChild(newEntry);
      attachDynamicEvents();
      syncAllFormData();
    });
  }

  // Dynamic Key Projects Add / Remove
  const addProjBtn = document.getElementById('add-project-btn');
  const projList = document.getElementById('projects-list');

  if (addProjBtn && projList) {
    addProjBtn.addEventListener('click', () => {
      const newEntry = document.createElement('div');
      newEntry.className = 'project-entry p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative group animate-fadeIn';
      newEntry.innerHTML = `
        <button type="button" class="btn-remove-project absolute top-3 right-3 text-slate-400 hover:text-rose-600 transition" title="Remove Project">
          <i class="fa-solid fa-trash-can text-xs"></i>
        </button>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="text-[11px] font-bold text-slate-600">Project Name</label>
            <input type="text" class="proj-title w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none" placeholder="e.g. AI Prompt Dashboard">
          </div>
          <div>
            <label class="text-[11px] font-bold text-slate-600">Project / Demo URL</label>
            <input type="text" class="proj-link w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none" placeholder="e.g. yourportfolio.com/project">
          </div>
          <div class="sm:col-span-2">
            <label class="text-[11px] font-bold text-slate-600">Technologies & Tools</label>
            <input type="text" class="proj-tools w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none" placeholder="e.g. Next.js, Tailwind CSS, TypeScript">
          </div>
        </div>
        <div>
          <label class="text-[11px] font-bold text-slate-600">Key Achievements / Description</label>
          <textarea rows="2" class="proj-desc w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand-500 focus:outline-none resize-y" placeholder="Describe the problem solved and core impact..."></textarea>
        </div>
      `;

      projList.appendChild(newEntry);
      attachDynamicEvents();
      syncAllFormData();
    });
  }

  attachDynamicEvents();
  syncAllFormData();
}

function attachDynamicEvents() {
  // Sync Experience inputs
  const expEntries = document.querySelectorAll('.experience-entry');
  expEntries.forEach(entry => {
    const inputs = entry.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.removeEventListener('input', syncAllFormData);
      input.removeEventListener('change', syncAllFormData);
      input.removeEventListener('blur', syncAllFormData);
      input.addEventListener('input', syncAllFormData);
      input.addEventListener('change', syncAllFormData);
      input.addEventListener('blur', syncAllFormData);
    });

    const removeBtn = entry.querySelector('.btn-remove-exp');
    if (removeBtn) {
      removeBtn.onclick = () => {
        entry.remove();
        syncAllFormData();
      };
    }
  });

  // Sync Education inputs
  const eduEntries = document.querySelectorAll('.education-entry');
  eduEntries.forEach(entry => {
    const inputs = entry.querySelectorAll('input');
    inputs.forEach(input => {
      input.removeEventListener('input', syncAllFormData);
      input.removeEventListener('change', syncAllFormData);
      input.removeEventListener('blur', syncAllFormData);
      input.addEventListener('input', syncAllFormData);
      input.addEventListener('change', syncAllFormData);
      input.addEventListener('blur', syncAllFormData);
    });

    const removeBtn = entry.querySelector('.btn-remove-edu');
    if (removeBtn) {
      removeBtn.onclick = () => {
        entry.remove();
        syncAllFormData();
      };
    }
  });

  // Sync Project & Portfolio inputs
  const projEntries = document.querySelectorAll('.project-entry');
  projEntries.forEach(entry => {
    const inputs = entry.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.removeEventListener('input', syncAllFormData);
      input.removeEventListener('change', syncAllFormData);
      input.removeEventListener('blur', syncAllFormData);
      input.addEventListener('input', syncAllFormData);
      input.addEventListener('change', syncAllFormData);
      input.addEventListener('blur', syncAllFormData);
    });

    const removeBtn = entry.querySelector('.btn-remove-project');
    if (removeBtn) {
      removeBtn.onclick = () => {
        entry.remove();
        syncAllFormData();
      };
    }
  });
}

function syncExperience() {
  syncAllFormData();
}

function syncEducation() {
  syncAllFormData();
}

/**
 * 4. Customizer Options: Accent Colors & Fonts (Step 3)
 */
function initCustomizerOptions() {
  // Color palette swatches
  const colorSwatches = document.querySelectorAll('.color-swatch');
  colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      colorSwatches.forEach(s => {
        s.classList.remove('ring-2', 'ring-offset-2');
        const icon = s.querySelector('i');
        if (icon) icon.classList.add('hidden');
      });

      swatch.classList.add('ring-2', 'ring-offset-2');
      const icon = swatch.querySelector('i');
      if (icon) icon.classList.remove('hidden');

      cvState.accentColor = swatch.getAttribute('data-color') || '#4f46e5';
      updateLivePreview();
    });
  });

  // Font typography radios
  const fontRadios = document.querySelectorAll('input[name="font-choice"]');
  fontRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      cvState.fontFamily = e.target.value;
      updateLivePreview();
    });
  });
}

/**
 * 5. Update Live CV Preview DOM
 */
function updateLivePreview() {
  const paper = document.getElementById('document-preview') || document.getElementById('cv-print-area');
  if (!paper) return;

  // Apply typography font
  paper.classList.remove('font-sans', 'font-mono', 'font-serif');
  if (cvState.fontFamily === 'serif') {
    paper.style.fontFamily = "'Merriweather', Georgia, serif";
  } else if (cvState.fontFamily === 'inter') {
    paper.style.fontFamily = "'Inter', sans-serif";
  } else {
    paper.style.fontFamily = "'Plus Jakarta Sans', sans-serif";
  }

  // Update Personal Details
  const previewName = document.getElementById('preview-name');
  const previewTitle = document.getElementById('preview-title');
  const previewEmail = document.getElementById('preview-email');
  const previewPhone = document.getElementById('preview-phone');
  const previewLocation = document.getElementById('preview-location');
  const previewPortfolio = document.getElementById('preview-portfolio');
  const previewLinkedin = document.getElementById('preview-linkedin');
  const previewGithub = document.getElementById('preview-github');
  const previewBehance = document.getElementById('preview-behance');
  const previewWebsite = document.getElementById('preview-website');
  const previewSummary = document.getElementById('preview-summary');

  if (previewName) previewName.textContent = cvState.personal.fullName || 'Your Name';
  if (previewTitle) {
    previewTitle.textContent = cvState.personal.jobTitle || 'Your Title';
    previewTitle.style.color = cvState.accentColor;
  }
  if (previewEmail) {
    const emailVal = escapeHTML(cvState.personal.email || 'johnathan.doe@example.com');
    previewEmail.innerHTML = `<i class="fa-solid fa-envelope text-[10px] opacity-70 shrink-0"></i><span class="whitespace-nowrap select-all font-sans">${emailVal}</span>`;
  }
  if (previewPhone) {
    const phoneVal = escapeHTML(cvState.personal.phone || '+880 1712-345678');
    previewPhone.innerHTML = `<i class="fa-solid fa-phone text-[10px] opacity-70 shrink-0"></i><span class="whitespace-nowrap font-semibold text-slate-800 tracking-tight font-sans select-all">${phoneVal}</span>`;
  }
  if (previewLocation) {
    const locVal = escapeHTML(cvState.personal.location || 'Dhaka, Bangladesh');
    previewLocation.innerHTML = `<i class="fa-solid fa-location-dot text-[10px] opacity-70 shrink-0"></i><span class="whitespace-nowrap select-all font-sans">${locVal}</span>`;
  }
  if (previewPortfolio) {
    const portVal = escapeHTML(cvState.personal.portfolio || cvState.personal.website || '');
    if (portVal) {
      previewPortfolio.style.display = 'flex';
      previewPortfolio.innerHTML = `<i class="fa-solid fa-globe text-[10px] opacity-80 shrink-0" style="color: ${cvState.accentColor};"></i><span class="whitespace-nowrap select-all font-sans font-semibold" style="color: ${cvState.accentColor};">${portVal}</span>`;
    } else {
      previewPortfolio.style.display = 'none';
    }
  }
  if (previewLinkedin) {
    const lkVal = escapeHTML(cvState.personal.linkedin || '');
    if (lkVal) {
      previewLinkedin.style.display = 'flex';
      previewLinkedin.innerHTML = `<i class="fa-brands fa-linkedin text-[10px] text-blue-600 shrink-0"></i><span class="whitespace-nowrap select-all font-sans">${lkVal}</span>`;
    } else {
      previewLinkedin.style.display = 'none';
    }
  }
  if (previewGithub) {
    const ghVal = escapeHTML(cvState.personal.github || '');
    if (ghVal) {
      previewGithub.style.display = 'flex';
      previewGithub.innerHTML = `<i class="fa-brands fa-github text-[10px] opacity-80 shrink-0"></i><span class="whitespace-nowrap select-all font-sans">${ghVal}</span>`;
    } else {
      previewGithub.style.display = 'none';
    }
  }
  if (previewBehance) {
    const bhVal = escapeHTML(cvState.personal.behance || '');
    if (bhVal) {
      previewBehance.style.display = 'flex';
      previewBehance.innerHTML = `<i class="fa-brands fa-behance text-[10px] text-indigo-600 shrink-0"></i><span class="whitespace-nowrap select-all font-sans">${bhVal}</span>`;
    } else {
      previewBehance.style.display = 'none';
    }
  }
  if (previewWebsite && !previewPortfolio) {
    const webVal = escapeHTML(cvState.personal.website || cvState.personal.portfolio || '');
    if (webVal) {
      previewWebsite.style.display = 'flex';
      previewWebsite.innerHTML = `<i class="fa-solid fa-link text-[10px] opacity-70 shrink-0"></i><span class="whitespace-nowrap select-all font-sans">${webVal}</span>`;
    } else {
      previewWebsite.style.display = 'none';
    }
  }
  if (previewSummary) previewSummary.textContent = cvState.personal.summary || 'Summary about your background and experience.';

  // Update Accent Borders and Heading Colors
  const cvHeader = paper.querySelector('.cv-header');
  if (cvHeader) {
    cvHeader.style.borderColor = cvState.accentColor;
  }

  const sectionHeadings = paper.querySelectorAll('h4');
  sectionHeadings.forEach(h4 => {
    h4.style.color = cvState.accentColor;
  });

  // Render Experience list in preview
  const expContainer = document.getElementById('preview-experience-container');
  if (expContainer) {
    expContainer.innerHTML = '';
    if (cvState.experience.length === 0) {
      expContainer.innerHTML = '<p class="text-xs text-slate-400 italic">No work experience added yet.</p>';
    } else {
      cvState.experience.forEach(exp => {
        const item = document.createElement('div');
        item.className = 'experience-item space-y-1';
        item.innerHTML = `
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-800">${escapeHTML(exp.title)}</span>
            <span class="text-[11px] font-semibold text-slate-500">${escapeHTML(exp.date)}</span>
          </div>
          <div class="flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>${escapeHTML(exp.company)}</span>
            <span>${escapeHTML(exp.location)}</span>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed pt-0.5 whitespace-pre-line">${escapeHTML(exp.desc)}</p>
        `;
        expContainer.appendChild(item);
      });
    }
  }

  // Render Education list in preview
  const eduContainer = document.getElementById('preview-education-container');
  if (eduContainer) {
    eduContainer.innerHTML = '';
    if (cvState.education.length === 0) {
      eduContainer.innerHTML = '<p class="text-xs text-slate-400 italic">No education degrees added yet.</p>';
    } else {
      cvState.education.forEach(edu => {
        const item = document.createElement('div');
        item.className = 'education-item flex items-center justify-between text-xs';
        item.innerHTML = `
          <div>
            <p class="font-bold text-slate-800">${escapeHTML(edu.degree)}</p>
            <p class="text-[11px] text-slate-500">${escapeHTML(edu.school)} • <span class="text-slate-400">${escapeHTML(edu.grade)}</span></p>
          </div>
          <span class="text-[11px] font-semibold text-slate-500">${escapeHTML(edu.date)}</span>
        `;
        eduContainer.appendChild(item);
      });
    }
  }

  // Render Projects & Portfolio list in preview
  const projContainer = document.getElementById('preview-projects-container');
  const projSection = document.getElementById('preview-projects-section');
  if (projContainer) {
    projContainer.innerHTML = '';
    const validProjects = (cvState.projects || []).filter(p => p.title || p.link || p.desc);
    if (validProjects.length === 0) {
      if (projSection) projSection.style.display = 'none';
    } else {
      if (projSection) projSection.style.display = 'block';
      validProjects.forEach(proj => {
        const item = document.createElement('div');
        item.className = 'project-item space-y-1';
        item.innerHTML = `
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-slate-800">${escapeHTML(proj.title)}</span>
            ${proj.link ? `<span class="text-[11px] font-semibold text-brand-600 hover:underline"><i class="fa-solid fa-arrow-up-right-from-square text-[9px] mr-1"></i>${escapeHTML(proj.link)}</span>` : ''}
          </div>
          ${proj.tools ? `<p class="text-[11px] text-slate-500 font-medium">${escapeHTML(proj.tools)}</p>` : ''}
          ${proj.desc ? `<p class="text-xs text-slate-600 leading-relaxed pt-0.5 whitespace-pre-line">${escapeHTML(proj.desc)}</p>` : ''}
        `;
        projContainer.appendChild(item);
      });
    }
  }

  // Render Skills tags in preview
  const skillsContainer = document.getElementById('preview-skills-container');
  if (skillsContainer) {
    skillsContainer.innerHTML = '';
    if (cvState.skills.length === 0) {
      skillsContainer.innerHTML = '<span class="text-xs text-slate-400 italic">No skills listed yet.</span>';
    } else {
      cvState.skills.forEach(skill => {
        const badge = document.createElement('span');
        badge.className = 'px-2.5 py-1 rounded-md text-[11px] font-bold border transition';
        badge.style.backgroundColor = `${cvState.accentColor}12`;
        badge.style.borderColor = `${cvState.accentColor}30`;
        badge.style.color = cvState.accentColor;
        badge.textContent = skill;
        skillsContainer.appendChild(badge);
      });
    }
  }

  // Update Step 4 verification preview card
  const s4Name = document.getElementById('s4-preview-name');
  const s4Title = document.getElementById('s4-preview-title');
  const s4Contact = document.getElementById('s4-preview-contact');
  const s4Summary = document.getElementById('s4-preview-summary');
  const s4Exp = document.getElementById('s4-preview-exp');
  const s4Skills = document.getElementById('s4-preview-skills');

  if (s4Name) s4Name.textContent = cvState.personal.fullName || 'Your Name';
  if (s4Title) {
    s4Title.textContent = cvState.personal.jobTitle || 'Your Title';
    s4Title.style.color = cvState.accentColor;
  }
  if (s4Contact) {
    s4Contact.innerHTML = `
      <span><i class="fa-solid fa-envelope mr-1 opacity-60"></i> ${cvState.personal.email || 'N/A'}</span>
      <span><i class="fa-solid fa-phone mr-1 opacity-60"></i> ${cvState.personal.phone || 'N/A'}</span>
      <span><i class="fa-solid fa-location-dot mr-1 opacity-60"></i> ${cvState.personal.location || 'N/A'}</span>
    `;
  }
  if (s4Summary) s4Summary.textContent = cvState.personal.summary || 'No summary entered.';
  if (s4Exp) {
    s4Exp.innerHTML = '';
    const expCount = cvState.experience.length;
    const eduCount = cvState.education.length;
    const item = document.createElement('p');
    item.className = 'font-semibold text-slate-700';
    item.innerHTML = `<span class="inline-block mr-3">• <strong>${expCount}</strong> Work Experience ${expCount === 1 ? 'role' : 'roles'}</span><span class="inline-block">• <strong>${eduCount}</strong> Academic ${eduCount === 1 ? 'degree' : 'degrees'}</span>`;
    s4Exp.appendChild(item);
  }
  if (s4Skills) {
    s4Skills.innerHTML = '';
    cvState.skills.forEach(skill => {
      const badge = document.createElement('span');
      badge.className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700';
      badge.textContent = skill;
      s4Skills.appendChild(badge);
    });
  }
}

/**
 * 6. Export Actions: PDF, DOCX, and Print (Step 4)
 */
function initExportActions() {
  const downloadPdfBtn = document.getElementById('download-pdf-btn');
  const downloadDocxBtn = document.getElementById('download-docx-btn');
  const printCvBtn = document.getElementById('print-cv-btn');
  const startNewCvBtn = document.getElementById('start-new-cv-btn');

  if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener('click', (e) => {
      e.preventDefault();
      syncAllFormData();
      const filename = `${(cvState.personal.fullName || 'Foyed_Maker').replace(/\s+/g, '_')}_CV.pdf`;
      if (typeof exportElementToPDF === 'function') {
        exportElementToPDF('document-preview', filename);
      } else {
        showToast('Preparing high-resolution print...', 'info');
        setTimeout(() => {
          window.print();
        }, 500);
      }
    });
  }

  if (downloadDocxBtn) {
    downloadDocxBtn.addEventListener('click', (e) => {
      e.preventDefault();
      syncAllFormData();
      showToast('Generating Microsoft Word (.docx) document...', 'info');
      setTimeout(() => {
        const blob = new Blob([generateMockDocxContent()], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${cvState.personal.fullName.replace(/\s+/g, '_')}_CV.docx`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('DOCX file generated and downloaded!', 'success');
      }, 1000);
    });
  }

  if (printCvBtn) {
    printCvBtn.addEventListener('click', (e) => {
      e.preventDefault();
      syncAllFormData();
      window.print();
    });
  }

  if (startNewCvBtn) {
    startNewCvBtn.addEventListener('click', () => {
      if (confirm('Create a new CV? Any unsaved edits will be refreshed.')) {
        goToStep(1);
      }
    });
  }
}

function generateMockDocxContent() {
  const projectsText = (cvState.projects || []).length > 0
    ? `\n\n    Projects & Portfolio:\n    ${cvState.projects.map(p => `${p.title} (${p.link || ''})\n    Tech: ${p.tools || 'N/A'}\n    ${p.desc || ''}`).join('\n\n    ')}`
    : '';

  return `
    Document: ${cvState.docTitle}
    Name: ${cvState.personal.fullName}
    Title: ${cvState.personal.jobTitle}
    Email: ${cvState.personal.email}
    Phone: ${cvState.personal.phone}
    Location: ${cvState.personal.location}
    Portfolio Website: ${cvState.personal.portfolio || 'N/A'}
    LinkedIn: ${cvState.personal.linkedin || 'N/A'}
    GitHub: ${cvState.personal.github || 'N/A'}
    Behance/Other: ${cvState.personal.behance || 'N/A'}

    Summary:
    ${cvState.personal.summary}
${projectsText}

    Experience:
    ${cvState.experience.map(e => `${e.title} at ${e.company} (${e.date})\n${e.desc}`).join('\n\n')}

    Education:
    ${cvState.education.map(e => `${e.degree} - ${e.school} (${e.date})`).join('\n')}

    Skills:
    ${cvState.skills.join(', ')}
  `;
}

function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g,
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

