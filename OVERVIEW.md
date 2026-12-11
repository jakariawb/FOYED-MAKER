# Foyed Maker - Project Architecture & Technical Overview

> **Foyed Maker** is an interactive, modern frontend SaaS document creation and management platform built with HTML5, Tailwind CSS, custom Vanilla JavaScript, and high-fidelity client-side PDF generation.
> 
> Designed strictly following the **FOYED MAKER Website Structure Plan** blueprint and **Section 6. Website Pages and URL Structure**.

---

## 📑 Table of Contents
1. [Core Features & Capabilities](#core-features--capabilities)
2. [Section 6: URL & Directory Architecture](#section-6-url--directory-architecture)
3. [Application File Structure](#application-file-structure)
4. [Detailed Breakdown of Modules](#detailed-breakdown-of-modules)
5. [Client-Side PDF Generation Pipeline](#client-side-pdf-generation-pipeline)
6. [Design System & Global Highlight System](#design-system--global-highlight-system)
7. [How to Run & Deploy](#how-to-run--deploy)

---

## 🌟 1. Core Features & Capabilities

- **Multi-Document Studio Engines**:
  - **CV & Resume Maker**: 4-step stepper studio with live form syncing, font customization, accent color selection, and ATS-friendly A4 output.
  - **Letter & Application Maker**: Dedicated studio with pre-loaded presets (Job Application / Cover Letter, Resignation Letter, Formal Leave Request) and live letterhead preview.
  - **Invoice & Receipt Maker**: Real-time billing math engine (Quantity × Rate, line item addition/deletion, Tax/VAT %, Discount %, Grand Total, and currency switching: $, ৳, €, £).
- **Master Template Directory**:
  - Filterable by categories (`cv`, `letter`, `agreement`, `invoice`, `certificate`).
  - URL Query Auto-Routing (`templates.html?cat=letter`, etc.).
  - Real-time instant title & description search.
- **User Account & Document Management**:
  - Modern glassmorphism Auth center (`login.html`) with Sign In, Create Account, and Password Reset Modal.
  - Dashboard UI (`dashboard.html`) with responsive sidebar, document overview, search filtering, edit/delete actions, and quick export.
- **Pristine A4 ISO 216 Output**:
  - Output documents strictly formatted to **210mm × 297mm**.
  - Direct vector PDF export via `html2pdf.js` with zero coordinate cropping, high-DPI scaling, and full-screen generation status.
- **High-Visibility Input Box Highlight System**:
  - Unified across all forms: solid high-contrast borders, subtle depth, smooth hover glow, dual-ring luminous focus, and active label lighting.
  - Interactive live document in-place text editing (`contenteditable="true"`) with automatic clean stripping during PDF export.

---

## 🌐 2. Section 6: URL & Directory Architecture

The project implements the complete URL hierarchy outlined in Section 6:

```
foyedmaker.com/
│
├── /about/                           --> index.html#how-it-works
├── /contact/                         --> index.html#faq
├── /pricing/                         --> index.html#pricing
├── /how-it-works/                    --> index.html#how-it-works
├── /faq/                             --> index.html#faq
│
├── /document-maker/                  --> index.html#popular-tools
│   ├── /cv-maker/                    --> cv-maker.html
│   ├── /resume-maker/                --> cv-maker.html
│   ├── /letter-maker/                --> letter-maker.html
│   ├── /application-maker/           --> letter-maker.html
│   ├── /agreement-maker/             --> templates.html?cat=agreement
│   ├── /contract-maker/              --> templates.html?cat=agreement
│   ├── /form-maker/                  --> templates.html
│   ├── /invoice-maker/               --> invoice-maker.html
│   ├── /receipt-maker/               --> invoice-maker.html
│   ├── /certificate-maker/           --> templates.html?cat=certificate
│   ├── /business-document-maker/     --> invoice-maker.html
│   ├── /education-document-maker/    --> templates.html
│   ├── /planner-maker/               --> templates.html
│   └── /custom-document-maker/       --> cv-maker.html
│
├── /templates/                       --> templates.html
│   ├── /cv-templates/                --> cv-template.html
│   ├── /letter-templates/            --> templates.html?cat=letter
│   ├── /agreement-templates/         --> templates.html?cat=agreement
│   ├── /invoice-templates/           --> templates.html?cat=invoice
│   └── /certificate-templates/       --> templates.html?cat=certificate
│
├── /my-account/                      --> login.html
│   ├── /login/                       --> login.html
│   ├── /register/                    --> login.html
│   ├── /forgot-password/             --> login.html
│   └── /dashboard/                   --> dashboard.html
│
├── /my-documents/                    --> dashboard.html
│   ├── /create/                      --> cv-maker.html
│   ├── /edit/                        --> dashboard.html
│   └── /downloads/                   --> dashboard.html#downloads
│
├── /blog/                            --> templates.html
│   ├── /cv-writing/                  --> cv-maker.html
│   ├── /business-documents/          --> invoice-maker.html
│   └── /job-applications/            --> letter-maker.html
│
└── /help/                            --> index.html#faq
    ├── /user-guide/                  --> index.html#how-it-works
    ├── /download-help/               --> cv-maker.html
    └── /technical-support/           --> index.html#faq
```

*Note: All files are preserved in a clean, 1-level category structure (`document-maker/`, `templates/`, `my-account/`, `my-documents/`, `blog/`, `help/`). Deep nested subfolders have been flattened, eliminating unnecessary folder clutter while preserving every tool and template.*

---

## 📁 3. Application File Structure

```
d:\FOYED\
│
├── index.html                    # Homepage (Hero, Mega-Menu, Page 3 Mockup, Popular Tools, Footer)
├── dashboard.html                # User Dashboard (Sidebar, Overview, Documents, CVs, Downloads, Settings)
├── cv-maker.html                 # 4-Step Interactive CV Maker Studio
├── letter-maker.html             # 4-Step Letter & Job Application Maker Studio
├── invoice-maker.html            # Business Invoice & Receipt Maker with Live Math Engine
├── templates.html                # Master Template Library Directory with Category Filters & Search
├── cv-template.html              # Dedicated Standalone A4 CV Template (contenteditable + print export)
├── login.html                    # Account Authentication Center (Sign In / Register / Password Reset)
├── OVERVIEW.md                   # Complete Architectural Documentation & Overview
├── README.md                     # Quick Start Guide & Links
│
├── css/
│   ├── style.css                 # A4 Dimensions, Glassmorphism, Print Media Queries, Highlight System
│   └── motion.css                # GPU-Accelerated Scrolling Reveal, Floating & Moving Motion System
│
├── js/
│   ├── main.js                   # Tailwind CDN configuration & mobile menu toggle logic
│   ├── motion.js                 # IntersectionObserver Scroll-Triggered Reveal & 3D Tilt Controller
│   ├── dashboard.js              # Dashboard filtering, search query handling & modal controls
│   ├── cv-maker.js               # CV Stepper navigation, dynamic A4 mount switching & live sync
│   ├── letter-maker.js           # Letter presets, live letterhead synchronization & typography controls
│   ├── invoice-maker.js          # Dynamic line items, live arithmetic subtotal/tax/discount calculations
│   └── pdf-export.js             # Client-side html2pdf.js engine with zero coordinate cropping
│
├── document-maker/               # Section 6 Directory Scaffolding (14 Maker Tools)
├── templates/                    # Section 6 Directory Scaffolding (5 Template Categories)
├── my-account/                   # Section 6 Directory Scaffolding (Auth & Dashboard routes)
├── my-documents/                 # Section 6 Directory Scaffolding (Documents & Downloads routes)
├── blog/                         # Section 6 Directory Scaffolding (Guides & Advice routes)
└── help/                         # Section 6 Directory Scaffolding (Support & FAQ routes)
```

---

## 🛠️ 4. Detailed Breakdown of Modules

### A. Homepage (`index.html`)
- **Responsive Navbar**: Logo, Document Maker Mega-Dropdown (14 engines organized in 3 silos), Templates Dropdown, How It Works, Pricing, Sign In button, and Start Free CTA.
- **Hero Section**: Tagline *"Make Documents in Minutes"*, live statistics badges, and high-impact CTA buttons.
- **Document Editor Showcase (Page 3 Mockup)**: Faithfully mirrors Page 3 of the blueprint structure plan with interactive tabs, floating badges, and status pills.
- **Popular Maker Tools (2-Column Grid)**: CV Maker, Letter Maker, Agreement Maker, Invoice Maker, Form Maker, Resume Maker.
- **Category Filter Grid**: Deep filtering across Careers, Business, Legal, and Academic tools.
- **Footer**: 5-column navigation matching the complete URL architecture.

### B. CV Maker Studio (`cv-maker.html` & `js/cv-maker.js`)
- **4-Step Navigation Workflow**:
  1. *Step 1: Choose Template* (Modern Executive, Minimalist ATS, Creative Developer, Corporate Classic).
  2. *Step 2: Enter Information* (Personal info, Professional summary, Work experience repeater, Education repeater, Skills tags).
  3. *Step 3: Customize & Preview* (Font selector, accent color picker, layout toggles, live A4 mount point).
  4. *Step 4: Download & Export* (Instant high-res PDF generation, print trigger).
- **Dynamic Mount Transfer**: Transference of `#document-preview` between Step 3 and Step 4 ensures the element remains 100% rendered on screen during export without being hidden by `display: none`.

### C. Letter Maker Studio (`letter-maker.html` & `js/letter-maker.js`)
- Presets for **Job Application**, **Resignation Notice**, and **Formal Requests**.
- Dynamic sender and recipient inputs with real-time DOM synchronization.
- Executive letterhead styling with customizable accent top-bars and signature blocks.
- One-click A4 PDF download targeting container `#document-preview`.

### D. Invoice Maker Studio (`invoice-maker.html` & `js/invoice-maker.js`)
- Dynamic item management: Add, edit description, change quantity, and modify rate.
- Auto-calculated subtotal, tax %, discount %, and grand total.
- Multi-currency switcher: BDT (৳), USD ($), EUR (€), GBP (£).
- Remittance and bank account payment instructions block.

### E. User Dashboard (`dashboard.html` & `js/dashboard.js`)
- Fixed responsive sidebar: Overview, My Documents, My CVs, Downloads, Profile Settings.
- Quick action buttons on document cards: **Edit** (opens maker studio), **Download** (generates PDF), and **Delete** (opens confirmation modal).
- Real-time client-side search input filtering document cards by title or category.

### F. Authentication Center (`login.html`)
- Tabbed interface between **Sign In** and **Register**.
- Forgot Password recovery modal.
- Password show/hide toggle.
- One-click Demo Login shortcut for rapid preview and testing.

---

## 🖨️ 5. Client-Side PDF Generation Pipeline (`js/pdf-export.js`)

The PDF generation pipeline solves common browser export flaws:
1. **Target Identification**: Targets `#document-preview` (ISO 216 standard: `width: 210mm`, `min-height: 297mm`).
2. **Horizontal Crop Elimination**: Avoids artificial `windowWidth` / `width` restrictions inside `html2canvas`, preventing left-side text cutoff caused by viewport flexbox centering.
3. **Automatic Hidden Parent Un-hiding**: If the target container is inside an inactive tab (`display: none`), the script temporarily reveals ancestors during capture and restores them afterward.
4. **Active Element Focus Stripping**: Automatically blurs focused inputs and removes `contenteditable` outlines before canvas capture, guaranteeing pristine printed output.
5. **High-Resolution Vector Quality**: Employs `scale: 2` (equivalent to 300 DPI print quality) and JPEG compression quality `0.98`.
6. **User Feedback**: Displays an ambient, blurred full-screen loader indicating export status.

---

## 🎨 6. Design System & Global Highlight System (`css/style.css`)

### Color Palette
- **Primary Brand**: Indigo / Violet (`#4f46e5`, `#6366f1`)
- **Accent Purple**: `#7c3aed`, `#a855f7`
- **Cyan / Teal**: `#06b6d4`, `#0d9488`
- **Emerald Success**: `#10b981`, `#059669`
- **Neutral Dark**: `#0f172a`, `#1e293b`, `#334155`
- **Neutral Light**: `#f8fafc`, `#f1f5f9`, `#ffffff`

### Global Input Box Highlight System
- **Default State**: Defined `1.5px solid #cbd5e1` border, pure white background, subtle inner depth shadow, and high-contrast `#0f172a` text.
- **Hover State**: Border smoothly transitions to `#818cf8` with a soft violet shadow ring (`box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12)`).
- **Focus State**: Luminous brand ring (`border-color: #4f46e5`, `box-shadow: 0 0 0 1px #4f46e5, 0 0 0 4px rgba(79, 70, 229, 0.25)`), elevated micro-transform (`translateY(-1px)`).
- **Active Label Lighting**: The `<label>` element corresponding to the active field highlights automatically in matching `#4f46e5` (`:focus-within > label`).
- **Live Document In-Place Editing**: Elements marked with `[contenteditable="true"]` show a dashed border on hover and a solid editing outline when clicked. Outlines and backgrounds are automatically neutralized in `@media print` and PDF export.

---

## 🚀 7. How to Run & Deploy

### A. Local Browsing
Simply open any HTML file directly in any modern web browser:
- `d:\FOYED\index.html` (Homepage)
- `d:\FOYED\cv-maker.html` (CV Maker Studio)
- `d:\FOYED\letter-maker.html` (Letter Maker Studio)
- `d:\FOYED\invoice-maker.html` (Invoice Maker Studio)
- `d:\FOYED\templates.html` (Template Library)
- `d:\FOYED\dashboard.html` (Dashboard)
- `d:\FOYED\login.html` (Auth Center)

### B. Local HTTP Server (Optional)
You can serve the directory using Python or Node.js:
```bash
# Using Python 3
cd d:\FOYED
python -m http.server 8000

# Using Node.js npx serve
npx serve d:\FOYED
```
Then navigate to `http://localhost:8000/`.

### C. Static Web Deployment
The entire project is 100% static (HTML, CSS, Vanilla JS) with zero server-side build step required. It is ready for immediate deployment on:
- **Vercel** / **Netlify**: Drag and drop the `FOYED` folder.
- **GitHub Pages**: Push to repository and enable GitHub Pages on the root branch.
- **Apache / Nginx**: Copy files into web root `/var/www/html/` or `public_html/`.

---

*Authored for Foyed Maker Document Ecosystem — All Rights Reserved.*

