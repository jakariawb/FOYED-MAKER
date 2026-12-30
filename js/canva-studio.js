/**
 * FOYED MAKER - Canva-Style Visual Template Studio (canva-studio.js)
 * Integrated inside Step 1 ("Choose Your CV Template / Choose Your Template")
 * Lets users pick, edit, customize, design from scratch, and download any template (CV, Letter, Invoice, NDA, Certificate, Form, Blank).
 */

(function () {
  'use strict';

  const SAVED_TEMPLATES_KEY = 'foyed_canva_saved_templates_v1';

  const CANVA_TEMPLATES = [
    {
      id: 'modern-cv',
      category: 'cv',
      name: 'Modern Executive CV',
      subtitle: 'Corporate, Tech & Business',
      badge: 'CV • Popular',
      accent: '#4f46e5',
      padding: '14mm 16mm',
      bg: '#ffffff',
      render: (accent) => `
        <div class="canva-block p-1 mb-4 border-b-2 pb-4" data-type="header" style="border-color: ${accent};">
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1 min-w-0">
              <h1 contenteditable="true" class="text-2xl font-black text-slate-900 tracking-tight leading-tight">Johnathan Doe</h1>
              <p contenteditable="true" class="text-sm font-extrabold mt-1 canva-accent-text" style="color: ${accent};">Senior Product Designer</p>
              <p contenteditable="true" class="text-[11px] text-slate-500 mt-1">6+ Years Experience • SaaS Design Systems • UI Architecture</p>
            </div>
            <div class="text-right text-[11px] text-slate-600 space-y-0.5 shrink-0">
              <p contenteditable="true">johnathan.doe@example.com</p>
              <p contenteditable="true">+880 1712-345678</p>
              <p contenteditable="true">Dhaka, Bangladesh</p>
              <p contenteditable="true" class="font-semibold canva-accent-text" style="color: ${accent};">johnathan.design</p>
            </div>
          </div>
        </div>
        <div class="canva-block mb-4" data-type="section">
          <h3 contenteditable="true" class="text-xs font-black uppercase tracking-wider mb-1.5 pb-1 border-b border-slate-200 canva-accent-text" style="color: ${accent};">Professional Summary</h3>
          <p contenteditable="true" class="text-xs text-slate-600 leading-relaxed">Passionate and results-oriented Product Designer with 6+ years of experience crafting intuitive digital user experiences and scalable design systems. Proven record leading cross-functional teams to boost user engagement by 34%.</p>
        </div>
        <div class="canva-block mb-4" data-type="section">
          <h3 contenteditable="true" class="text-xs font-black uppercase tracking-wider mb-2 pb-1 border-b border-slate-200 canva-accent-text" style="color: ${accent};">Work Experience</h3>
          <div class="space-y-3">
            <div>
              <div class="flex justify-between text-xs font-bold text-slate-900">
                <span contenteditable="true">Lead UI/UX Designer — Apex Digital Solutions</span>
                <span contenteditable="true" class="text-slate-500 font-semibold">2022 – Present</span>
              </div>
              <p contenteditable="true" class="text-[11px] text-slate-600 mt-1 leading-relaxed">• Redesigned core SaaS workspace serving 500k+ users, increasing retention by 34%.<br>• Built shared Figma & Tailwind component tokens across 4 engineering teams.</p>
            </div>
            <div>
              <div class="flex justify-between text-xs font-bold text-slate-900">
                <span contenteditable="true">Product Designer — Creative Spark Agency</span>
                <span contenteditable="true" class="text-slate-500 font-semibold">2019 – 2022</span>
              </div>
              <p contenteditable="true" class="text-[11px] text-slate-600 mt-1 leading-relaxed">• Delivered interactive prototypes and responsive interfaces for 25+ global clients.</p>
            </div>
          </div>
        </div>
        <div class="canva-block mb-4" data-type="section">
          <h3 contenteditable="true" class="text-xs font-black uppercase tracking-wider mb-1.5 pb-1 border-b border-slate-200 canva-accent-text" style="color: ${accent};">Education</h3>
          <div class="flex justify-between text-xs">
            <div>
              <p contenteditable="true" class="font-bold text-slate-900">B.Sc. in Computer Science & Engineering</p>
              <p contenteditable="true" class="text-[11px] text-slate-500">University of Dhaka • CGPA: 3.82 / 4.00</p>
            </div>
            <span contenteditable="true" class="text-[11px] font-semibold text-slate-500">2015 – 2019</span>
          </div>
        </div>
        <div class="canva-block" data-type="badges">
          <h3 contenteditable="true" class="text-xs font-black uppercase tracking-wider mb-2 pb-1 border-b border-slate-200 canva-accent-text" style="color: ${accent};">Core Skills</h3>
          <div class="flex flex-wrap gap-1.5">
            <span contenteditable="true" class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">Figma</span>
            <span contenteditable="true" class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">Design Systems</span>
            <span contenteditable="true" class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">UI/UX Research</span>
            <span contenteditable="true" class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">Tailwind CSS</span>
            <span contenteditable="true" class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">HTML5 / JS</span>
            <span contenteditable="true" class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">Prototyping</span>
          </div>
        </div>
      `
    },
    {
      id: 'classic-cv',
      category: 'cv',
      name: 'Classic Traditional CV',
      subtitle: 'Academia, Law & Finance',
      badge: 'CV • Formal',
      accent: '#1e293b',
      padding: '15mm 18mm',
      bg: '#ffffff',
      font: "'Merriweather', Georgia, serif",
      render: (accent) => `
        <div class="canva-block text-center border-b-2 pb-4 mb-5" data-type="header" style="border-color: ${accent};">
          <h1 contenteditable="true" class="text-2xl font-bold tracking-wide text-slate-900 uppercase">Alexander Vance</h1>
          <p contenteditable="true" class="text-xs font-semibold text-slate-600 mt-1">Senior Financial Analyst & Portfolio Strategist</p>
          <p contenteditable="true" class="text-[11px] text-slate-500 mt-1.5">alexander.vance@example.com  |  +880 1811-223344  |  Gulshan-2, Dhaka</p>
        </div>
        <div class="canva-block mb-4" data-type="section">
          <h3 contenteditable="true" class="text-xs font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-2 text-slate-900">Executive Profile</h3>
          <p contenteditable="true" class="text-xs text-slate-700 leading-relaxed">Chartered Financial Analyst with 8+ years advising corporate boards on M&A valuation, sovereign debt portfolios, and risk governance across South Asian capital markets.</p>
        </div>
        <div class="canva-block mb-4" data-type="section">
          <h3 contenteditable="true" class="text-xs font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-2 text-slate-900">Professional Appointments</h3>
          <div class="space-y-3 text-xs">
            <div>
              <div class="flex justify-between font-bold text-slate-900">
                <span contenteditable="true">Vice President, Equity Research — Meridian Capital</span>
                <span contenteditable="true" class="font-normal text-slate-600">2021 – Present</span>
              </div>
              <p contenteditable="true" class="text-[11px] text-slate-700 mt-1 leading-relaxed">• Lead institutional coverage across 18 listed banking and telecommunications enterprises.<br>• Authored quarterly macroeconomic outlook briefs for $450M AUM advisory desk.</p>
            </div>
            <div>
              <div class="flex justify-between font-bold text-slate-900">
                <span contenteditable="true">Associate Analyst — Crestline Advisory Partners</span>
                <span contenteditable="true" class="font-normal text-slate-600">2017 – 2021</span>
              </div>
              <p contenteditable="true" class="text-[11px] text-slate-700 mt-1 leading-relaxed">• Built DCF, LBO, and sensitivity models for cross-border infrastructure investments.</p>
            </div>
          </div>
        </div>
        <div class="canva-block mb-4" data-type="section">
          <h3 contenteditable="true" class="text-xs font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-2 text-slate-900">Academic Credentials</h3>
          <p contenteditable="true" class="text-xs font-bold text-slate-900">Master of Business Administration (Finance) — IBA, University of Dhaka (2017)</p>
          <p contenteditable="true" class="text-[11px] text-slate-600 mt-0.5">Chartered Financial Analyst (CFA) Charterholder • 2020</p>
        </div>
        <div class="canva-block" data-type="section">
          <h3 contenteditable="true" class="text-xs font-bold uppercase tracking-widest border-b border-slate-300 pb-1 mb-2 text-slate-900">Areas of Expertise</h3>
          <p contenteditable="true" class="text-xs text-slate-700">Financial Modeling • Equity Valuation • IFRS Compliance • Bloomberg Terminal • Risk Auditing</p>
        </div>
      `
    },
    {
      id: 'creative-cv',
      category: 'cv',
      name: 'Creative Split CV',
      subtitle: 'Designers, Media & Marketers',
      badge: 'CV • 2-Column',
      accent: '#7c3aed',
      padding: '12mm 14mm',
      bg: '#ffffff',
      render: (accent) => `
        <div class="canva-block grid grid-cols-12 gap-5 items-stretch" data-type="columns">
          <div class="col-span-4 rounded-2xl p-4 text-white space-y-4 canva-accent-bg" style="background: ${accent};">
            <div class="w-16 h-16 rounded-2xl bg-white/20 border-2 border-white/50 flex items-center justify-center text-xl font-black mx-auto">JA</div>
            <div class="text-center">
              <h2 contenteditable="true" class="text-base font-black leading-tight">Johnathan Anderson</h2>
              <p contenteditable="true" class="text-[11px] text-white/85 font-semibold mt-0.5">UI Architect & Brand Lead</p>
            </div>
            <div class="border-t border-white/20 pt-3 space-y-1.5 text-[10px]">
              <p contenteditable="true"><i class="fa-solid fa-envelope mr-1.5"></i>j.anderson@example.com</p>
              <p contenteditable="true"><i class="fa-solid fa-phone mr-1.5"></i>+880 1712-345678</p>
              <p contenteditable="true"><i class="fa-solid fa-location-dot mr-1.5"></i>Dhaka, Bangladesh</p>
              <p contenteditable="true"><i class="fa-solid fa-globe mr-1.5"></i>johnathan.design</p>
            </div>
            <div class="border-t border-white/20 pt-3 space-y-1.5">
              <p contenteditable="true" class="text-[10px] font-black uppercase tracking-wider text-white/90">Toolkit</p>
              <p contenteditable="true" class="text-[10px] leading-relaxed text-white/85">Figma • Adobe XD • After Effects • Tailwind CSS • React UI • Brand Systems</p>
            </div>
            <div class="border-t border-white/20 pt-3 space-y-1">
              <p contenteditable="true" class="text-[10px] font-black uppercase tracking-wider text-white/90">Languages</p>
              <p contenteditable="true" class="text-[10px] text-white/85">English (Fluent)<br>Bengali (Native)</p>
            </div>
          </div>
          <div class="col-span-8 space-y-4 py-1">
            <div>
              <h3 contenteditable="true" class="text-xs font-black uppercase tracking-wider mb-1 canva-accent-text" style="color: ${accent};">About Me</h3>
              <p contenteditable="true" class="text-xs text-slate-600 leading-relaxed">Creative director and product designer turning complex SaaS concepts into memorable, high-converting visual systems and brand experiences.</p>
            </div>
            <div>
              <h3 contenteditable="true" class="text-xs font-black uppercase tracking-wider mb-2 canva-accent-text" style="color: ${accent};">Experience</h3>
              <div class="space-y-2.5 text-xs">
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div class="flex justify-between font-bold text-slate-900">
                    <span contenteditable="true">Lead Designer — Orbit Studio</span>
                    <span contenteditable="true" class="text-[10px] text-slate-500">2022–Now</span>
                  </div>
                  <p contenteditable="true" class="text-[11px] text-slate-600 mt-1">Directed brand identity and UI systems across 14 global web apps.</p>
                </div>
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div class="flex justify-between font-bold text-slate-900">
                    <span contenteditable="true">Visual Designer — PixelForge</span>
                    <span contenteditable="true" class="text-[10px] text-slate-500">2019–2022</span>
                  </div>
                  <p contenteditable="true" class="text-[11px] text-slate-600 mt-1">Crafted marketing campaigns, motion reels, and design kits.</p>
                </div>
              </div>
            </div>
            <div>
              <h3 contenteditable="true" class="text-xs font-black uppercase tracking-wider mb-1 canva-accent-text" style="color: ${accent};">Education</h3>
              <p contenteditable="true" class="text-xs font-bold text-slate-800">B.F.A. in Graphic Design & Visual Media</p>
              <p contenteditable="true" class="text-[11px] text-slate-500">University of Dhaka • 2015 – 2019</p>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'designer-cv',
      category: 'cv',
      name: 'Product Designer CV',
      subtitle: '2-Column ATS A4 Format',
      badge: 'CV • ATS 98%',
      accent: '#4f46e5',
      padding: '12mm 14mm',
      bg: '#ffffff',
      render: (accent) => `
        <div class="canva-block border-b-2 pb-3 mb-4" data-type="header" style="border-color: ${accent};">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h1 contenteditable="true" class="text-2xl font-black text-slate-900 uppercase tracking-tight">Johnathan Anderson</h1>
              <p contenteditable="true" class="text-sm font-extrabold canva-accent-text" style="color: ${accent};">Lead Product Designer & UI Architect</p>
              <p contenteditable="true" class="text-[11px] text-slate-500 mt-0.5">Specialized in Enterprise SaaS, Design Systems, and Conversion-Driven UX</p>
            </div>
            <div class="w-12 h-12 rounded-xl text-white font-black text-base flex items-center justify-center shrink-0 canva-accent-bg" style="background: ${accent};">JA</div>
          </div>
          <div class="flex flex-wrap gap-4 pt-2.5 mt-2.5 border-t border-slate-100 text-[10px] text-slate-600 font-medium">
            <span contenteditable="true">j.anderson@example.com</span>
            <span contenteditable="true">+880 1712-345678</span>
            <span contenteditable="true">Dhaka, Bangladesh</span>
            <span contenteditable="true" class="font-bold canva-accent-text" style="color: ${accent};">johnathan.design</span>
          </div>
        </div>
        <div class="canva-block mb-3" data-type="section">
          <h3 contenteditable="true" class="text-[11px] font-black uppercase tracking-wider text-slate-900 mb-1">Summary</h3>
          <p contenteditable="true" class="text-[11px] text-slate-600 leading-relaxed">Senior Product Designer with 7+ years building scalable user experiences, high-conversion web platforms, and enterprise design systems.</p>
        </div>
        <div class="canva-block grid grid-cols-12 gap-4" data-type="columns">
          <div class="col-span-7 space-y-3">
            <h3 contenteditable="true" class="text-[11px] font-black uppercase tracking-wider border-b border-slate-200 pb-1 text-slate-900">Experience</h3>
            <div>
              <p contenteditable="true" class="text-xs font-bold text-slate-900">Principal Product Designer • TechFlow</p>
              <p contenteditable="true" class="text-[10px] font-semibold canva-accent-text" style="color: ${accent};">2022 – Present • Remote</p>
              <p contenteditable="true" class="text-[10.5px] text-slate-600 mt-1">• Scaled flagship design system across 4 web apps, cutting UI dev time by 35%.</p>
            </div>
            <div>
              <p contenteditable="true" class="text-xs font-bold text-slate-900">Senior UX Designer • CloudPeak</p>
              <p contenteditable="true" class="text-[10px] font-semibold canva-accent-text" style="color: ${accent};">2019 – 2022 • Austin, TX</p>
              <p contenteditable="true" class="text-[10.5px] text-slate-600 mt-1">• Led prototypes for 15+ Fortune 500 enterprise SaaS clients.</p>
            </div>
          </div>
          <div class="col-span-5 space-y-3 border-l border-slate-200 pl-3">
            <div>
              <h3 contenteditable="true" class="text-[11px] font-black uppercase tracking-wider border-b border-slate-200 pb-1 text-slate-900 mb-1.5">Skills</h3>
              <p contenteditable="true" class="text-[10.5px] text-slate-600 leading-relaxed">Figma, Design Systems, Wireframing, Prototyping, HTML5/CSS3, Tailwind CSS, JavaScript ES6, WCAG 2.1 AA</p>
            </div>
            <div>
              <h3 contenteditable="true" class="text-[11px] font-black uppercase tracking-wider border-b border-slate-200 pb-1 text-slate-900 mb-1.5">Education</h3>
              <p contenteditable="true" class="text-[11px] font-bold text-slate-900">B.Sc. in Human-Computer Interaction</p>
              <p contenteditable="true" class="text-[10px] text-slate-500">University of Washington • GPA 3.86/4.0</p>
            </div>
            <div>
              <h3 contenteditable="true" class="text-[11px] font-black uppercase tracking-wider border-b border-slate-200 pb-1 text-slate-900 mb-1.5">Certificates</h3>
              <p contenteditable="true" class="text-[10.5px] text-slate-700">NN/g UX Master Certified • CSPO</p>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'cover-letter',
      category: 'letter',
      name: 'Job Cover Letter',
      subtitle: 'Formal Application Letterhead',
      badge: 'Letter',
      accent: '#7c3aed',
      padding: '18mm 20mm',
      bg: '#ffffff',
      render: (accent) => `
        <div class="canva-block mb-6" data-type="accent-bar">
          <div class="h-2 w-full rounded-full canva-accent-bg" style="background: ${accent};"></div>
        </div>
        <div class="canva-block flex justify-between items-start border-b border-slate-200 pb-5 mb-6" data-type="header">
          <div>
            <h1 contenteditable="true" class="text-2xl font-black text-slate-900">Johnathan Doe</h1>
            <p contenteditable="true" class="text-sm font-bold canva-accent-text" style="color: ${accent};">Senior Product Designer</p>
          </div>
          <div class="text-right text-xs text-slate-500 space-y-0.5">
            <p contenteditable="true">johnathan.doe@example.com</p>
            <p contenteditable="true">+880 1712-345678</p>
            <p contenteditable="true">Banani, Dhaka 1213, Bangladesh</p>
          </div>
        </div>
        <div class="canva-block mb-5 text-xs text-slate-700 space-y-1" data-type="text">
          <p contenteditable="true" class="font-bold text-slate-900 mb-3">December 14, 2026</p>
          <p contenteditable="true" class="font-bold text-slate-900 text-sm">Sarah Jenkins</p>
          <p contenteditable="true">Head of Human Resources</p>
          <p contenteditable="true" class="font-semibold">Apex Global Technologies</p>
          <p contenteditable="true" class="text-slate-500">Level 9, Tech Avenue, Gulshan-2, Dhaka</p>
        </div>
        <div class="canva-block mb-4 border-b border-slate-100 pb-2" data-type="heading">
          <p contenteditable="true" class="text-xs font-extrabold uppercase tracking-wide text-slate-900">
            <span class="canva-accent-text" style="color: ${accent};">Subject: </span>Application for Senior Product Designer Position (Ref: #ENG-904)
          </p>
        </div>
        <div class="canva-block mb-5 space-y-3 text-xs text-slate-700 leading-relaxed" data-type="text">
          <p contenteditable="true" class="font-bold text-slate-900">Dear Ms. Jenkins,</p>
          <p contenteditable="true">I am writing to express my strong enthusiasm for the Senior Product Designer role at Apex Global Technologies. With over seven years of experience building high-traffic SaaS platforms and design systems, I am eager to contribute to your product team.</p>
          <p contenteditable="true">Throughout my career, I have led comprehensive redesigns serving 500,000+ monthly active users, improving task completion speed by 35% and reducing churn by 18%.</p>
          <p contenteditable="true">Thank you for your time and consideration. I welcome the opportunity to discuss how my background aligns with your upcoming roadmap.</p>
        </div>
        <div class="canva-block pt-4 space-y-3" data-type="signature">
          <p contenteditable="true" class="text-xs font-semibold text-slate-800">Sincerely,</p>
          <p contenteditable="true" class="font-serif italic text-lg font-bold canva-accent-text" style="color: ${accent};">Johnathan Doe</p>
          <div class="w-36 h-px bg-slate-300"></div>
          <p contenteditable="true" class="text-xs font-bold text-slate-900 uppercase">Johnathan Doe</p>
        </div>
      `
    },
    {
      id: 'tax-invoice',
      category: 'invoice',
      name: 'Freelance & Agency Invoice',
      subtitle: 'Billing, VAT & Line Items',
      badge: 'Invoice',
      accent: '#0891b2',
      padding: '16mm 18mm',
      bg: '#ffffff',
      render: (accent) => `
        <div class="canva-block flex justify-between items-start border-b-2 border-slate-900 pb-5 mb-5" data-type="header">
          <div>
            <h1 contenteditable="true" class="text-xl font-black text-slate-900">Foyed Creative Studio</h1>
            <p contenteditable="true" class="text-xs text-slate-500 mt-1">Level 4, Silicon Tower, Gulshan 1, Dhaka</p>
            <p contenteditable="true" class="text-xs text-slate-500">billing@foyedstudio.com • +880 1700-112233</p>
          </div>
          <div class="text-right">
            <span contenteditable="true" class="text-3xl font-black tracking-tight block canva-accent-text" style="color: ${accent};">INVOICE</span>
            <p contenteditable="true" class="text-xs font-bold text-slate-700 mt-1">Invoice #: INV-2026-0042</p>
            <p contenteditable="true" class="text-xs text-slate-500">Issue Date: Dec 14, 2026</p>
            <p contenteditable="true" class="text-xs font-semibold text-slate-700">Due Date: Dec 28, 2026</p>
          </div>
        </div>
        <div class="canva-block bg-slate-50 p-4 rounded-xl border border-slate-200 mb-5 flex justify-between text-xs" data-type="box">
          <div>
            <span class="text-[10px] font-bold uppercase text-slate-400 block mb-1">Billed To:</span>
            <p contenteditable="true" class="font-bold text-slate-900 text-sm">Apex Global Ventures</p>
            <p contenteditable="true" class="text-slate-600">Attn: Michael Roberts • New York, NY</p>
          </div>
          <div class="text-right">
            <span class="text-[10px] font-bold uppercase text-slate-400 block mb-1">Payment Method:</span>
            <p contenteditable="true" class="font-bold text-slate-800">Bank Wire / SWIFT</p>
            <p contenteditable="true" class="text-slate-500 font-mono">Ref: PO-98124</p>
          </div>
        </div>
        <div class="canva-block mb-5" data-type="table">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="border-b-2 border-slate-200 text-slate-500 uppercase text-[10px] font-extrabold">
                <th class="py-2 px-2">Description</th>
                <th class="py-2 px-2 text-center">Qty</th>
                <th class="py-2 px-2 text-right">Rate</th>
                <th class="py-2 px-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr>
                <td contenteditable="true" class="py-2.5 px-2 font-medium text-slate-800">Enterprise SaaS UI/UX Design System</td>
                <td contenteditable="true" class="py-2.5 px-2 text-center">1</td>
                <td contenteditable="true" class="py-2.5 px-2 text-right">$1,800.00</td>
                <td contenteditable="true" class="py-2.5 px-2 text-right font-bold">$1,800.00</td>
              </tr>
              <tr>
                <td contenteditable="true" class="py-2.5 px-2 font-medium text-slate-800">Responsive Tailwind & HTML5 Templates</td>
                <td contenteditable="true" class="py-2.5 px-2 text-center">10</td>
                <td contenteditable="true" class="py-2.5 px-2 text-right">$45.00</td>
                <td contenteditable="true" class="py-2.5 px-2 text-right font-bold">$450.00</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="canva-block flex justify-end mb-6" data-type="text">
          <div class="w-60 space-y-1.5 text-xs">
            <div class="flex justify-between text-slate-600"><span>Subtotal:</span><span contenteditable="true" class="font-bold text-slate-900">$2,250.00</span></div>
            <div class="flex justify-between text-slate-600"><span>Tax (10%):</span><span contenteditable="true" class="font-bold text-slate-900">$225.00</span></div>
            <div class="border-t-2 border-slate-900 pt-2 flex justify-between text-sm font-black">
              <span>Total Due:</span><span contenteditable="true" class="canva-accent-text" style="color: ${accent};">$2,475.00</span>
            </div>
          </div>
        </div>
        <div class="canva-block border-t border-slate-200 pt-4 text-[11px] text-slate-500" data-type="text">
          <p contenteditable="true" class="font-bold text-slate-800">Payment Instructions:</p>
          <p contenteditable="true">Please remit payment to Foyed Creative Studio • IBAN: FOYED-US-89230193 • Thank you for your business!</p>
        </div>
      `
    },
    {
      id: 'mutual-nda',
      category: 'agreement',
      name: 'Standard Mutual NDA',
      subtitle: 'Legal Agreement & Signatures',
      badge: 'Agreement',
      accent: '#0f172a',
      padding: '16mm 18mm',
      bg: '#ffffff',
      render: (accent) => `
        <div class="canva-block text-center border-b-2 pb-4 mb-5" data-type="header" style="border-color: ${accent};">
          <p contenteditable="true" class="text-[10px] font-bold uppercase tracking-widest text-slate-500">Confidential Legal Instrument</p>
          <h1 contenteditable="true" class="text-xl font-black text-slate-900 uppercase mt-1">Mutual Non-Disclosure Agreement (NDA)</h1>
          <p contenteditable="true" class="text-xs text-slate-500 mt-1">Effective Date: December 14, 2026</p>
        </div>
        <div class="canva-block mb-4 text-xs text-slate-700 leading-relaxed" data-type="text">
          <p contenteditable="true">This Mutual Non-Disclosure Agreement ("Agreement") is entered into between <strong>Foyed Innovations Ltd.</strong> ("First Party") and <strong>[Recipient / Partner Name]</strong> ("Second Party") for the purpose of preventing unauthorized disclosure of Confidential Information.</p>
        </div>
        <div class="canva-block mb-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200" data-type="section">
          <h4 contenteditable="true" class="text-xs font-extrabold text-slate-900 mb-1">1. Definition of Confidential Information</h4>
          <p contenteditable="true" class="text-[11px] text-slate-600 leading-relaxed">"Confidential Information" includes all proprietary source code, financial projections, business strategies, client rosters, and technical documentation disclosed in written, oral, or digital form.</p>
        </div>
        <div class="canva-block mb-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200" data-type="section">
          <h4 contenteditable="true" class="text-xs font-extrabold text-slate-900 mb-1">2. Obligations & Term</h4>
          <p contenteditable="true" class="text-[11px] text-slate-600 leading-relaxed">Both parties agree to maintain strict confidentiality for a period of <strong>three (3) years</strong> from the Effective Date and shall not disclose information to third parties without prior written consent.</p>
        </div>
        <div class="canva-block mb-6 p-3.5 rounded-xl bg-slate-50 border border-slate-200" data-type="section">
          <h4 contenteditable="true" class="text-xs font-extrabold text-slate-900 mb-1">3. Governing Law</h4>
          <p contenteditable="true" class="text-[11px] text-slate-600 leading-relaxed">This Agreement shall be governed by and construed in accordance with applicable corporate and commercial statutes.</p>
        </div>
        <div class="canva-block grid grid-cols-2 gap-8 pt-6 border-t border-slate-200" data-type="signature">
          <div>
            <p contenteditable="true" class="font-serif italic text-base font-bold text-slate-800 mb-1">Authorized Signatory</p>
            <div class="h-px bg-slate-400 mb-1.5"></div>
            <p contenteditable="true" class="text-xs font-bold text-slate-900">First Party Signature & Date</p>
          </div>
          <div>
            <p contenteditable="true" class="font-serif italic text-base font-bold text-slate-800 mb-1">Partner Signatory</p>
            <div class="h-px bg-slate-400 mb-1.5"></div>
            <p contenteditable="true" class="text-xs font-bold text-slate-900">Second Party Signature & Date</p>
          </div>
        </div>
      `
    },
    {
      id: 'achievement-cert',
      category: 'certificate',
      name: 'Achievement Certificate',
      subtitle: 'Ornate Border & Gold Seal',
      badge: 'Certificate',
      accent: '#d97706',
      padding: '14mm 16mm',
      bg: '#fffdf7',
      render: (accent) => `
        <div class="canva-block border-4 border-double p-8 rounded-lg text-center space-y-6" data-type="box" style="border-color: ${accent};">
          <div class="space-y-1">
            <p contenteditable="true" class="text-xs font-extrabold uppercase tracking-[0.25em] canva-accent-text" style="color: ${accent};">Foyed Academy & Professional Institute</p>
            <h1 contenteditable="true" class="text-3xl font-black text-slate-900 tracking-tight uppercase pt-2">Certificate of Excellence</h1>
            <p contenteditable="true" class="text-xs text-slate-500 uppercase tracking-widest pt-1">This credential is proudly presented to</p>
          </div>
          <div class="py-3 border-b-2 border-slate-300 max-w-md mx-auto">
            <h2 contenteditable="true" class="text-3xl font-serif italic font-bold text-slate-900">Johnathan Anderson</h2>
          </div>
          <p contenteditable="true" class="text-xs text-slate-600 leading-relaxed max-w-lg mx-auto">
            In recognition of outstanding mastery, project leadership, and successful completion of the <strong>Advanced UI/UX Architecture & Design Systems</strong> intensive track with distinction.
          </p>
          <div class="flex items-end justify-between pt-8 px-4">
            <div class="text-center w-40">
              <p contenteditable="true" class="font-serif italic text-sm font-bold text-slate-800 mb-1">Dr. Sarah Rahman</p>
              <div class="h-px bg-slate-400 mb-1"></div>
              <p contenteditable="true" class="text-[10px] font-bold uppercase text-slate-500">Program Director</p>
            </div>
            <div class="w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg canva-accent-bg" style="background: ${accent};">
              <i class="fa-solid fa-award text-2xl"></i>
            </div>
            <div class="text-center w-40">
              <p contenteditable="true" class="text-xs font-bold text-slate-800 mb-1">Dec 14, 2026</p>
              <div class="h-px bg-slate-400 mb-1"></div>
              <p contenteditable="true" class="text-[10px] font-bold uppercase text-slate-500">Date & Registry ID</p>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'admission-form',
      category: 'form',
      name: 'Registration & Admission Form',
      subtitle: 'Structured Fields & Photo Slot',
      badge: 'Form',
      accent: '#2563eb',
      padding: '14mm 16mm',
      bg: '#ffffff',
      render: (accent) => `
        <div class="canva-block flex items-center justify-between border-b-2 pb-4 mb-5" data-type="header" style="border-color: ${accent};">
          <div>
            <span contenteditable="true" class="text-[10px] font-black uppercase tracking-widest canva-accent-text" style="color: ${accent};">Official Application Sheet</span>
            <h1 contenteditable="true" class="text-xl font-black text-slate-900 mt-0.5">Candidate Registration Form</h1>
            <p contenteditable="true" class="text-xs text-slate-500">Form Ref: FM-REG-2026 • Please fill in block letters</p>
          </div>
          <div class="w-24 h-28 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center text-[10px] text-slate-400 font-bold text-center p-2">
            <span contenteditable="true">Passport Photo</span>
          </div>
        </div>
        <div class="canva-block mb-5" data-type="table">
          <table class="w-full text-xs border border-slate-300 border-collapse">
            <tbody>
              <tr>
                <td class="border border-slate-300 bg-slate-50 p-2.5 font-bold w-1/3">Full Name</td>
                <td contenteditable="true" class="border border-slate-300 p-2.5">Enter full legal name</td>
              </tr>
              <tr>
                <td class="border border-slate-300 bg-slate-50 p-2.5 font-bold">Date of Birth & Gender</td>
                <td contenteditable="true" class="border border-slate-300 p-2.5">DD / MM / YYYY  •  Male / Female</td>
              </tr>
              <tr>
                <td class="border border-slate-300 bg-slate-50 p-2.5 font-bold">Phone & Email</td>
                <td contenteditable="true" class="border border-slate-300 p-2.5">+880 1XXX-XXXXXX  •  email@example.com</td>
              </tr>
              <tr>
                <td class="border border-slate-300 bg-slate-50 p-2.5 font-bold">Present Address</td>
                <td contenteditable="true" class="border border-slate-300 p-2.5">House, Road, Area, City, Postal Code</td>
              </tr>
              <tr>
                <td class="border border-slate-300 bg-slate-50 p-2.5 font-bold">Program / Track</td>
                <td contenteditable="true" class="border border-slate-300 p-2.5">Full-Time Executive Cohort 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="canva-block p-3.5 rounded-xl bg-slate-50 border border-slate-200 mb-6 text-xs text-slate-700" data-type="text">
          <p contenteditable="true" class="font-bold text-slate-900 mb-1">Applicant Declaration</p>
          <p contenteditable="true" class="text-[11px] leading-relaxed">I hereby declare that all details furnished above are true and accurate to the best of my knowledge.</p>
        </div>
        <div class="canva-block flex justify-between pt-4" data-type="signature">
          <div class="w-44">
            <div class="h-px bg-slate-400 mb-1"></div>
            <p contenteditable="true" class="text-[11px] font-bold text-slate-700">Applicant Signature</p>
          </div>
          <div class="w-44 text-right">
            <div class="h-px bg-slate-400 mb-1"></div>
            <p contenteditable="true" class="text-[11px] font-bold text-slate-700">Authorized Officer</p>
          </div>
        </div>
      `
    },
    {
      id: 'business-proposal',
      category: 'agreement',
      name: 'Business Proposal Cover',
      subtitle: 'Executive Pitch & Scope',
      badge: 'Proposal',
      accent: '#4338ca',
      padding: '14mm 16mm',
      bg: '#ffffff',
      render: (accent) => `
        <div class="canva-block rounded-2xl p-6 text-white mb-6 canva-accent-bg" data-type="header" style="background: ${accent};">
          <span contenteditable="true" class="text-[10px] font-bold uppercase tracking-widest bg-white/15 px-2.5 py-1 rounded-full">Project Proposal • 2026</span>
          <h1 contenteditable="true" class="text-3xl font-black tracking-tight mt-4 leading-tight">Digital Transformation & Web Platform Proposal</h1>
          <p contenteditable="true" class="text-xs text-white/85 mt-2">Prepared for <strong>[Client Organization]</strong> • Submitted by Foyed Creative Agency</p>
        </div>
        <div class="canva-block mb-4" data-type="section">
          <h3 contenteditable="true" class="text-xs font-black uppercase tracking-wider mb-1.5 canva-accent-text" style="color: ${accent};">Executive Overview</h3>
          <p contenteditable="true" class="text-xs text-slate-600 leading-relaxed">Our team proposes a modern, high-speed web architecture tailored to streamline client onboarding, automate document workflows, and boost conversion rates by 40%.</p>
        </div>
        <div class="canva-block grid grid-cols-3 gap-3 mb-5" data-type="columns">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <p contenteditable="true" class="text-[10px] font-bold text-slate-400 uppercase">Phase 01</p>
            <p contenteditable="true" class="text-xs font-extrabold text-slate-900 mt-0.5">UX Discovery</p>
            <p contenteditable="true" class="text-[10.5px] text-slate-600 mt-1">Wireframes, user flows & architecture</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <p contenteditable="true" class="text-[10px] font-bold text-slate-400 uppercase">Phase 02</p>
            <p contenteditable="true" class="text-xs font-extrabold text-slate-900 mt-0.5">Engineering</p>
            <p contenteditable="true" class="text-[10.5px] text-slate-600 mt-1">Frontend UI, REST APIs & security</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <p contenteditable="true" class="text-[10px] font-bold text-slate-400 uppercase">Phase 03</p>
            <p contenteditable="true" class="text-xs font-extrabold text-slate-900 mt-0.5">Launch & QA</p>
            <p contenteditable="true" class="text-[10.5px] text-slate-600 mt-1">Performance tuning & deployment</p>
          </div>
        </div>
        <div class="canva-block border-t border-slate-200 pt-4 flex justify-between text-xs text-slate-600" data-type="text">
          <span contenteditable="true"><strong>Estimated Investment:</strong> $4,500 USD</span>
          <span contenteditable="true"><strong>Timeline:</strong> 6 Weeks</span>
        </div>
      `
    },
    {
      id: 'blank-canvas',
      category: 'blank',
      name: 'Blank A4 Studio Sheet',
      subtitle: 'Build Your Own From Scratch',
      badge: 'Custom',
      accent: '#4f46e5',
      padding: '16mm 18mm',
      bg: '#ffffff',
      render: (accent) => `
        <div class="canva-block mb-4" data-type="heading">
          <h1 contenteditable="true" class="text-2xl font-black text-slate-900">Your Custom Document Title</h1>
          <p contenteditable="true" class="text-xs font-semibold mt-1 canva-accent-text" style="color: ${accent};">Click any text to edit, or use the Text, Elements, Colors & Uploads tools on the left to build your own template.</p>
        </div>
        <div class="canva-block mb-4" data-type="divider">
          <div class="h-0.5 w-full bg-slate-200"></div>
        </div>
        <div class="canva-block" data-type="text">
          <p contenteditable="true" class="text-xs text-slate-600 leading-relaxed">Start typing your custom content here, add sections, drag badges or uploaded logos anywhere on this A4 sheet, and export directly as PDF or PNG.</p>
        </div>
      `
    }
  ];

  // Studio runtime state
  const studio = {
    currentTemplateId: 'modern-cv',
    currentCategory: 'all',
    searchQuery: '',
    activeTab: 'templates',
    zoom: 0.8,
    accentColor: '#4f46e5',
    selectedEl: null,
    history: [],
    historyIdx: -1,
    isFullscreen: false,
    initialized: false
  };

  function getSavedTemplates() {
    try {
      const raw = localStorage.getItem(SAVED_TEMPLATES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveTemplatesList(list) {
    try {
      localStorage.setItem(SAVED_TEMPLATES_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('Could not save template to localStorage:', e);
    }
  }

  function getCanvas() {
    return document.getElementById('canva-a4-canvas');
  }

  function pushHistory() {
    const canvas = getCanvas();
    if (!canvas) return;

    const snapshot = {
      html: canvas.innerHTML,
      bg: canvas.style.backgroundColor || '#ffffff',
      font: canvas.style.fontFamily || "'Plus Jakarta Sans', sans-serif",
      padding: canvas.style.padding || '14mm 16mm'
    };

    // Trim future redo states
    if (studio.historyIdx < studio.history.length - 1) {
      studio.history = studio.history.slice(0, studio.historyIdx + 1);
    }
    const last = studio.history[studio.history.length - 1];
    if (last && last.html === snapshot.html && last.bg === snapshot.bg && last.font === snapshot.font && last.padding === snapshot.padding) {
      return;
    }
    studio.history.push(snapshot);
    if (studio.history.length > 40) studio.history.shift();
    studio.historyIdx = studio.history.length - 1;
    updateUndoRedoButtons();
  }

  function applyHistorySnapshot(snap) {
    const canvas = getCanvas();
    if (!canvas || !snap) return;
    canvas.innerHTML = snap.html;
    canvas.style.backgroundColor = snap.bg;
    canvas.style.fontFamily = snap.font;
    canvas.style.padding = snap.padding;
    deselectBlock();
    wireCanvasInteractions();
    updateUndoRedoButtons();
  }

  function undo() {
    if (studio.historyIdx > 0) {
      studio.historyIdx--;
      applyHistorySnapshot(studio.history[studio.historyIdx]);
    }
  }

  function redo() {
    if (studio.historyIdx < studio.history.length - 1) {
      studio.historyIdx++;
      applyHistorySnapshot(studio.history[studio.historyIdx]);
    }
  }

  function updateUndoRedoButtons() {
    const uBtn = document.getElementById('canva-undo-btn');
    const rBtn = document.getElementById('canva-redo-btn');
    if (uBtn) uBtn.disabled = studio.historyIdx <= 0;
    if (rBtn) rBtn.disabled = studio.historyIdx >= studio.history.length - 1;
  }

  function loadTemplate(templateId, skipToast = false) {
    const canvas = getCanvas();
    if (!canvas) return;

    let tpl = CANVA_TEMPLATES.find(t => t.id === templateId);
    let customSaved = null;
    if (!tpl) {
      customSaved = getSavedTemplates().find(t => t.id === templateId);
    }

    if (!tpl && !customSaved) {
      tpl = CANVA_TEMPLATES[0];
    }

    studio.currentTemplateId = templateId;
    deselectBlock();

    if (customSaved) {
      canvas.innerHTML = customSaved.html;
      canvas.style.backgroundColor = customSaved.bg || '#ffffff';
      canvas.style.fontFamily = customSaved.font || "'Plus Jakarta Sans', sans-serif";
      canvas.style.padding = customSaved.padding || '14mm 16mm';
      studio.accentColor = customSaved.accent || '#4f46e5';
      const titleInput = document.getElementById('canva-doc-title');
      if (titleInput) titleInput.value = customSaved.name;
    } else {
      studio.accentColor = tpl.accent;
      canvas.style.backgroundColor = tpl.bg || '#ffffff';
      canvas.style.fontFamily = tpl.font || "'Plus Jakarta Sans', sans-serif";
      canvas.style.padding = tpl.padding || '14mm 16mm';
      canvas.innerHTML = tpl.render(tpl.accent);
      const titleInput = document.getElementById('canva-doc-title');
      if (titleInput) titleInput.value = tpl.name;
    }

    const activeNameBadge = document.getElementById('canva-active-tpl-name');
    if (activeNameBadge) {
      activeNameBadge.textContent = (customSaved || tpl).name;
    }

    wireCanvasInteractions();
    pushHistory();
    renderTemplatesDrawer();

    if (!skipToast && typeof showToast === 'function') {
      showToast(`Loaded "${(customSaved || tpl).name}" into Canva Studio.`, 'info');
    }
  }

  function selectBlock(el) {
    if (!el || !el.classList.contains('canva-block')) return;
    if (studio.selectedEl && studio.selectedEl !== el) {
      studio.selectedEl.classList.remove('canva-selected');
      removeBlockChrome(studio.selectedEl);
    }
    studio.selectedEl = el;
    el.classList.add('canva-selected');
    ensureBlockChrome(el);
    syncInspectorFromElement(el);
  }

  function deselectBlock() {
    if (studio.selectedEl) {
      studio.selectedEl.classList.remove('canva-selected');
      removeBlockChrome(studio.selectedEl);
      studio.selectedEl = null;
    }
    syncInspectorFromElement(null);
  }

  function removeBlockChrome(el) {
    el.querySelectorAll(':scope > .canva-ui-only').forEach(ui => ui.remove());
  }

  function ensureBlockChrome(el) {
    removeBlockChrome(el);
    const pill = document.createElement('div');
    pill.className = 'canva-ui-only canva-drag-pill';
    const isFree = el.getAttribute('data-free') === 'true';
    pill.innerHTML = `
      <span class="canva-pill-drag" title="${isFree ? 'Drag anywhere' : 'Selected block'}"><i class="fa-solid fa-up-down-left-right"></i></span>
      ${!isFree ? `
        <button type="button" data-action="up" title="Move Up"><i class="fa-solid fa-arrow-up"></i></button>
        <button type="button" data-action="down" title="Move Down"><i class="fa-solid fa-arrow-down"></i></button>
      ` : ''}
      <button type="button" data-action="dup" title="Duplicate"><i class="fa-regular fa-clone"></i></button>
      <button type="button" data-action="del" title="Delete"><i class="fa-regular fa-trash-can"></i></button>
    `;
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      const btn = e.target.closest('button');
      if (!btn) return;
      const act = btn.getAttribute('data-action');
      if (act === 'up') moveBlock(el, -1);
      if (act === 'down') moveBlock(el, 1);
      if (act === 'dup') duplicateBlock(el);
      if (act === 'del') deleteBlock(el);
    });
    el.appendChild(pill);

    if (isFree) {
      const resizeHandle = document.createElement('div');
      resizeHandle.className = 'canva-ui-only canva-resize-handle';
      resizeHandle.title = 'Drag to resize';
      el.appendChild(resizeHandle);
    }
  }

  function moveBlock(el, dir) {
    if (!el || !el.parentElement) return;
    if (dir < 0 && el.previousElementSibling) {
      el.parentElement.insertBefore(el, el.previousElementSibling);
      pushHistory();
    } else if (dir > 0 && el.nextElementSibling) {
      el.parentElement.insertBefore(el.nextElementSibling, el);
      pushHistory();
    }
  }

  function duplicateBlock(el) {
    if (!el || !el.parentElement) return;
    removeBlockChrome(el);
    const clone = el.cloneNode(true);
    clone.classList.remove('canva-selected');
    if (clone.getAttribute('data-free') === 'true') {
      const left = parseFloat(clone.style.left || '40') + 20;
      const top = parseFloat(clone.style.top || '40') + 20;
      clone.style.left = `${left}px`;
      clone.style.top = `${top}px`;
    }
    el.parentElement.insertBefore(clone, el.nextSibling);
    wireBlockEvents(clone);
    selectBlock(clone);
    pushHistory();
  }

  function deleteBlock(el) {
    if (!el || !el.parentElement) return;
    if (studio.selectedEl === el) studio.selectedEl = null;
    el.remove();
    syncInspectorFromElement(null);
    pushHistory();
  }

  function wireBlockEvents(block) {
    if (!block || block.dataset.canvaWired === '1') return;
    block.dataset.canvaWired = '1';

    block.addEventListener('mousedown', (e) => {
      // Ignore toolbar clicks inside pill
      if (e.target.closest('.canva-ui-only')) return;
      selectBlock(block);

      const isFree = block.getAttribute('data-free') === 'true';
      if (!isFree) return;

      // If user clicked directly inside text already focused, allow text selection unless dragging the pill/border
      const editableTarget = e.target.closest('[contenteditable="true"]');
      const dragPill = e.target.closest('.canva-pill-drag');
      if (editableTarget && document.activeElement === editableTarget && !dragPill) {
        return;
      }

      startFreeDrag(e, block);
    });

    block.addEventListener('mousedown', (e) => {
      const handle = e.target.closest('.canva-resize-handle');
      if (handle) {
        e.stopPropagation();
        e.preventDefault();
        startFreeResize(e, block);
      }
    });

    block.querySelectorAll('[contenteditable="true"]').forEach(ed => {
      ed.addEventListener('blur', () => {
        pushHistory();
      });
    });
  }

  function startFreeDrag(e, block) {
    // Allow drag if clicking image, shape, drag pill, or block edge
    const editable = e.target.closest('[contenteditable="true"]');
    if (editable && e.target === editable && !e.target.closest('.canva-pill-drag')) {
      // Wait for small move threshold so single click focuses text, drag moves box
    }
    const startX = e.clientX;
    const startY = e.clientY;
    const origLeft = parseFloat(block.style.left || block.offsetLeft || 20);
    const origTop = parseFloat(block.style.top || block.offsetTop || 20);
    let moved = false;

    function onMove(ev) {
      const dx = (ev.clientX - startX) / studio.zoom;
      const dy = (ev.clientY - startY) / studio.zoom;
      if (!moved && Math.hypot(dx, dy) < 4) return;
      moved = true;
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      block.style.left = `${Math.max(0, Math.round(origLeft + dx))}px`;
      block.style.top = `${Math.max(0, Math.round(origTop + dy))}px`;
    }

    function onUp() {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      if (moved) pushHistory();
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }

  function startFreeResize(e, block) {
    const startX = e.clientX;
    const startY = e.clientY;
    const origW = block.offsetWidth;
    const origH = block.offsetHeight;

    function onMove(ev) {
      const dx = (ev.clientX - startX) / studio.zoom;
      const dy = (ev.clientY - startY) / studio.zoom;
      const newW = Math.max(40, Math.round(origW + dx));
      const newH = Math.max(28, Math.round(origH + dy));
      block.style.width = `${newW}px`;
      if (block.getAttribute('data-type') === 'image' || block.getAttribute('data-type') === 'shape') {
        block.style.height = `${newH}px`;
      }
    }

    function onUp() {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      pushHistory();
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }

  function wireCanvasInteractions() {
    const canvas = getCanvas();
    if (!canvas) return;
    canvas.querySelectorAll('.canva-block').forEach(b => {
      b.dataset.canvaWired = '0';
      wireBlockEvents(b);
    });
  }

  function rgbToHex(rgb) {
    if (!rgb || rgb === 'transparent' || rgb === 'rgba(0, 0, 0, 0)') return '#ffffff';
    if (rgb.startsWith('#')) return rgb;
    const m = rgb.match(/\d+/g);
    if (!m || m.length < 3) return '#0f172a';
    return '#' + m.slice(0, 3).map(x => parseInt(x, 10).toString(16).padStart(2, '0')).join('');
  }

  function getActiveEditableTarget(block) {
    if (!block) return null;
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const node = sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
      if (node && block.contains(node)) {
        return node.closest('[contenteditable="true"]') || block;
      }
    }
    return block.querySelector('[contenteditable="true"]') || block;
  }

  function syncInspectorFromElement(el) {
    const labelEl = document.getElementById('canva-selected-label');
    const freeBtn = document.getElementById('canva-toggle-free-btn');
    const sizeEl = document.getElementById('canva-font-size');
    const textColorEl = document.getElementById('canva-text-color');
    const fillColorEl = document.getElementById('canva-fill-color');

    if (!el) {
      if (labelEl) labelEl.textContent = 'Page Canvas';
      if (freeBtn) freeBtn.classList.remove('bg-indigo-600', 'text-white');
      return;
    }

    const type = (el.getAttribute('data-type') || 'block').toUpperCase();
    if (labelEl) labelEl.textContent = type;

    if (freeBtn) {
      const isFree = el.getAttribute('data-free') === 'true';
      freeBtn.classList.toggle('bg-indigo-600', isFree);
      freeBtn.classList.toggle('text-white', isFree);
    }

    const target = getActiveEditableTarget(el);
    const cs = window.getComputedStyle(target);
    if (sizeEl) sizeEl.value = Math.round(parseFloat(cs.fontSize) || 12);
    if (textColorEl) textColorEl.value = rgbToHex(cs.color);
    if (fillColorEl) fillColorEl.value = rgbToHex(window.getComputedStyle(el).backgroundColor);
  }

  function addBlock(kind, payload = {}) {
    const canvas = getCanvas();
    if (!canvas) return;
    const block = document.createElement('div');
    const accent = studio.accentColor || '#4f46e5';

    if (kind === 'heading') {
      block.className = 'canva-block mb-3';
      block.setAttribute('data-type', 'heading');
      block.innerHTML = `<h2 contenteditable="true" class="text-xl font-black text-slate-900">New Section Heading</h2>`;
    } else if (kind === 'subheading') {
      block.className = 'canva-block mb-2';
      block.setAttribute('data-type', 'subheading');
      block.innerHTML = `<h3 contenteditable="true" class="text-sm font-extrabold uppercase tracking-wider canva-accent-text" style="color: ${accent};">Subheading Title</h3>`;
    } else if (kind === 'paragraph') {
      block.className = 'canva-block mb-3';
      block.setAttribute('data-type', 'text');
      block.innerHTML = `<p contenteditable="true" class="text-xs text-slate-600 leading-relaxed">Click here to write or edit your custom paragraph text. Adjust font, size, color, or drag freely from the top toolbar.</p>`;
    } else if (kind === 'bullets') {
      block.className = 'canva-block mb-3';
      block.setAttribute('data-type', 'text');
      block.innerHTML = `<p contenteditable="true" class="text-xs text-slate-700 leading-relaxed">• Key achievement or bullet point one<br>• Measurable result with metrics (e.g. +35% growth)<br>• Relevant skill or credential highlight</p>`;
    } else if (kind === 'cv-section') {
      block.className = 'canva-block mb-4';
      block.setAttribute('data-type', 'section');
      block.innerHTML = `
        <h3 contenteditable="true" class="text-xs font-black uppercase tracking-wider mb-1.5 pb-1 border-b border-slate-200 canva-accent-text" style="color: ${accent};">Custom CV Section</h3>
        <div class="flex justify-between text-xs font-bold text-slate-900">
          <span contenteditable="true">Role / Project Title — Organization</span>
          <span contenteditable="true" class="text-slate-500 font-semibold">2024 – 2026</span>
        </div>
        <p contenteditable="true" class="text-[11px] text-slate-600 mt-1 leading-relaxed">• Describe your core contributions, deliverables, and impact here.</p>
      `;
    } else if (kind === 'two-col') {
      block.className = 'canva-block grid grid-cols-2 gap-4 mb-4';
      block.setAttribute('data-type', 'columns');
      block.innerHTML = `
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <h4 contenteditable="true" class="text-xs font-bold text-slate-900 mb-1">Left Column</h4>
          <p contenteditable="true" class="text-[11px] text-slate-600">Edit left column details here.</p>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
          <h4 contenteditable="true" class="text-xs font-bold text-slate-900 mb-1">Right Column</h4>
          <p contenteditable="true" class="text-[11px] text-slate-600">Edit right column details here.</p>
        </div>
      `;
    } else if (kind === 'floating-text') {
      block.className = 'canva-block p-2 rounded-lg';
      block.setAttribute('data-type', 'text');
      block.setAttribute('data-free', 'true');
      block.style.cssText = 'position: absolute; left: 60px; top: 80px; width: 240px; z-index: 20;';
      block.innerHTML = `<p contenteditable="true" class="text-sm font-bold text-slate-900">Floating Text Box (Drag Me)</p>`;
    } else if (kind === 'badges') {
      block.className = 'canva-block mb-4';
      block.setAttribute('data-type', 'badges');
      block.innerHTML = `
        <div class="flex flex-wrap gap-1.5">
          <span contenteditable="true" class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">Skill One</span>
          <span contenteditable="true" class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">Skill Two</span>
          <span contenteditable="true" class="px-2.5 py-1 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">Skill Three</span>
        </div>
      `;
    } else if (kind === 'accent-bar') {
      block.className = 'canva-block mb-4';
      block.setAttribute('data-type', 'shape');
      block.innerHTML = `<div class="h-2 w-full rounded-full canva-accent-bg" style="background: ${accent};"></div>`;
    } else if (kind === 'divider') {
      block.className = 'canva-block my-3';
      block.setAttribute('data-type', 'divider');
      block.innerHTML = `<div class="h-px w-full bg-slate-300"></div>`;
    } else if (kind === 'card-box') {
      block.className = 'canva-block p-4 rounded-xl bg-slate-50 border border-slate-200 mb-4';
      block.setAttribute('data-type', 'box');
      block.innerHTML = `
        <h4 contenteditable="true" class="text-xs font-extrabold text-slate-900 mb-1">Highlighted Info Box</h4>
        <p contenteditable="true" class="text-[11px] text-slate-600">Edit text or change fill color from the toolbar above.</p>
      `;
    } else if (kind === 'monogram') {
      block.className = 'canva-block rounded-full flex items-center justify-center text-white font-black text-lg shadow-md canva-accent-bg';
      block.setAttribute('data-type', 'shape');
      block.setAttribute('data-free', 'true');
      block.style.cssText = `position: absolute; left: 620px; top: 45px; width: 64px; height: 64px; background: ${accent}; z-index: 25;`;
      block.innerHTML = `<span contenteditable="true">FM</span>`;
    } else if (kind === 'seal') {
      block.className = 'canva-block rounded-full flex items-center justify-center text-white shadow-lg';
      block.setAttribute('data-type', 'shape');
      block.setAttribute('data-free', 'true');
      block.style.cssText = `position: absolute; left: 590px; top: 820px; width: 72px; height: 72px; background: #d97706; z-index: 25;`;
      block.innerHTML = `<i class="fa-solid fa-award text-2xl"></i>`;
    } else if (kind === 'signature') {
      block.className = 'canva-block pt-4 mb-4';
      block.setAttribute('data-type', 'signature');
      block.innerHTML = `
        <p contenteditable="true" class="font-serif italic text-lg font-bold canva-accent-text mb-1" style="color: ${accent};">Johnathan Doe</p>
        <div class="w-40 h-px bg-slate-400 mb-1"></div>
        <p contenteditable="true" class="text-xs font-bold text-slate-900">Authorized Signature & Date</p>
      `;
    } else if (kind === 'table') {
      block.className = 'canva-block mb-4';
      block.setAttribute('data-type', 'table');
      block.innerHTML = `
        <table class="w-full text-xs border border-slate-300 border-collapse">
          <thead>
            <tr class="bg-slate-100 font-bold text-slate-800">
              <th contenteditable="true" class="border border-slate-300 p-2 text-left">Column 1</th>
              <th contenteditable="true" class="border border-slate-300 p-2 text-left">Column 2</th>
              <th contenteditable="true" class="border border-slate-300 p-2 text-right">Column 3</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td contenteditable="true" class="border border-slate-300 p-2">Item A</td>
              <td contenteditable="true" class="border border-slate-300 p-2">Details</td>
              <td contenteditable="true" class="border border-slate-300 p-2 text-right">$100.00</td>
            </tr>
            <tr>
              <td contenteditable="true" class="border border-slate-300 p-2">Item B</td>
              <td contenteditable="true" class="border border-slate-300 p-2">Details</td>
              <td contenteditable="true" class="border border-slate-300 p-2 text-right">$200.00</td>
            </tr>
          </tbody>
        </table>
      `;
    } else if (kind === 'image' && payload.src) {
      block.className = `canva-block overflow-hidden shadow-md border-2 border-white ${payload.shape === 'circle' ? 'rounded-full' : 'rounded-xl'}`;
      block.setAttribute('data-type', 'image');
      block.setAttribute('data-free', 'true');
      block.style.cssText = 'position: absolute; left: 560px; top: 45px; width: 110px; height: 110px; z-index: 30; background: #f8fafc;';
      block.innerHTML = `<img src="${payload.src}" alt="Uploaded" class="w-full h-full object-cover pointer-events-none select-none" />`;
    }

    canvas.appendChild(block);
    wireBlockEvents(block);
    selectBlock(block);
    pushHistory();
  }

  function applyGlobalAccent(colorHex) {
    const canvas = getCanvas();
    if (!canvas) return;
    studio.accentColor = colorHex;
    canvas.querySelectorAll('.canva-accent-text').forEach(el => {
      el.style.color = colorHex;
    });
    canvas.querySelectorAll('.canva-accent-bg').forEach(el => {
      el.style.background = colorHex;
      el.style.backgroundColor = colorHex;
    });
    canvas.querySelectorAll('[data-type="header"], [data-type="box"]').forEach(el => {
      if (el.style.borderColor) {
        el.style.borderColor = colorHex;
      }
    });
    pushHistory();
  }

  function renderTemplatesDrawer() {
    const grid = document.getElementById('canva-templates-list');
    if (!grid) return;

    const saved = getSavedTemplates();
    const allItems = [
      ...CANVA_TEMPLATES.map(t => ({ ...t, isSaved: false })),
      ...saved.map(s => ({ ...s, category: 'saved', isSaved: true }))
    ];

    const filtered = allItems.filter(item => {
      const matchCat = studio.currentCategory === 'all' || item.category === studio.currentCategory;
      const q = studio.searchQuery.trim().toLowerCase();
      const matchQ = !q || item.name.toLowerCase().includes(q) || (item.subtitle || '').toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">No templates found in this filter.</p>`;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const isActive = studio.currentTemplateId === item.id;
      return `
        <div class="canva-tpl-card p-3 rounded-xl border ${isActive ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-200' : 'border-slate-200 bg-white hover:border-indigo-300'} cursor-pointer transition group" data-tpl-id="${item.id}">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 mb-1">
                <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background: ${item.accent || '#4f46e5'};"></span>
                <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 truncate">${item.badge || (item.isSaved ? 'Saved' : item.category)}</span>
              </div>
              <h5 class="text-xs font-extrabold text-slate-900 group-hover:text-indigo-600 truncate">${item.name}</h5>
              <p class="text-[10px] text-slate-500 truncate mt-0.5">${item.subtitle || 'Custom user template'}</p>
            </div>
            ${item.isSaved ? `
              <button type="button" class="canva-delete-saved text-slate-400 hover:text-rose-600 p-1 text-xs" data-del-id="${item.id}" title="Delete saved template">
                <i class="fa-regular fa-trash-can"></i>
              </button>
            ` : `
              <span class="text-[10px] font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition">Edit</span>
            `}
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.canva-tpl-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const delBtn = e.target.closest('.canva-delete-saved');
        if (delBtn) {
          e.stopPropagation();
          const delId = delBtn.getAttribute('data-del-id');
          const remaining = getSavedTemplates().filter(s => s.id !== delId);
          saveTemplatesList(remaining);
          renderTemplatesDrawer();
          if (typeof showToast === 'function') showToast('Saved template deleted.', 'info');
          return;
        }
        const tplId = card.getAttribute('data-tpl-id');
        loadTemplate(tplId);
      });
    });
  }

  function setZoom(newZoom) {
    studio.zoom = Math.min(1.25, Math.max(0.45, Math.round(newZoom * 100) / 100));
    const wrap = document.getElementById('canva-zoom-wrap');
    const label = document.getElementById('canva-zoom-label');
    if (wrap) {
      wrap.style.transform = `scale(${studio.zoom})`;
      wrap.style.transformOrigin = 'top center';
      // Compensate outer height when zoomed out
      wrap.style.marginBottom = `${Math.round((studio.zoom - 1) * 1123)}px`;
    }
    if (label) label.textContent = `${Math.round(studio.zoom * 100)}%`;
  }

  function bindToolbarAndSidebar() {
    // Left icon rail tabs
    document.querySelectorAll('.canva-rail-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        studio.activeTab = tab;
        document.querySelectorAll('.canva-rail-btn').forEach(b => b.classList.remove('active', 'bg-indigo-600', 'text-white'));
        btn.classList.add('active', 'bg-indigo-600', 'text-white');
        document.querySelectorAll('.canva-drawer-pane').forEach(pane => {
          pane.classList.toggle('hidden', pane.getAttribute('data-pane') !== tab);
        });
      });
    });

    // Template category pills & search
    document.querySelectorAll('.canva-cat-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.canva-cat-pill').forEach(p => {
          p.classList.remove('bg-indigo-600', 'text-white');
          p.classList.add('bg-slate-100', 'text-slate-600');
        });
        pill.classList.add('bg-indigo-600', 'text-white');
        pill.classList.remove('bg-slate-100', 'text-slate-600');
        studio.currentCategory = pill.getAttribute('data-cat');
        renderTemplatesDrawer();
      });
    });

    const tplSearch = document.getElementById('canva-tpl-search');
    if (tplSearch) {
      tplSearch.addEventListener('input', () => {
        studio.searchQuery = tplSearch.value;
        renderTemplatesDrawer();
      });
    }

    // Add Element / Text buttons
    document.querySelectorAll('[data-add-block]').forEach(btn => {
      btn.addEventListener('click', () => {
        addBlock(btn.getAttribute('data-add-block'));
      });
    });

    // Photo / Logo upload
    const uploadInput = document.getElementById('canva-image-upload');
    if (uploadInput) {
      uploadInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const shapeEl = document.querySelector('input[name="canva-img-shape"]:checked');
        const shape = shapeEl ? shapeEl.value : 'circle';
        const reader = new FileReader();
        reader.onload = () => {
          addBlock('image', { src: reader.result, shape });
          uploadInput.value = '';
        };
        reader.readAsDataURL(file);
      });
    }

    // Global Accent Swatches & Picker
    document.querySelectorAll('.canva-accent-swatch').forEach(sw => {
      sw.addEventListener('click', () => {
        applyGlobalAccent(sw.getAttribute('data-color'));
      });
    });
    const customAccent = document.getElementById('canva-accent-picker');
    if (customAccent) {
      customAccent.addEventListener('input', () => applyGlobalAccent(customAccent.value));
    }

    // Page Background & Font & Padding
    document.querySelectorAll('.canva-bg-swatch').forEach(sw => {
      sw.addEventListener('click', () => {
        const canvas = getCanvas();
        if (canvas) {
          canvas.style.backgroundColor = sw.getAttribute('data-bg');
          pushHistory();
        }
      });
    });
    const bgPicker = document.getElementById('canva-bg-picker');
    if (bgPicker) {
      bgPicker.addEventListener('input', () => {
        const canvas = getCanvas();
        if (canvas) canvas.style.backgroundColor = bgPicker.value;
      });
      bgPicker.addEventListener('change', pushHistory);
    }

    const globalFont = document.getElementById('canva-global-font');
    if (globalFont) {
      globalFont.addEventListener('change', () => {
        const canvas = getCanvas();
        if (canvas) {
          canvas.style.fontFamily = globalFont.value;
          pushHistory();
        }
      });
    }

    const paddingSlider = document.getElementById('canva-padding-slider');
    if (paddingSlider) {
      paddingSlider.addEventListener('input', () => {
        const canvas = getCanvas();
        const val = paddingSlider.value;
        const lbl = document.getElementById('canva-padding-val');
        if (lbl) lbl.textContent = `${val}mm`;
        if (canvas) canvas.style.padding = `${val}mm`;
      });
      paddingSlider.addEventListener('change', pushHistory);
    }

    // Selected Element Formatting Ribbon
    const fontSelect = document.getElementById('canva-el-font');
    if (fontSelect) {
      fontSelect.addEventListener('change', () => {
        const target = studio.selectedEl ? getActiveEditableTarget(studio.selectedEl) : getCanvas();
        if (target) {
          target.style.fontFamily = fontSelect.value;
          pushHistory();
        }
      });
    }

    const sizeInput = document.getElementById('canva-font-size');
    if (sizeInput) {
      sizeInput.addEventListener('change', () => {
        const target = getActiveEditableTarget(studio.selectedEl);
        if (target) {
          target.style.fontSize = `${Math.max(8, Math.min(72, parseInt(sizeInput.value, 10) || 12))}px`;
          pushHistory();
        }
      });
    }
    document.getElementById('canva-size-minus')?.addEventListener('click', () => {
      const target = getActiveEditableTarget(studio.selectedEl);
      if (!target) return;
      const cur = Math.round(parseFloat(window.getComputedStyle(target).fontSize) || 12);
      const next = Math.max(8, cur - 1);
      target.style.fontSize = `${next}px`;
      if (sizeInput) sizeInput.value = next;
      pushHistory();
    });
    document.getElementById('canva-size-plus')?.addEventListener('click', () => {
      const target = getActiveEditableTarget(studio.selectedEl);
      if (!target) return;
      const cur = Math.round(parseFloat(window.getComputedStyle(target).fontSize) || 12);
      const next = Math.min(72, cur + 1);
      target.style.fontSize = `${next}px`;
      if (sizeInput) sizeInput.value = next;
      pushHistory();
    });

    // Bold / Italic / Underline
    document.getElementById('canva-bold-btn')?.addEventListener('click', () => {
      const target = getActiveEditableTarget(studio.selectedEl);
      if (!target) return;
      const w = window.getComputedStyle(target).fontWeight;
      target.style.fontWeight = (parseInt(w, 10) >= 700 || w === 'bold') ? '400' : '800';
      pushHistory();
    });
    document.getElementById('canva-italic-btn')?.addEventListener('click', () => {
      const target = getActiveEditableTarget(studio.selectedEl);
      if (!target) return;
      target.style.fontStyle = window.getComputedStyle(target).fontStyle === 'italic' ? 'normal' : 'italic';
      pushHistory();
    });
    document.getElementById('canva-underline-btn')?.addEventListener('click', () => {
      const target = getActiveEditableTarget(studio.selectedEl);
      if (!target) return;
      const td = window.getComputedStyle(target).textDecorationLine;
      target.style.textDecoration = td.includes('underline') ? 'none' : 'underline';
      pushHistory();
    });

    // Align buttons
    document.querySelectorAll('[data-canva-align]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = getActiveEditableTarget(studio.selectedEl);
        if (!target) return;
        target.style.textAlign = btn.getAttribute('data-canva-align');
        pushHistory();
      });
    });

    // Text & Fill Color pickers
    const textColor = document.getElementById('canva-text-color');
    if (textColor) {
      textColor.addEventListener('input', () => {
        const target = getActiveEditableTarget(studio.selectedEl);
        if (target) target.style.color = textColor.value;
      });
      textColor.addEventListener('change', pushHistory);
    }
    const fillColor = document.getElementById('canva-fill-color');
    if (fillColor) {
      fillColor.addEventListener('input', () => {
        if (studio.selectedEl) studio.selectedEl.style.backgroundColor = fillColor.value;
      });
      fillColor.addEventListener('change', pushHistory);
    }

    // Toggle Free Drag vs Flow Block
    document.getElementById('canva-toggle-free-btn')?.addEventListener('click', () => {
      const el = studio.selectedEl;
      if (!el) return;
      const isFree = el.getAttribute('data-free') === 'true';
      if (isFree) {
        el.removeAttribute('data-free');
        el.style.position = '';
        el.style.left = '';
        el.style.top = '';
        el.style.width = '';
        el.style.zIndex = '';
      } else {
        const rectTop = el.offsetTop;
        const rectLeft = el.offsetLeft;
        const rectW = el.offsetWidth;
        el.setAttribute('data-free', 'true');
        el.style.position = 'absolute';
        el.style.left = `${rectLeft}px`;
        el.style.top = `${rectTop}px`;
        el.style.width = `${rectW}px`;
        el.style.zIndex = '30';
      }
      ensureBlockChrome(el);
      syncInspectorFromElement(el);
      pushHistory();
    });

    // Duplicate & Delete from top ribbon
    document.getElementById('canva-dup-btn')?.addEventListener('click', () => {
      if (studio.selectedEl) duplicateBlock(studio.selectedEl);
    });
    document.getElementById('canva-del-btn')?.addEventListener('click', () => {
      if (studio.selectedEl) deleteBlock(studio.selectedEl);
    });

    // Undo / Redo / Reset / Save
    document.getElementById('canva-undo-btn')?.addEventListener('click', undo);
    document.getElementById('canva-redo-btn')?.addEventListener('click', redo);
    document.getElementById('canva-reset-btn')?.addEventListener('click', () => {
      loadTemplate(studio.currentTemplateId);
    });
    document.getElementById('canva-save-tpl-btn')?.addEventListener('click', () => {
      const canvas = getCanvas();
      if (!canvas) return;
      const titleInput = document.getElementById('canva-doc-title');
      const customName = (titleInput && titleInput.value.trim()) || 'My Custom Template';
      deselectBlock();
      const saved = getSavedTemplates();
      const newEntry = {
        id: `saved-${Date.now()}`,
        name: customName,
        subtitle: `Saved ${new Date().toLocaleDateString()}`,
        badge: 'Saved',
        accent: studio.accentColor,
        bg: canvas.style.backgroundColor || '#ffffff',
        font: canvas.style.fontFamily || "'Plus Jakarta Sans', sans-serif",
        padding: canvas.style.padding || '14mm 16mm',
        html: canvas.innerHTML
      };
      saved.unshift(newEntry);
      saveTemplatesList(saved);
      studio.currentTemplateId = newEntry.id;
      renderTemplatesDrawer();

      // Sync saved document to Django backend if available
      fetch('http://127.0.0.1:8000/api/documents/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: customName,
          doc_type: 'custom',
          template_slug: studio.currentTemplateId,
          accent: newEntry.accent,
          bg: newEntry.bg,
          font: newEntry.font,
          padding: newEntry.padding,
          html: newEntry.html
        })
      }).catch(() => {});

      if (typeof showToast === 'function') {
        showToast(`Saved "${customName}" under "My Saved" templates!`, 'success');
      }
    });

    // Zoom controls
    document.getElementById('canva-zoom-in')?.addEventListener('click', () => setZoom(studio.zoom + 0.1));
    document.getElementById('canva-zoom-out')?.addEventListener('click', () => setZoom(studio.zoom - 0.1));

    // Fullscreen toggle
    document.getElementById('canva-fullscreen-btn')?.addEventListener('click', () => {
      const shell = document.getElementById('canva-studio-shell');
      if (!shell) return;
      studio.isFullscreen = !studio.isFullscreen;
      shell.classList.toggle('canva-fullscreen', studio.isFullscreen);
      const icon = document.querySelector('#canva-fullscreen-btn i');
      if (icon) {
        icon.className = studio.isFullscreen ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
      }
      setZoom(studio.isFullscreen ? 0.9 : 0.8);
    });

    // Export PDF / PNG / Print
    function logExportToDjango(format, filename) {
      fetch('http://127.0.0.1:8000/api/exports/log/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          format,
          filename,
          template_slug: studio.currentTemplateId
        })
      }).catch(() => {});
    }

    document.getElementById('canva-download-pdf-btn')?.addEventListener('click', () => {
      deselectBlock();
      const titleInput = document.getElementById('canva-doc-title');
      const baseName = ((titleInput && titleInput.value.trim()) || 'Foyed_Template').replace(/[^a-zA-Z0-9_-]+/g, '_');
      logExportToDjango('pdf', `${baseName}.pdf`);
      if (typeof exportElementToPDF === 'function') {
        exportElementToPDF('canva-a4-canvas', `${baseName}.pdf`);
      } else {
        window.print();
      }
    });

    document.getElementById('canva-download-png-btn')?.addEventListener('click', () => {
      deselectBlock();
      const titleInput = document.getElementById('canva-doc-title');
      const baseName = ((titleInput && titleInput.value.trim()) || 'Foyed_Template').replace(/[^a-zA-Z0-9_-]+/g, '_');
      logExportToDjango('png', `${baseName}.png`);
      if (typeof exportElementToPNG === 'function') {
        exportElementToPNG('canva-a4-canvas', `${baseName}.png`);
      }
    });

    document.getElementById('canva-print-btn')?.addEventListener('click', () => {
      deselectBlock();
      const canvas = getCanvas();
      if (!canvas) return window.print();
      const w = window.open('', '_blank');
      if (!w) return window.print();
      const cssBase = new URL('css/tailwind.css', window.location.href).href;
      const styleBase = new URL('css/style.css', window.location.href).href;
      w.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Print Template</title>
          <link rel="stylesheet" href="${cssBase}">
          <link rel="stylesheet" href="${styleBase}">
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Merriweather:wght@400;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
          <style>@page { size: A4 portrait; margin: 0; } body { margin: 0; padding: 0; } .canva-ui-only { display: none !important; }</style>
        </head>
        <body>
          <div style="width:210mm; min-height:297mm; box-sizing:border-box; padding:${canvas.style.padding}; background:${canvas.style.backgroundColor}; font-family:${canvas.style.fontFamily};">
            ${canvas.innerHTML}
          </div>
          <script>setTimeout(() => { window.print(); }, 600);<\/script>
        </body>
        </html>
      `);
      w.document.close();
    });

    // Click empty area on canvas viewport to deselect
    document.getElementById('canva-viewport')?.addEventListener('mousedown', (e) => {
      if (!e.target.closest('.canva-block')) {
        deselectBlock();
      }
    });

    // Sync top 3 CV template cards with Canva Studio
    document.querySelectorAll('#step-1 .template-card[data-template]').forEach(card => {
      card.addEventListener('click', () => {
        const key = card.getAttribute('data-template');
        const map = { modern: 'modern-cv', classic: 'classic-cv', creative: 'creative-cv' };
        if (map[key]) {
          loadTemplate(map[key], true);
        }
      });
    });

    // Keyboard shortcuts (Ctrl+Z, Ctrl+Y, Delete when not typing)
    document.addEventListener('keydown', (e) => {
      const step1 = document.getElementById('step-1');
      if (!step1 || step1.classList.contains('hidden')) return;
      const inInput = e.target.closest('input, textarea, select, [contenteditable="true"]');
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !inInput) {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y' && !inInput) {
        e.preventDefault();
        redo();
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && !inInput && studio.selectedEl) {
        e.preventDefault();
        deleteBlock(studio.selectedEl);
      }
    });
  }

  function initCanvaStudio() {
    if (studio.initialized || !getCanvas()) return;
    studio.initialized = true;

    bindToolbarAndSidebar();

    // Check URL parameter ?tpl=... so templates.html can open any template directly here
    const params = new URLSearchParams(window.location.search);
    const tplParam = params.get('tpl');
    const initialTpl = tplParam || 'modern-cv';

    setZoom(window.innerWidth < 768 ? 0.45 : 0.8);
    loadTemplate(initialTpl, true);
    renderTemplatesDrawer();

    if (tplParam) {
      const studioEl = document.getElementById('canva-studio-shell');
      if (studioEl) {
        setTimeout(() => studioEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
      }
    }
  }

  window.FoyedCanvaStudio = {
    init: initCanvaStudio,
    loadTemplate,
    addBlock,
    undo,
    redo
  };

  document.addEventListener('DOMContentLoaded', initCanvaStudio);
})();
