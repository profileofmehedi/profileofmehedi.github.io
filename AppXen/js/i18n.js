(function () {
  'use strict';

  const STORAGE_KEY = 'lang';
  const GEO_CACHE_KEY = 'nx_geo_cache';
  const GEO_TTL_MS = 24 * 60 * 60 * 1000;

  // Original Bangla values captured from DOM on first translation pass
  const originalTextMap = new WeakMap();
  const originalHtmlMap = new WeakMap();
  const originalAttrMap = new WeakMap();
  const originalMeta = {};

  const META_EN = {
    home: {
      title: 'Next Xen IT – Enterprise Software & SaaS Solutions',
      description: 'HR & Payroll, Clinic Management, Restaurant POS, School ERP, Microfinance Software & Custom Web/App Development by Next Xen IT. Book a free demo.',
    },
    'hr-payroll': {
      title: 'HR & Payroll – Biometric Attendance & Salary Software | Next Xen IT',
      description: 'Biometric attendance, leave management, overtime & 1-click bank salary sheets — the complete HR & Payroll ERP for any organization.',
    },
    'dr-hour': {
      title: 'Dr Hour – Smart Clinic & Doctor Appointment Software | Next Xen IT',
      description: 'Online appointment booking, waiting room TV queue display, digital prescriptions & billing — the smart ERP for doctors, clinics & diagnostics.',
    },
    dinepos: {
      title: 'DinePOS – Smart Restaurant & Cafe Management POS | Next Xen IT',
      description: 'Touch POS, Kitchen Display System (KDS), table management, waiter app & recipe inventory — the cloud POS for restaurants, cafes & food courts.',
    },
    edusync: {
      title: 'EduSync – Modern School, College & Institute ERP | Next Xen IT',
      description: 'Digital student & parent portal, automated online fee collection, biometric attendance & 1-click report cards — complete ERP for modern institutions.',
    },
    rinshiri: {
      title: 'Rinshiri – Microfinance & Cooperative Management ERP | Next Xen IT',
      description: 'Mobile field installment collection, instant SMS passbook, loan disbursement & accounting — complete ERP for microfinance & NGOs.',
    },
    'privacy-policy': {
      title: 'Privacy Policy | Next Xen IT',
      description: 'Privacy Policy of Next Xen IT — learn how we collect, use, and protect your personal information.',
    },
    'terms-of-use': {
      title: 'Terms of Use | Next Xen IT',
      description: 'Terms of Use and service agreement details for Next Xen IT websites and software.',
    },
    'refund-policy': {
      title: 'Refund Policy | Next Xen IT',
      description: 'Refund Policy of Next Xen IT — learn when and how refunds are processed.',
    },
    'cookie-policy': {
      title: 'Cookie Policy | Next Xen IT',
      description: 'Cookie Policy of Next Xen IT — how cookies and tracking technologies are used on our website.',
    },
    '404': {
      title: 'Page Not Found | Next Xen IT',
      description: 'The page you are looking for could not be found. Return to the Next Xen IT homepage.',
    },
  };

  const EN = {
    // =====================================
    // COMMON (Navbar, Footer, Dock, Modals, Toasts)
    // =====================================
    'common.skip': 'Skip to main content',
    'common.nav.aria': 'Main navigation',
    'common.nav.logoAria': 'Next Xen IT - Home',
    'common.nav.logoAlt': 'Next Xen IT Logo',
    'common.nav.menuOpen': 'Open menu',
    'common.nav.home': 'Home',
    'common.nav.saas': 'SaaS Platform',
    'common.nav.services': 'Services',
    'common.nav.calculator': 'Calculator',
    'common.nav.about': 'About Us',
    'common.nav.affiliate': 'Affiliate',
    'common.nav.faq': 'FAQ',
    'common.nav.contact': 'Contact',
    'common.nav.themeAria': 'Toggle theme',
    'common.nav.themeLight': 'Switch to light mode',
    'common.nav.themeDark': 'Switch to dark mode',
    'common.nav.langAria': 'Switch language (Bangla / English)',

    'common.footer.desc': "We ensure your business's digital transformation and long-term success through modern technology. With trust and reliability, we stand by your side.",
    'common.footer.quickLinks': 'Quick Links',
    'common.footer.homePage': 'Home',
    'common.footer.ourServices': 'Our Services',
    'common.footer.aboutUs': 'About Us',
    'common.footer.affiliateProgram': 'Affiliate Program',
    'common.footer.faq': 'FAQ',
    'common.footer.contact': 'Contact',
    'common.footer.servicesTitle': 'Services',
    'common.footer.hr': 'HR & Payroll',
    'common.footer.drHour': 'Dr Hour (Smart Booking)',
    'common.footer.drHourClinic': 'Dr Hour (Smart Clinic)',
    'common.footer.dinepos': 'DinePOS (Restaurant POS)',
    'common.footer.dineposBill': 'DinePOS (Billing & Invoice)',
    'common.footer.edusync': 'EduSync (Education)',
    'common.footer.edusyncErp': 'EduSync (Education ERP)',
    'common.footer.rinshiri': 'Rinshiri (Microfinance ERP)',
    'common.footer.rinshiriShort': 'Rinshiri (Microfinance)',
    'common.footer.whatsapp': 'WhatsApp',
    'common.footer.location': 'Dhaka, Bangladesh',
    'common.footer.rights': 'All Rights Reserved',
    'common.footer.privacy': 'Privacy Policy',
    'common.footer.terms': 'Terms of Use',
    'common.footer.refund': 'Refund Policy',
    'common.footer.cookie': 'Cookie Policy',

    'common.float.whatsappAria': 'Send message on WhatsApp',
    'common.float.backToTopAria': 'Back to top',
    'common.dock.aria': 'Quick contact and demo',
    'common.dock.whatsappAria': 'Chat on WhatsApp',
    'common.dock.whatsapp': 'WhatsApp',
    'common.dock.demoAria': 'Book a free demo',
    'common.dock.demo': 'Free Demo',
    'common.dock.callAria': 'Call directly',
    'common.dock.call': 'Call Us',

    'common.form.processing': 'Processing...',
    'common.form.error': 'Sorry, something went wrong. Please try again or reach out on WhatsApp.',
    'common.form.affiliateSuccess': 'Thank you! Your affiliate application has been submitted. Our team will contact you shortly.',
    'common.form.projectSuccess': 'Thank you! Your request has been submitted. Our team will contact you shortly.',
    'common.form.demoSuccess': 'Thank you! Your free demo request has been received. Our team will reach out within 30 minutes.',

    'feedback.closeAria': 'Close',
    'feedback.title': 'Your Feedback Fuels Us',
    'feedback.subtitle': 'Help us improve in just 30 seconds.',
    'feedback.ratingAria': 'Give a rating',
    'feedback.problemLabel': 'Any business problem solvable with software?',
    'feedback.problemPh': 'Write briefly...',
    'feedback.softwareLabel': 'What software are you looking for?',
    'feedback.softwarePh': 'e.g., Inventory, ERP',
    'feedback.budgetLabel': 'What is your estimated budget?',
    'feedback.budgetPh': 'e.g., $500 - $2,000',
    'feedback.adviceLabel': 'Any suggestions for us?',
    'feedback.advicePh': 'Your valuable feedback...',
    'feedback.submit': 'Submit',
    'feedback.ratingRequired': 'Please select a star rating.',
    'feedback.success': 'Thank you for your valuable feedback!',
    'feedback.error': 'Sorry, an error occurred. Please try again.',

    // =====================================
    // HOME PAGE (index.html)
    // =====================================
    'home.hero.pill': '<strong>NextXen IT 2.0</strong> • Enterprise SaaS & AI Automation',
    'home.hero.subtitle': 'Innovative SaaS & Software Solutions',
    'home.hero.title1': 'Your Business, Now',
    'home.hero.title2': 'Modern & Smart',
    'home.hero.desc': 'Next Xen IT brings enterprise-grade custom software solutions. We help take your business to the next level through modern technology.',
    'home.hero.cta1': 'Get Free Consultation',
    'home.hero.cta2': 'Explore Services',
    'home.hero.trust1': 'Free Demo',
    'home.hero.trust2': '24/7 Support',
    'home.hero.trust3': 'Customizable Solutions',
    'home.hero.badge1': 'Superfast',
    'home.hero.badge2': 'Secured',

    'home.pg.subtitle': 'Live Platform Explorer',
    'home.pg.title': 'Our Flagship SaaS Solutions',
    'home.pg.desc': 'Click any product tab to explore features, live metrics, and interactive previews.',
    'home.pg.tab.edusync': 'EduSync (School ERP)',
    'home.pg.tab.hr': 'HR & Payroll',
    'home.pg.tab.drhour': 'Dr Hour (Clinic)',
    'home.pg.tab.dinepos': 'DinePOS (Restaurant)',
    'home.pg.tab.rinshiri': 'Rinshiri (Microfinance)',
    'home.pg.liveDemo': 'View Live Demo',
    'home.pg.freeTrial': 'Get Free Trial',

    'home.roi.subtitle': 'Smart Solution Finder',
    'home.roi.title': 'Estimate Potential Savings & Best Solution for Your Organization',
    'home.roi.desc': 'Select just 3 options — discover the ideal software for your business along with estimated time and cost savings.',
    'home.roi.lbl1': '1. Select your organization type:',
    'home.roi.ind.school': '🏫 School, College or Educational Institute',
    'home.roi.ind.corporate': '🏢 Corporate Office, Agency or Factory',
    'home.roi.ind.clinic': '🩺 Hospital, Diagnostic Center or Clinic',
    'home.roi.ind.restaurant': '🍽️ Restaurant, Cafe or Retail Shop',
    'home.roi.ind.ngo': '🤝 NGO, Cooperative or Microfinance Institution',
    'home.roi.ind.custom': '💻 Custom Software & Enterprise Portal',
    'home.roi.lbl2': '2. Number of employees or customers/students:',
    'home.roi.size.small': '1 - 50 (Small Organization)',
    'home.roi.size.medium': '51 - 200 (Medium Organization)',
    'home.roi.size.large': '201 - 500 (Large Organization)',
    'home.roi.size.enterprise': '500+ (Enterprise Level)',
    'home.roi.lbl3': '3. Preferred package tier:',
    'home.roi.tier.standard': '⚡ Standard Cloud (Fastest Deployment)',
    'home.roi.tier.pro': '🚀 Pro Enterprise (With Custom Features)',
    'home.roi.badge': 'Recommended Perfect Solution',
    'home.roi.stat1Lbl': 'Monthly Time Saved',
    'home.roi.stat2Val': '99.9%',
    'home.roi.stat2Lbl': 'Accounting Accuracy',
    'home.roi.stat3Lbl': 'Onboarding & Go-Live',
    'home.roi.stat4Val': '24/7',
    'home.roi.stat4Lbl': 'Dedicated Tech Support',
    'home.roi.bookBtn': 'Book a Demo for This Solution',

    'home.services.subtitle': 'Our Services',
    'home.services.title': 'Smart Solutions',
    'home.services.desc': 'We deliver modern, scalable technology tailored for every need of your business.',
    'home.services.hr.title': 'HR & Payroll',
    'home.services.hr.desc': 'Fully automated employee management, attendance tracking, and salary processing system with real-time reports and analytics.',
    'home.services.drhour.title': 'Dr Hour',
    'home.services.drhour.desc': 'Online appointment booking, real-time queue TV display, digital prescriptions, and integrated billing for doctors & clinics.',
    'home.services.dinepos.title': 'DinePOS',
    'home.services.dinepos.desc': 'Smart restaurant & cafe POS — touch billing, Kitchen Display System (KDS), table reservations, and live inventory tracking.',
    'home.services.edusync.title': 'EduSync',
    'home.services.edusync.desc': 'Comprehensive Education ERP with dedicated portals for students, parents, teachers, and administrators.',
    'home.services.rinshiri.title': 'Rinshiri',
    'home.services.rinshiri.desc': 'Microfinance & cooperative management — field installment collection, member loans, and automated digital accounting.',
    'home.services.viewDetails': 'View Details',
    'home.services.customPrompt': 'Need custom software, a website, or a mobile app tailored to your workflow?',
    'home.services.customCta': 'Discuss a Custom Project',

    'home.process.subtitle': 'How We Work',
    'home.process.title': 'Our Process',
    'home.process.desc': 'From idea to live software — you stay with us at every step.',
    'home.process.s1.title': 'Discovery & Analysis',
    'home.process.s1.desc': 'Deeply understanding your business requirements, goals, and operational challenges.',
    'home.process.s2.title': 'Design & Planning',
    'home.process.s2.desc': 'Defining the right architecture, user-friendly UI/UX design, and delivery roadmap.',
    'home.process.s3.title': 'Development & Testing',
    'home.process.s3.desc': 'Building with modern tech stacks and rigorously testing every single feature.',
    'home.process.s4.title': 'Launch & Support',
    'home.process.s4.desc': 'Deploying to production, providing team training, and continuous technical support.',

    'home.about.subtitle': 'Why Choose Us',
    'home.about.title1': 'When Technology Becomes',
    'home.about.title2': 'Your Trusted Partner',
    'home.about.desc': "We don't just build software — we craft simple, scalable solutions to your complex business challenges. Our expert team is always by your side for your success.",
    'home.about.l1.title': '24/7 Support',
    'home.about.l1.desc': 'Always here whenever you need technical assistance.',
    'home.about.l2.title': 'Top-Tier Security',
    'home.about.l2.desc': 'Your business data stays encrypted and fully protected.',
    'home.about.l3.title': 'High Performance',
    'home.about.l3.desc': 'Optimized codebases engineered for superfast loading.',
    'home.about.card.title': 'Enterprise Cloud Standard',
    'home.about.card.sub': 'Secure architecture and guaranteed data protection',
    'home.about.c1.title': 'Automated Daily Cloud Backup',
    'home.about.c1.desc': 'Your business data is backed up daily in encrypted cloud storage.',
    'home.about.c2.title': 'End-to-End Data Encryption',
    'home.about.c2.desc': 'Every transaction is secured via SSL/TLS protocols and role-based access permissions.',
    'home.about.c3.title': 'High-Speed Loading & Real-Time Sync',
    'home.about.c3.desc': 'Modern cloud and mobile architecture that runs at peak speed even under heavy load.',
    'home.about.c4.title': 'Onboarding & Dedicated Training',
    'home.about.c4.desc': 'Full assistance from initial setup to training your staff for smooth adoption.',

    'home.aff.subtitle': 'Affiliate Program',
    'home.aff.title': 'Earn With Us',
    'home.aff.desc': 'Promote our software products and earn a flat 20% commission on every successful referral.',
    'home.aff.whyTitle': 'Why Become Our Affiliate?',
    'home.aff.l1.title': '20% Fixed Commission',
    'home.aff.l1.desc': 'Receive 20% of the total sale value directly into your wallet on every successful deal.',
    'home.aff.l2.title': 'Fast Payouts',
    'home.aff.l2.desc': 'Receive quick payouts via bank transfer, Payoneer, or mobile financial services.',
    'home.aff.l3.title': 'Real-Time Tracking',
    'home.aff.l3.desc': 'Monitor all your referrals and earnings transparently from our dashboard.',
    'home.aff.formTitle': 'Register Now',
    'home.aff.nameLbl': 'Your Full Name',
    'home.aff.emailLbl': 'Your Email',
    'home.aff.phoneLbl': 'Phone / WhatsApp Number',
    'home.aff.expLbl': 'Marketing Experience',
    'home.aff.expPh': 'Tell us about your marketing experience...',
    'home.aff.submit': 'Submit Application',

    'home.faq.subtitle': 'Frequently Asked',
    'home.faq.title': 'General Questions',
    'home.faq.q1': 'What types of software does Next Xen IT build?',
    'home.faq.a1': 'We build all kinds of enterprise software including HR & Payroll, Inventory & POS, Clinic Management, School ERP, e-Commerce websites, and custom mobile applications.',
    'home.faq.q2': 'How much does it cost to build custom software?',
    'home.faq.a2': 'Pricing depends on your required features and complexity. We listen to your exact needs and offer a transparent, cost-effective budget.',
    'home.faq.q3': 'Will the software work across all devices?',
    'home.faq.a3': 'Yes, all our software and websites are 100% responsive and run smoothly across mobile phones, tablets, and desktops.',
    'home.faq.q4': 'How secure will my business data be?',
    'home.faq.a4': 'We treat data security as our top priority, using encrypted databases, SSL/TLS, and up-to-date security protocols.',
    'home.faq.q5': 'Do I receive the source code of custom software?',
    'home.faq.a5': 'Yes, subject to the project agreement, ownership and required source code are handed over to the client upon completion.',
    'home.faq.q6': 'Can new features be added to my existing software?',
    'home.faq.a6': 'Definitely! We can modernize your existing system by adding new modules or integrating third-party APIs.',

    'home.contact.subtitle': 'Contact Us',
    'home.contact.title': 'Ready to Start a Project?',
    'home.contact.desc': 'Share your idea or requirements — our team will get back to you promptly.',
    'home.contact.intro': 'Fill out the form or reach us directly via phone, WhatsApp, or email.',
    'home.contact.callTitle': 'Call Us',
    'home.contact.waTitle': 'WhatsApp',
    'home.contact.waSub': 'Send a Message',
    'home.contact.emailTitle': 'Email Us',
    'home.contact.formTitle': 'Send a Message',
    'home.contact.nameLbl': 'Your Name',
    'home.contact.emailLbl': 'Your Email',
    'home.contact.mobileLbl': 'Phone Number',
    'home.contact.selectLbl': 'Select Project',
    'home.contact.selectOpt0': 'Select a Project',
    'home.contact.selectCustom': 'Other / Custom Project',
    'home.contact.msgLbl': 'Project Details',
    'home.contact.msgPh': 'Tell us about your project requirements...',
    'home.contact.submit': 'Send Message',

    'home.modal.badge': 'Instant Access',
    'home.modal.title': 'Book a Free Demo',
    'home.modal.desc': 'Provide your details below to explore the full features of your chosen software. Our team will prepare your demo within 30 minutes.',
    'home.modal.namePh': 'Your Name *',
    'home.modal.mobilePh': 'Phone / WhatsApp Number *',
    'home.modal.emailPh': 'Your Email *',
    'home.modal.opt.edusync': 'EduSync (School ERP)',
    'home.modal.opt.hr': 'HR & Payroll',
    'home.modal.opt.drhour': 'Dr Hour (Smart Clinic)',
    'home.modal.opt.dinepos': 'DinePOS (Restaurant & Cafe POS)',
    'home.modal.opt.rinshiri': 'Rinshiri (Microfinance & Cooperative)',
    'home.modal.opt.custom': 'Other / Custom Software',
    'home.modal.submit': 'Send Demo Request',
    'home.modal.closeAria': 'Close',

    // =====================================
    // SHARED PRODUCT DETAIL SECTIONS
    // =====================================
    'detail.breadcrumb.home': 'Home',
    'detail.breadcrumb.services': 'Services',
    'detail.badge.live': 'Live Cloud ERP • v2.4 Production Ready',
    'detail.cta.liveDemo': 'Explore Live Demo',
    'detail.cta.freeTrial': 'Get Free Trial',
    'detail.cta.whatsapp': 'WhatsApp',
    'detail.features.title': 'Complete Modules for Modern Business Management',
    'detail.features.desc': 'Every feature is crafted to save time and operational cost while ensuring 100% transparency.',
    'detail.app.badge': 'Mobile & Cloud Ready',
    'detail.app.desc': 'Alongside the web portal, enjoy a responsive mobile interface for live monitoring and operations from anywhere.',
    'detail.app.pt1': 'Simple, fast & clean user interface',
    'detail.app.pt2': 'Instant push & SMS notifications',
    'detail.app.pt3': 'Real-time automatic sync across web & mobile',
    'detail.app.stackAria': 'Mobile App Screenshots',
    'detail.app.screen1': 'App Screen Preview 1',
    'detail.app.screen2': 'App Screen Preview 2',
    'detail.app.screen3': 'App Screen Preview 3',
    'detail.demo.subtitle': 'Free Trial & Demo',
    'detail.demo.desc': 'Book a live walkthrough to see how our software fits your exact workflow. Our technical team will arrange demo access within 30 minutes.',
    'detail.demo.pt1': 'Complimentary live walkthrough & demo credentials',
    'detail.demo.pt2': 'Customization plan tailored to your operations',
    'detail.demo.pt3': 'Deployment & team training support',
    'detail.demo.callTitle': 'Call Directly',
    'detail.demo.formTitle': 'Request a Demo',
    'detail.demo.nameLbl': 'Your Name',
    'detail.demo.namePh': 'Your Name *',
    'detail.demo.emailLbl': 'Your Email',
    'detail.demo.emailPh': 'Your Email *',
    'detail.demo.mobileLbl': 'Phone Number',
    'detail.demo.mobilePh': 'Phone Number *',
    'detail.demo.msgLbl': 'Write about your organization & needs',
    'detail.demo.msgPh': 'Tell us your organization name and requirements...',
    'detail.demo.submit': 'Send Demo Request',
    'detail.faq.subtitle': 'Frequently Asked',
    'detail.other.subtitle': 'More Solutions',
    'detail.other.title': 'Our Other Cloud Software',

    // =====================================
    // HR & PAYROLL PAGE (hr-payroll.html)
    // =====================================
    'hr.hero.title': 'NextXen HR & Payroll - Smart Workforce & 100% Accurate Payroll',
    'hr.hero.desc': 'A complete enterprise system for biometric device integration, leave management, overtime calculation, and 1-click bank salary disbursement.',
    'hr.stat1.val': '100%',
    'hr.stat1.lbl': 'Payroll Accuracy',
    'hr.stat2.val': '10x',
    'hr.stat2.lbl': 'Faster Salary Processing',
    'hr.stat3.val': '0%',
    'hr.stat3.lbl': 'Paper Waste',
    'hr.features.subtitle': 'Why Choose HR & Payroll?',
    'hr.f1.badge': 'Attendance',
    'hr.f1.title': 'Biometric & Mobile Geo-Attendance',
    'hr.f1.desc': 'Live sync with ZKTeco, Realtime, and standard fingerprint/face devices, plus GPS geo-fenced check-ins for field staff.',
    'hr.f1.c1': 'Multi-branch biometric device integration',
    'hr.f1.c2': 'Automated late-arrival & early-leave deductions',
    'hr.f1.c3': 'Mobile geo-fencing & outdoor field tracking',
    'hr.f2.badge': 'Payroll',
    'hr.f2.title': '1-Click Salary Sheet & Bank Payslips',
    'hr.f2.desc': 'Automatically calculate basic pay, allowances, overtime, provident fund, taxes, and bonuses to generate bank disbursement files in seconds.',
    'hr.f2.c1': 'Labor-law compliant configurable payroll policies',
    'hr.f2.c2': 'PDF payslips with instant email & SMS alerts',
    'hr.f2.c3': 'Bank transfer sheets (Excel / CSV / Text)',
    'hr.f3.badge': 'Self Service',
    'hr.f3.title': 'Paperless Leave & Requisition Portal',
    'hr.f3.desc': 'Employees can check leave balances and apply right from their phones while supervisors approve in a single click.',
    'hr.f3.c1': 'Casual, sick & earned leave balance tracking',
    'hr.f3.c2': 'Multi-level approval workflows',
    'hr.f3.c3': 'Official document & asset requisitions',
    'hr.f4.badge': 'Analytics',
    'hr.f4.title': 'Performance & Appraisal KPIs',
    'hr.f4.desc': 'Review monthly targets, project delivery, and attendance to generate automated KPI scoreboards.',
    'hr.f4.c1': 'Department-wise productivity reports',
    'hr.f4.c2': 'Annual increment & bonus calculator',
    'hr.f4.c3': 'Employee rating & feedback history',
    'hr.f5.badge': 'Employee File',
    'hr.f5.title': 'Employee Lifecycle & Digital Dossier',
    'hr.f5.desc': 'Complete digital history for every employee from recruitment and onboarding to promotion, transfer, and final settlement.',
    'hr.f5.c1': 'Digital documents & ID archive',
    'hr.f5.c2': 'Contract renewal & probation reminders',
    'hr.f5.c3': 'Release letters & provident fund settlement',
    'hr.f6.badge': 'Security',
    'hr.f6.title': 'Enterprise Audit & Compliance',
    'hr.f6.desc': 'Multi-level role permissions, action audit logs, and audit-ready compliance registers for factories and offices.',
    'hr.f6.c1': 'Branch & department-level access control',
    'hr.f6.c2': 'Time-stamped audit trail for every edit',
    'hr.f6.c3': 'Compliance-ready audit & statutory registers',
    'hr.app.title': 'HR & Payroll Now in Your Pocket',
    'hr.demo.title': 'Want a Live Demo of HR & Payroll?',
    'hr.faq.title': 'Frequently Asked Questions about HR & Payroll',
    'hr.faq.q1': 'Will it work with our existing biometric attendance devices?',
    'hr.faq.a1': 'Yes! Our software connects live with ZKTeco, Realtime, and most standard fingerprint and facial recognition devices.',
    'hr.faq.q2': 'Does it support bank salary disbursement files?',
    'hr.faq.a2': 'Yes. Generate bank-ready salary disbursement sheets (Excel, CSV, or Text format) for any bank in 1 click.',
    'hr.faq.q3': 'Can employees view payslips from their own phones?',
    'hr.faq.a3': 'Yes, employees can log into the self-service portal to check attendance, leave balances, and download monthly payslips.',
    'hr.faq.q4': 'Can multiple branches be managed together?',
    'hr.faq.a4': 'Yes, our system is cloud-based. Head office can monitor attendance and process payroll for all branches and factories from one screen.',

    // =====================================
    // DINEPOS PAGE (dinepos.html)
    // =====================================
    'dinepos.hero.title': 'DinePOS - Complete Cloud POS for Restaurants & Cafes',
    'dinepos.hero.desc': 'An all-in-one cloud solution with touchscreen POS, Kitchen Order Display (KDS), table & waiter management, and recipe-based live stock inventory.',
    'dinepos.stat1.val': '3 Sec',
    'dinepos.stat1.lbl': 'Per Bill Print Time',
    'dinepos.stat2.val': '100%',
    'dinepos.stat2.lbl': 'Kitchen Coordination',
    'dinepos.stat3.val': '0%',
    'dinepos.stat3.lbl': 'Billing Errors & Waste',
    'dinepos.features.subtitle': 'Why Choose DinePOS?',
    'dinepos.f1.badge': 'Touch POS',
    'dinepos.f1.title': 'Ultra-Fast Touch POS & Thermal Billing',
    'dinepos.f1.desc': 'Super-fast interface built for rush hours — select items and print kitchen tokens & customer bills in just 3 seconds.',
    'dinepos.f1.c1': 'Compatible with any touchscreen monitor or tablet',
    'dinepos.f1.c2': 'Thermal receipts & kitchen BOT/KOT printing',
    'dinepos.f1.c3': 'Cash, card, mobile wallet & dine-in/takeaway modes',
    'dinepos.f2.badge': 'Kitchen Display',
    'dinepos.f2.title': 'Kitchen Order Display (KDS)',
    'dinepos.f2.desc': 'Orders appear instantly on the kitchen monitor the moment a waiter punches them in, eliminating missed or wrong dishes.',
    'dinepos.f2.c1': 'Real-time order preparation screen for chefs',
    'dinepos.f2.c2': 'Instant notification to waiters when dishes are ready',
    'dinepos.f2.c3': 'Prep-time tracking for every menu item',
    'dinepos.f3.badge': 'Table Hub',
    'dinepos.f3.title': 'Table & Floor Management',
    'dinepos.f3.desc': 'Manage visual floor plans with live occupied/available table statuses, table merging, and flexible bill splitting.',
    'dinepos.f3.c1': 'Real-time table occupancy status',
    'dinepos.f3.c2': 'Easy table transfer & order shifting',
    'dinepos.f3.c3': 'Split bills by guest or item effortlessly',
    'dinepos.f4.badge': 'Inventory',
    'dinepos.f4.title': 'Recipe-Based Inventory & Raw Materials',
    'dinepos.f4.desc': 'Ingredients (meat, oil, spices, packaging) are automatically deducted from stock whenever a menu dish is sold.',
    'dinepos.f4.c1': 'Low-stock alerts & daily wastage control',
    'dinepos.f4.c2': 'Supplier ledger & purchase order management',
    'dinepos.f4.c3': 'Item-wise profit margin analytics',
    'dinepos.f5.badge': 'Waiter App',
    'dinepos.f5.title': 'Waiter Order-Punching Mobile App',
    'dinepos.f5.desc': 'Waiters take orders tableside on their smartphones and sync directly to the cashier and kitchen.',
    'dinepos.f5.c1': 'Digital mobile ordering instead of paper pads',
    'dinepos.f5.c2': 'Faster table turnover & happier guests',
    'dinepos.f5.c3': 'Add custom cooking notes (e.g., extra spicy, no nuts)',
    'dinepos.f6.badge': 'Financial Audit',
    'dinepos.f6.title': 'Daily Sales Audit & Tax/VAT Reports',
    'dinepos.f6.desc': 'Automated shift closing, cash drawer reconciliation, and tax-ready financial statements at the end of every day.',
    'dinepos.f6.c1': 'Cashier-wise shift sales summaries',
    'dinepos.f6.c2': 'Top-selling dishes (Best-Sellers) breakdown',
    'dinepos.f6.c3': 'Monthly gross profit & net margin statements',
    'dinepos.app.title': 'DinePOS Now in Your Hands',
    'dinepos.demo.title': 'Want a Live Demo of DinePOS?',
    'dinepos.faq.title': 'Frequently Asked Questions about DinePOS',
    'dinepos.faq.q1': 'Will it work with our existing thermal printers?',
    'dinepos.faq.a1': 'Yes! DinePOS works seamlessly with any standard USB, Bluetooth, or LAN thermal receipt printer.',
    'dinepos.faq.q2': 'Can we still bill customers if the internet goes down?',
    'dinepos.faq.a2': 'Yes, DinePOS includes an offline mode. Billing and kitchen token printing continue uninterrupted and auto-sync once connectivity returns.',
    'dinepos.faq.q3': 'How fast do orders reach the kitchen?',
    'dinepos.faq.a3': 'In under a second! The moment a waiter confirms an order, it appears on the KDS or prints a KOT in the kitchen.',
    'dinepos.faq.q4': 'Can we configure custom discounts or complimentary bills?',
    'dinepos.faq.a4': 'Yes, authorized managers can approve flat or percentage discounts and complimentary bills with full audit logs.',

    // =====================================
    // DR HOUR PAGE (dr-hour.html)
    // =====================================
    'drhour.hero.title': 'Dr Hour - Smart Clinic, Queue & Digital Prescription ERP',
    'drhour.hero.desc': 'An integrated solution for online appointment booking, waiting room live TV queue display, drag-and-drop digital prescriptions, and clinic billing.',
    'drhour.stat1.val': '0 Min',
    'drhour.stat1.lbl': 'Unnecessary Waiting',
    'drhour.stat2.val': '100%',
    'drhour.stat2.lbl': 'Digital Prescriptions',
    'drhour.stat3.val': '3x',
    'drhour.stat3.lbl': 'Faster Clinic Operations',
    'drhour.features.subtitle': 'Why Choose Dr Hour?',
    'drhour.f1.badge': 'Appointments',
    'drhour.f1.title': 'Online Serial & Patient Booking',
    'drhour.f1.desc': 'Patients can book appointments online for their preferred date and automatically receive their serial number and estimated slot via SMS.',
    'drhour.f1.c1': 'Patient self-booking web portal',
    'drhour.f1.c2': 'Automated confirmation & reminder SMS alerts',
    'drhour.f1.c3': 'Quick walk-in booking by clinic assistants',
    'drhour.f2.badge': 'TV Display',
    'drhour.f2.title': 'Smart TV Waiting Room Queue Display',
    'drhour.f2.desc': "Display patient names, token numbers, and doctor's live status on any smart or Android TV in the waiting area.",
    'drhour.f2.c1': 'Voice announcement & sound alert support',
    'drhour.f2.c2': 'Screen updates live when doctor clicks "Next"',
    'drhour.f2.c3': 'Priority queuing for emergency patients',
    'drhour.f3.badge': 'Prescription',
    'drhour.f3.title': '1-Minute Digital Prescription',
    'drhour.f3.desc': 'Generate clean prescriptions rapidly with a rich brand & generic medicine database, dosage templates, and chief-complaint presets.',
    'drhour.f3.c1': 'Comprehensive brand & generic medicine catalog',
    'drhour.f3.c2': 'Previous prescription history at a glance',
    'drhour.f3.c3': 'Custom letterhead margin & header/footer print',
    'drhour.f4.badge': 'Medical Records',
    'drhour.f4.title': 'Lab Tests & Patient Medical History',
    'drhour.f4.desc': 'Lab investigation reports, blood pressure, blood sugar, and allergy history stay safely stored in the cloud.',
    'drhour.f4.c1': 'Chronological visit history tracking',
    'drhour.f4.c2': 'Lab report attachments & analysis',
    'drhour.f4.c3': 'Vital signs charts for chronic patients',
    'drhour.f5.badge': 'Billing',
    'drhour.f5.title': 'Clinic Billing & Consultation Fee Collection',
    'drhour.f5.desc': 'Manage consultation fees, diagnostic test charges, and unified digital receipt printing effortlessly.',
    'drhour.f5.c1': 'Cash, card & digital wallet payments',
    'drhour.f5.c2': 'Daily collection summary & cashbook',
    'drhour.f5.c3': 'Automated doctor-clinic revenue share calculation',
    'drhour.f6.badge': 'Multi-Chamber',
    'drhour.f6.title': 'Multi-Chamber & Assistant Access Control',
    'drhour.f6.desc': 'Manage multiple clinic locations and assign role-based permissions to receptionists and assistants.',
    'drhour.f6.c1': 'Schedule management across multiple chambers',
    'drhour.f6.c2': 'Scoped, limited access for clinic assistants',
    'drhour.f6.c3': 'Patient privacy & secure cloud backup',
    'drhour.app.title': 'Dr Hour Now in Your Hands',
    'drhour.demo.title': 'Want a Live Demo of Dr Hour?',
    'drhour.faq.title': 'Frequently Asked Questions about Dr Hour',
    'drhour.faq.q1': 'Do we need special hardware for the TV queue display?',
    'drhour.faq.a1': 'No! Simply open a display URL in the browser of any standard Smart TV or Android TV to launch the live queue screen.',
    'drhour.faq.q2': 'Can prescriptions be printed on our pre-printed letterhead pads?',
    'drhour.faq.a2': "Yes, we calibrate header, footer, and margin spacing to match your clinic's custom prescription pad.",
    'drhour.faq.q3': 'Will it keep working if the internet drops temporarily?',
    'drhour.faq.a3': 'Yes, our system features local offline caching to keep chamber operations running smoothly during brief outages.',
    'drhour.faq.q4': 'Can clinic assistants learn it easily?',
    'drhour.faq.a4': 'Very easily! With a 5-minute walkthrough, any assistant can manage queues and patient registrations effortlessly.',

    // =====================================
    // EDUSYNC PAGE (edusync.html)
    // =====================================
    'edusync.hero.title': 'EduSync - Unified Cloud ERP for Modern Educational Institutions',
    'edusync.hero.desc': 'From admissions and monthly fee collection to attendance, exam results, and automated SMS alerts — the complete suite for schools, colleges, and academies.',
    'edusync.stat1.val': '85%',
    'edusync.stat1.lbl': 'Admin Time Saved',
    'edusync.stat2.val': '100%',
    'edusync.stat2.lbl': 'Digital Fee Tracking',
    'edusync.stat3.val': '24/7',
    'edusync.stat3.lbl': 'Cloud Automation',
    'edusync.features.subtitle': 'Why Choose EduSync?',
    'edusync.f1.badge': 'Core Portal',
    'edusync.f1.title': 'Digital Student & Parent Portal',
    'edusync.f1.desc': 'Students view class routines and exam results while parents pay fees online and track academic progress from anywhere.',
    'edusync.f1.c1': 'Integrated online & mobile fee payments',
    'edusync.f1.c2': 'Multiple children managed in one parent account',
    'edusync.f1.c3': 'Online homework & digital noticeboard',
    'edusync.f2.badge': 'Automation',
    'edusync.f2.title': 'Smart Attendance & Automated SMS',
    'edusync.f2.desc': 'Record attendance via biometric devices or app and send instant alerts to parents if a student is absent.',
    'edusync.f2.c1': 'Real-time sync with biometric punch devices',
    'edusync.f2.c2': 'Monthly attendance percentage & progress reports',
    'edusync.f2.c3': 'Automated multi-language SMS gateway',
    'edusync.f3.badge': 'Academics',
    'edusync.f3.title': 'Exams & Automated Grading Report Cards',
    'edusync.f3.desc': 'Enter subject-wise marks and let the system automatically compute GPA, grades, and merit positions with print-ready transcripts.',
    'edusync.f3.c1': '1-click grade sheet generation per class',
    'edusync.f3.c2': 'Tabulation & progress report printing',
    'edusync.f3.c3': 'Merit lists & subject-wise analytics',
    'edusync.f4.badge': 'Finance',
    'edusync.f4.title': 'Smart Fee Collection & Accounting',
    'edusync.f4.desc': 'Automate due-fee reminders and maintain audit-ready vouchers, cashbooks, and monthly income-expense statements.',
    'edusync.f4.c1': 'Custom fee heads (tuition, session, lab fees)',
    'edusync.f4.c2': '1-click SMS payment reminders for dues',
    'edusync.f4.c3': 'Daily collection ledger & bank reconciliation',
    'edusync.f5.badge': 'Teacher Hub',
    'edusync.f5.title': 'Teacher Dashboard & Classroom Management',
    'edusync.f5.desc': 'Teachers can manage class schedules, daily attendance, and student evaluations with zero friction.',
    'edusync.f5.c1': 'Daily lesson plans & syllabus tracking',
    'edusync.f5.c2': 'Fast marks entry & grading workflows',
    'edusync.f5.c3': 'Online leave applications & approvals',
    'edusync.f6.badge': 'Admin Hub',
    'edusync.f6.title': 'Admin Command & Institutional Audit',
    'edusync.f6.desc': 'Complete oversight across campus data, faculty payroll, and governing board reporting.',
    'edusync.f6.c1': 'Role-based security & automated backups',
    'edusync.f6.c2': 'Teacher salary & increment processing',
    'edusync.f6.c3': '100% cloud data security & resilience',
    'edusync.app.title': 'EduSync Now in Your Hands',
    'edusync.demo.title': 'Want a Live Demo of EduSync?',
    'edusync.faq.title': 'Frequently Asked Questions about EduSync',
    'edusync.faq.q1': 'How can I explore the live demo of EduSync?',
    'edusync.faq.a1': 'Click "Explore Live Demo" above to visit our live preview, or submit the demo form and our team will share full credentials within 30 minutes.',
    'edusync.faq.q2': 'Can it be customized to our institution’s grading and rules?',
    'edusync.faq.a2': "Yes! We configure the platform to match your institution's exam rules, grading scale, and fee structure.",
    'edusync.faq.q3': 'Can parents access it from their mobile phones?',
    'edusync.faq.a3': 'Absolutely. EduSync is 100% responsive and works effortlessly on smartphones, tablets, and laptops.',
    'edusync.faq.q4': 'How are data backups and security handled?',
    'edusync.faq.a4': 'Automated encrypted database backups run daily on secure cloud servers so your institutional data is never at risk.',

    // =====================================
    // RINSHIRI PAGE (rinshiri.html)
    // =====================================
    'rinshiri.hero.title': 'Rinshiri - Complete Microfinance & Cooperative Automation ERP',
    'rinshiri.hero.desc': 'Field-level mobile installment collection, instant SMS digital passbooks, loan disbursement, and regulatory-compliant financial accounting.',
    'rinshiri.stat1.val': '100%',
    'rinshiri.stat1.lbl': 'Field Transparency',
    'rinshiri.stat2.val': 'Instant',
    'rinshiri.stat2.lbl': 'SMS Digital Passbook',
    'rinshiri.stat3.val': 'Offline',
    'rinshiri.stat3.lbl': 'Mobile Collection Support',
    'rinshiri.features.subtitle': 'Why Choose Rinshiri?',
    'rinshiri.f1.badge': 'Field App',
    'rinshiri.f1.title': 'Field Mobile Installment Collection App',
    'rinshiri.f1.desc': 'Field officers can collect savings and loan installments on-site using their smartphones in just one tap.',
    'rinshiri.f1.c1': 'Offline collection support in low-connectivity areas',
    'rinshiri.f1.c2': 'Portable Bluetooth thermal receipt printing',
    'rinshiri.f1.c3': '1-tap sync to the central database back at office',
    'rinshiri.f2.badge': 'Transparency',
    'rinshiri.f2.title': 'Instant SMS Digital Passbook',
    'rinshiri.f2.desc': 'The moment an installment is recorded, members receive an automated SMS showing updated balance and remaining dues.',
    'rinshiri.f2.c1': 'Eliminates cash leakage & field discrepancies',
    'rinshiri.f2.c2': 'Builds complete member trust & transparency',
    'rinshiri.f2.c3': 'Clear transaction confirmation alerts',
    'rinshiri.f3.badge': 'Savings Schemes',
    'rinshiri.f3.title': 'Member Savings, DPS & Fixed Deposits',
    'rinshiri.f3.desc': 'Daily, weekly, or monthly savings accounts, DPS plans, and FDR profit calculations run automatically.',
    'rinshiri.f3.c1': 'Flexible DPS & FDR schemes across tenures',
    'rinshiri.f3.c2': 'Maturity profit & withdrawal voucher automation',
    'rinshiri.f3.c3': 'Member share certificates & nominee management',
    'rinshiri.f4.badge': 'Loan Processing',
    'rinshiri.f4.title': 'Loan Disbursement & Automated Schedules',
    'rinshiri.f4.desc': 'Create loan proposals with flat or declining-balance interest, guarantor verification, and automated repayment schedules.',
    'rinshiri.f4.c1': 'Daily, weekly, bi-weekly & monthly schedules',
    'rinshiri.f4.c2': 'Advance & partial installment adjustment',
    'rinshiri.f4.c3': 'Loan closure & NOC clearance certificates',
    'rinshiri.f5.badge': 'Monitoring',
    'rinshiri.f5.title': 'Overdue Alerts & Recovery Monitoring',
    'rinshiri.f5.desc': 'See which members have overdue installments and track field officer recovery rates directly on the dashboard.',
    'rinshiri.f5.c1': 'Automated overdue notice lists for defaulters',
    'rinshiri.f5.c2': 'Officer-wise collection targets & recovery metrics',
    'rinshiri.f5.c3': 'Collection sheet printing & day-end closing',
    'rinshiri.f6.badge': 'Compliance',
    'rinshiri.f6.title': 'PKSF & MRA Standard Financial Audit',
    'rinshiri.f6.desc': 'Automated generation of microfinance regulatory reports, balance sheets, and audit statements.',
    'rinshiri.f6.c1': 'Real-time trial balance, ledger & cash flow',
    'rinshiri.f6.c2': 'Investment & Loan Loss Provision (LLP) accounting',
    'rinshiri.f6.c3': 'Branch-wise audit-ready final accounts',
    'rinshiri.app.title': 'Rinshiri Now in Your Hands',
    'rinshiri.demo.title': 'Want a Live Demo of Rinshiri?',
    'rinshiri.faq.title': 'Frequently Asked Questions about Rinshiri',
    'rinshiri.faq.q1': 'Can field officers collect installments in remote areas without internet?',
    'rinshiri.faq.a1': 'Yes! The Rinshiri field app works offline. Collections can be recorded anywhere and auto-sync once internet access resumes.',
    'rinshiri.faq.q2': 'Do members receive instant proof of payment?',
    'rinshiri.faq.a2': 'Yes. Members immediately receive an SMS receipt, and officers can also print physical slips on portable Bluetooth printers.',
    'rinshiri.faq.q3': 'Can we configure custom DPS and FDR schemes?',
    'rinshiri.faq.a3': 'Yes, you can freely configure interest rates, durations, and installment amounts according to your organization’s policies.',
    'rinshiri.faq.q4': 'Can we migrate our existing ledger records into the software?',
    'rinshiri.faq.a4': 'Yes, all existing member savings and active loan balances can be imported via Excel in a single day.',

    // =====================================
    // LEGAL PAGES COMMON
    // =====================================
    'legal.back': 'Back to Home',
    'legal.updated': 'Last Updated: February 11, 2026',

    // PRIVACY POLICY
    'privacy.title': 'Privacy Policy',
    'privacy.s1.h': 'Introduction',
    'privacy.s1.p': 'Next Xen IT ("we", "our", or "the Company") is a technology solutions provider. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information.',
    'privacy.s2.h': 'Information We Collect',
    'privacy.s2.p': 'We may collect the following types of information:',
    'privacy.s2.l1.b': 'Personal Information:',
    'privacy.s2.l1.t': 'Name, email address, phone number, company name, and contact messages',
    'privacy.s2.l2.b': 'Usage & Performance Data:',
    'privacy.s2.l2.t': 'Your device type, browser, IP address, and interaction patterns',
    'privacy.s2.l3.b': 'Cookies & Tracking:',
    'privacy.s2.l3.t': 'We use cookies to improve your browsing experience',
    'privacy.s2.l4.b': 'Transaction Information:',
    'privacy.s2.l4.t': 'Payment and billing details (processed via secure payment gateways)',
    'privacy.s3.h': 'How We Use Your Information',
    'privacy.s3.p': 'We use collected information for the following purposes:',
    'privacy.s3.l1': 'To respond to your inquiries and deliver our services',
    'privacy.s3.l2': 'To personalize and improve your user experience',
    'privacy.s3.l3': 'To maintain, monitor, and enhance our website and software',
    'privacy.s3.l4': 'To send product updates and news (with your consent)',
    'privacy.s3.l5': 'To detect and prevent fraud or unauthorized access',
    'privacy.s3.l6': 'To comply with applicable legal obligations',
    'privacy.s4.h': 'Data Security',
    'privacy.s4.p': 'We implement industry-standard security safeguards to protect your personal data, including:',
    'privacy.s4.l1': 'SSL/TLS encryption',
    'privacy.s4.l2': 'Secure cloud data centers and encrypted backups',
    'privacy.s4.l3': 'Strict access controls and staff security training',
    'privacy.s4.l4': 'Regular security audits',
    'privacy.s5.h': 'Sharing Information with Third Parties',
    'privacy.s5.p': 'We do not sell or share your personal information with third parties, except in the following cases:',
    'privacy.s5.l1': 'With your explicit consent',
    'privacy.s5.l2': 'With trusted service providers (such as email delivery and payment processors)',
    'privacy.s5.l3': 'When required by law or legal process',
    'privacy.s6.h': 'Cookie Policy',
    'privacy.s6.p': 'We use cookies to enhance your browsing experience. You can control or disable cookies anytime through your browser settings.',
    'privacy.s7.h': 'Your Rights',
    'privacy.s7.p': 'You have the right to:',
    'privacy.s7.l1': 'Access the personal data we hold about you',
    'privacy.s7.l2': 'Request corrections to inaccurate information',
    'privacy.s7.l3': 'Request deletion of your personal data',
    'privacy.s7.l4': 'Opt out of marketing communications or data processing',
    'privacy.s8.h': 'Contact Us',
    'privacy.s8.p': 'If you have any questions about this Privacy Policy, please contact us:',
    'privacy.s8.emailLbl': 'Email:',
    'privacy.s8.phoneLbl': 'Phone:',

    // TERMS OF USE
    'terms.title': 'Terms of Use',
    'terms.s1.h': 'Welcome',
    'terms.s1.p': 'Welcome to Next Xen IT. The following Terms of Use govern your access to and use of our website and software services. By accessing or using our services, you agree to be bound by these terms.',
    'terms.s2.h': 'License to Use',
    'terms.s2.p': 'We grant you a limited, non-exclusive license to use our website and services under the following conditions:',
    'terms.s2.l1': 'You will use our services solely for lawful personal or business purposes',
    'terms.s2.l2': 'You will not reproduce, duplicate, or resell our proprietary content without permission',
    'terms.s2.l3': 'You will not attempt to hack, reverse-engineer, or gain unauthorized access',
    'terms.s2.l4': 'You will not disrupt or damage our systems or infrastructure',
    'terms.s3.h': 'User Responsibilities',
    'terms.s3.p': 'You are responsible for all activities conducted under your account. You agree not to:',
    'terms.s3.l1': 'Engage in any illegal or harmful activity',
    'terms.s3.l2': 'Infringe upon the intellectual property rights of others',
    'terms.s3.l3': 'Submit false or misleading information',
    'terms.s3.l4': 'Interfere with or abuse our services',
    'terms.s3.l5': 'Attempt fraudulent or deceptive actions',
    'terms.s4.h': 'Intellectual Property Rights',
    'terms.s4.p': 'All website content, logos, UI designs, and proprietary software belong exclusively to Next Xen IT. You may not copy, modify, or distribute them without prior written authorization.',
    'terms.s5.h': 'Limitation of Liability',
    'terms.s5.p': 'Next Xen IT provides services on an "as-is" basis and shall not be held liable for:',
    'terms.s5.l1': 'Service interruptions or temporary downtime',
    'terms.s5.l2': 'Accidental data loss beyond our control',
    'terms.s5.l3': 'Indirect or incidental damages',
    'terms.s5.l4': 'Loss of business revenue or profits',
    'terms.s5.p2': 'While we strive to maintain maximum uptime and reliability, 100% uninterrupted availability cannot be guaranteed.',
    'terms.s6.h': 'Changes to Terms',
    'terms.s6.p': 'We reserve the right to update these Terms of Use at any time. Material changes will be communicated via email or notice on our website. Continued use constitutes acceptance of the revised terms.',
    'terms.s7.h': 'Termination',
    'terms.s7.p': 'We reserve the right to suspend or terminate your account or access if you violate these Terms of Use.',
    'terms.s8.h': 'Governing Law',
    'terms.s8.p': 'These Terms of Use are governed by the laws of Bangladesh. Any disputes shall be subject to the jurisdiction of the courts in Bangladesh.',
    'terms.s9.h': 'Contact Us',
    'terms.s9.p': 'If you have any questions regarding these Terms of Use, please contact us:',

    // REFUND POLICY
    'refund.title': 'Refund Policy',
    'refund.s1.h': 'Our Commitment',
    'refund.s1.p': 'Next Xen IT believes in complete client satisfaction. If you are not satisfied with our services within the eligible scope, we offer a structured refund process reflecting confidence in our quality.',
    'refund.s2.h': 'Eligible Services',
    'refund.s2.p': 'The following services are eligible under this Refund Policy:',
    'refund.s2.l1': 'Custom Software Development Projects',
    'refund.s2.l2': 'Web Development Services',
    'refund.s2.l3': 'Mobile App Development',
    'refund.s2.l4': 'Consulting Services',
    'refund.s2.l5': 'Maintenance & Support Packages',
    'refund.s3.h': 'Refund Timeline',
    'refund.s3.p': 'Refund eligibility is determined by project milestone progress:',
    'refund.s3.l1.b': 'Initial Stage (0–7 Days):',
    'refund.s3.l1.t': 'Full refund available after the initial discovery/first sprint',
    'refund.s3.l2.b': 'Mid Stage (7–30 Days):',
    'refund.s3.l2.t': 'Up to 50% refund based on completed milestones',
    'refund.s3.l3.b': 'Final Stage (30+ Days):',
    'refund.s3.l3.t': 'No cash refund, though scheduled updates and fixes remain included',
    'refund.s3.l4.b': 'Completed Projects:',
    'refund.s3.l4.t': 'Limited warranty and support policy applies',
    'refund.s4.h': 'How to Request a Refund',
    'refund.s4.p': 'To submit a refund request, please follow these steps:',
    'refund.s4.l1': 'Contact us directly via email or phone',
    'refund.s4.l2': 'Clearly explain the reason for your dissatisfaction',
    'refund.s4.l3': 'Provide relevant deliverables and project communication history',
    'refund.s4.l4': 'Our team will review your request and respond within 5 business days',
    'refund.s4.l5': 'If approved, the refund will be processed within 7–10 business days',
    'refund.s5.h': 'Non-Refundable Situations',
    'refund.s5.p': 'Refunds cannot be issued under the following circumstances:',
    'refund.s5.l1': 'After final project delivery and passing acceptance testing',
    'refund.s5.l2': 'Project cancellation by the client without valid cause after the first 30 days',
    'refund.s5.l3': 'Delays caused by client unresponsiveness or missing required materials',
    'refund.s5.l4': 'Out-of-scope change requests outside the signed agreement',
    'refund.s5.l5': 'Consumed maintenance and support hours/charges',
    'refund.s6.h': 'Partial Delivery Refunds',
    'refund.s6.p': 'If a project is partially completed and you request cancellation for the remaining portion, partial refunds apply as follows:',
    'refund.s6.l1': 'More than 25% work completed = 5% refund of remaining milestone',
    'refund.s6.l2': 'More than 50% work completed = No refund applicable',
    'refund.s7.h': 'Payment Method Return',
    'refund.s7.p': 'Approved refunds are returned via the original payment method. Credit card refunds typically take 7–10 business days, while bank transfers may take 10–15 business days.',
    'refund.s8.h': 'Dispute Resolution',
    'refund.s8.p': 'If you disagree with a refund decision, you may raise a dispute with your payment provider; however, we kindly encourage reaching out to our team first for swift resolution.',
    'refund.s9.h': 'Contact Us',
    'refund.s9.p': 'If you have any questions about this Refund Policy, please contact us:',

    // COOKIE POLICY
    'cookie.title': 'Cookie Policy',
    'cookie.s1.h': 'What Are Cookies?',
    'cookie.s1.p': 'Cookies are small text files stored on your device by your web browser. They help websites remember your preferences, session state, and browsing settings.',
    'cookie.s2.h': 'Why We Use Cookies',
    'cookie.s2.p': 'Next Xen IT uses cookies for the following purposes:',
    'cookie.s2.l1.b': 'Essential Cookies:',
    'cookie.s2.l1.t': 'To maintain core website functionality and navigation',
    'cookie.s2.l2.b': 'Performance Cookies:',
    'cookie.s2.l2.t': 'To measure page loading speed and system performance',
    'cookie.s2.l3.b': 'Functional Cookies:',
    'cookie.s2.l3.t': 'To remember your language, theme, and display preferences',
    'cookie.s2.l4.b': 'Marketing Cookies:',
    'cookie.s2.l4.t': 'To deliver relevant content based on your interests',
    'cookie.s2.l5.b': 'Analytics Cookies:',
    'cookie.s2.l5.t': 'To understand how visitors interact with our website',
    'cookie.s3.h': 'Types of Cookies We Use',
    'cookie.s3.p1.b': 'First-Party Cookies:',
    'cookie.s3.p1.t': 'Set directly by Next Xen IT',
    'cookie.s3.l1': 'sessionid - To manage your active session',
    'cookie.s3.l2': 'theme - To save your Dark/Light mode preference',
    'cookie.s3.l3': 'user_preferences - To remember your language and site preferences',
    'cookie.s3.p2.b': 'Third-Party Cookies:',
    'cookie.s3.p2.t': 'Set by our analytics and technology partners',
    'cookie.s3.l4': 'Google Analytics - To analyze overall website traffic',
    'cookie.s3.l5': 'Facebook Pixel - To measure advertising campaign effectiveness',
    'cookie.s4.h': 'How to Manage Cookies',
    'cookie.s4.p': 'You can control or delete cookies anytime through your browser settings:',
    'cookie.s4.l1.b': 'Google Chrome:',
    'cookie.s4.l1.t': 'Settings > Privacy and security > Cookies and other site data',
    'cookie.s4.l2.b': 'Mozilla Firefox:',
    'cookie.s4.l2.t': 'Preferences > Privacy & Security > Cookies and Site Data',
    'cookie.s4.l3.b': 'Safari:',
    'cookie.s4.l3.t': 'Preferences > Privacy > Cookies and website data',
    'cookie.s4.l4.b': 'Microsoft Edge:',
    'cookie.s4.l4.t': 'Settings > Cookies and site permissions',
    'cookie.s5.h': 'Cookie Expiration',
    'cookie.s5.p': 'Cookies remain active for the following durations:',
    'cookie.s5.l1.b': 'Session Cookies:',
    'cookie.s5.l1.t': 'Automatically deleted when you close your browser',
    'cookie.s5.l2.b': 'Persistent Cookies:',
    'cookie.s5.l2.t': 'Stored on your device for up to 1 year',
    'cookie.s5.l3.b': 'Analytics Cookies:',
    'cookie.s5.l3.t': 'Typically retained for up to 2 years',
    'cookie.s6.h': 'Do Not Track (DNT)',
    'cookie.s6.p': 'If your browser sends a "Do Not Track" signal, we honor that preference and refrain from setting marketing-related cookies.',
    'cookie.s7.h': 'Third-Party Cookie Policies',
    'cookie.s7.p': 'We use third-party tools such as Google Analytics and Facebook Pixel, each governed by their own cookie policies:',
    'cookie.s7.l1': "Google's Privacy Policy",
    'cookie.s7.l2': "Facebook's Cookie Policy",
    'cookie.s8.h': 'Cookie Banner & Consent',
    'cookie.s8.p': 'On your first visit, you may accept all cookies or restrict your browser to essential cookies only.',
    'cookie.s9.h': 'Updates & Changes',
    'cookie.s9.p': 'We may update this Cookie Policy from time to time. Significant updates will be posted on this page.',
    'cookie.s10.h': 'Contact Us',
    'cookie.s10.p': 'If you have any questions about this Cookie Policy, please contact us:',

    // =====================================
    // 404 PAGE (404.html)
    // =====================================
    'notfound.code': '404',
    'notfound.title': 'Sorry, Page Not Found',
    'notfound.desc': 'The link you followed may have been moved, deleted, or mistyped.',
    'notfound.homeBtn': 'Go to Homepage',
    'notfound.servicesBtn': 'Explore Our Services',
  };

  // Localized Interactive SaaS Playground data
  const PLAYGROUND_DATA = {
    bn: {
      edusync: {
        badge: 'এডুকেশন ম্যানেজমেন্ট',
        title: 'EduSync - আধুনিক স্কুল ও শিক্ষা প্রতিষ্ঠান ERP',
        tagline: 'স্টুডেন্ট, প্যারেন্ট ও টিচারদের জন্য সমন্বিত ক্লাউড ইকোসিস্টেম',
        desc: 'ভর্তি প্রক্রিয়া, ডিজিটাল হাজিরা, অনলাইন ফি কালেকশন, রেজাল্ট শিট ও এসএমএস নোটিফিকেশন সহ যেকোনো শিক্ষা প্রতিষ্ঠান পরিচালনার জন্য একটি নির্ভরযোগ্য অল-ইন-ওয়ান সমাধান।',
        metric1: '৮৫%', metric1Lbl: 'সময় সাশ্রয়',
        metric2: '১০০%', metric2Lbl: 'ডিজিটাল কালেকশন',
        metric3: '২৪/৭', metric3Lbl: 'ক্লাউড অটোমেশন',
        features: [
          'ডিজিটাল স্টুডেন্ট ও প্যারেন্ট পোর্টাল',
          'বিকাশ/নগদ অটো ফি কালেকশন গেটওয়ে',
          '১-ক্লিকে রেজাল্ট কার্ড ও গ্রেডিং শিট',
          'স্বয়ংক্রিয় বাল্ক এসএমএস এলার্ট',
        ],
        demoUrl: 'https://edusync.nextxenit.com',
        frameUrl: 'https://edusync.nextxenit.com',
        img: 'images/app/edusync-1.webp',
      },
      hr: {
        badge: 'হিউম্যান রিসোর্স ও পেরোল',
        title: 'NextXen HR & Payroll - স্মার্ট কর্মী ব্যবস্থাপনা',
        tagline: 'হাজিরা ট্র্যাকিং, বায়োমেট্রিক ও অটোমেটেড স্যালারি প্রসেসিং',
        desc: 'ম্যানুয়াল পেরোল ও হাজিরা খাতার ঝামেলা দূর করে সম্পূর্ণ স্বয়ংক্রিয় কর্মী তথ্য, ছুটি অনুমোদন, ওভারটাইম ক্যালকুলেশন ও পে-স্লিপ জেনারেট করুন।',
        metric1: '৯০%', metric1Lbl: 'এইচআর সময় সাশ্রয়',
        metric2: '১০০%', metric2Lbl: 'নির্ভুল স্যালারি',
        metric3: 'রিয়েল-টাইম', metric3Lbl: 'বায়োমেট্রিক সিঙ্ক',
        features: [
          'বায়োমেট্রিক ডিভাইস ও জিও-ফেন্সিং হাজিরা',
          '১-ক্লিকে বোনাস ও ট্যাক্সসহ বেতন শিট',
          'মোবাইল অ্যাপ থেকে ছুটি আবেদন ও অনুমোদন',
          'ব্যাংক ট্রান্সফার স্টেটমেন্ট এক্সপোর্ট',
        ],
        demoUrl: 'https://hr.nextxenit.com',
        frameUrl: 'https://hr.nextxenit.com',
        img: 'images/app/hr-payroll-1.webp',
      },
      drhour: {
        badge: 'হেলথকেয়ার ও বুকিং',
        title: 'Dr Hour - ডাক্তার অ্যাপয়েন্টমেন্ট ও স্মার্ট ক্লিনিক ইআরপি',
        tagline: 'অনলাইন সিরিয়াল, ডিজিটাল প্রেসক্রিপশন ও ফার্মেসি বিলিং',
        desc: 'রোগীদের দীর্ঘ লাইনে দাঁড়িয়ে থাকার দিন শেষ। এসএমএস ও কিউআর কোড সিরিয়াল, চেম্বার টিভি ডিসপ্লে এবং ডিজিটাল রোগী হিস্ট্রি ম্যানেজমেন্ট।',
        metric1: '০ মিনিট', metric1Lbl: 'অনাকাঙ্ক্ষিত অপেক্ষা',
        metric2: '১০০%', metric2Lbl: 'ডিজিটাল হিস্ট্রি',
        metric3: 'লাইভ', metric3Lbl: 'টিভি কিউ ডিসপ্লে',
        features: [
          'অনলাইন স্মার্ট পেশেন্ট সিরিয়াল বুকিং',
          'চেম্বার ওয়েটিং ডিসপ্লে কিউ বোর্ড',
          '১-মিনিটে প্রফেশনাল ডিজিটাল প্রেসক্রিপশন',
          'ইনভেস্টিগেশন ও ফার্মেসি সমন্বিত বিলিং',
        ],
        demoUrl: 'https://dr-hour.nextxenit.com',
        frameUrl: 'https://dr-hour.nextxenit.com',
        img: 'images/app/dr-hour-1.webp',
      },
      dinepos: {
        badge: 'রেস্টুরেন্ট, ক্যাফে ও POS',
        title: 'DinePOS - স্মার্ট রেস্টুরেন্ট ও ক্যাফে ম্যানেজমেন্ট POS',
        tagline: 'ক্লাউড পয়েন্ট অব সেল, কিচেন ডিসপ্লে (KDS), টেবিল বুকিং ও বিলিং',
        desc: 'দ্রুততম বিলিং, টেবিল ম্যানেজমেন্ট, অটোমেটেড স্টক ইনভেন্টরি এবং লাভ-ক্ষতির লাইভ হিসাবের জন্য সেরা রেস্টুরেন্ট POS সমাধান।',
        metric1: '৩ সেকেন্ড', metric1Lbl: 'প্রতি বিলিং সময়',
        metric2: 'লাইভ', metric2Lbl: 'স্টক এলার্ট',
        metric3: '১০০%', metric3Lbl: 'সঠিক হিসাব',
        features: [
          'টাচ পিওএস ও কিচেন অর্ডার ডিসপ্লে (KDS)',
          'বারকোড স্ক্যানার ও থার্মাল প্রিন্ট সাপোর্ট',
          'স্টক অ্যালার্ট ও অটোমেটেড সাপ্লায়ার লেজার',
          'দৈনিক বিক্রয় ও ভ্যাট রিটার্ন রিপোর্ট',
        ],
        demoUrl: 'https://dinepos.nextxenit.com',
        frameUrl: 'https://dinepos.nextxenit.com',
        img: 'images/app/dinepos-1.webp',
      },
      rinshiri: {
        badge: 'ক্ষুদ্রঋণ ও সমিতি ম্যানেজমেন্ট',
        title: 'Rinshiri - ক্ষুদ্রঋণ ও সমবায় সমিতি ম্যানেজমেন্ট ERP',
        tagline: 'মাঠ পর্যায়ের রিয়েলটাইম কিস্তি কালেকশন ও হিসাব খাতা',
        desc: 'সমবায় সমিতি ও ক্ষুদ্রঋণ প্রতিষ্ঠানের সদস্য হিসাব, ঋণ অনুমোদন, সাপ্তাহিক/মাসিক কিস্তি কালেকশন এবং অটো পাসবুক আপডেট।',
        metric1: '১০০%', metric1Lbl: 'মাঠ পর্যায়ের স্বচ্ছতা',
        metric2: 'ইনস্ট্যান্ট', metric2Lbl: 'এসএমএস রিসিপ্ট',
        metric3: 'অফলাইন', metric3Lbl: 'মোবাইল কালেকশন',
        features: [
          'মাঠকর্মীদের জন্য অ্যান্ড্রয়েড কালেকশন অ্যাপ',
          'সঞ্চয় ও ঋণ কিস্তির তাৎক্ষণিক ডিজিটাল রশিদ',
          'অটোমেটেড ডিউ ও রিকভারি এনালাইসিস',
          'পিকেএসএফ (PKSF) ও এনজিও ব্যুরো স্ট্যান্ডার্ড',
        ],
        demoUrl: 'https://rinshiri.nextxenit.com',
        frameUrl: 'https://rinshiri.nextxenit.com',
        img: 'images/app/rinshiri-1.webp',
      },
    },
    en: {
      edusync: {
        badge: 'Education Management',
        title: 'EduSync - Modern School & Institute Cloud ERP',
        tagline: 'Unified cloud ecosystem for students, parents, and teachers',
        desc: 'A reliable all-in-one platform to run any educational institution — admissions, digital attendance, online fee collection, report cards, and automated SMS alerts.',
        metric1: '85%', metric1Lbl: 'Time Saved',
        metric2: '100%', metric2Lbl: 'Digital Collection',
        metric3: '24/7', metric3Lbl: 'Cloud Automation',
        features: [
          'Digital Student & Parent Portal',
          'Automated Online Fee Payment Gateway',
          '1-Click Report Cards & Grading Sheets',
          'Automated Bulk SMS & Push Alerts',
        ],
        demoUrl: 'https://edusync.nextxenit.com',
        frameUrl: 'https://edusync.nextxenit.com',
        img: 'images/app/edusync-1.webp',
      },
      hr: {
        badge: 'Human Resource & Payroll',
        title: 'NextXen HR & Payroll - Smart Workforce Management',
        tagline: 'Attendance tracking, biometric sync & automated salary processing',
        desc: 'Eliminate manual spreadsheets with fully automated employee records, leave approvals, overtime calculation, and 1-click payslip generation.',
        metric1: '90%', metric1Lbl: 'HR Time Saved',
        metric2: '100%', metric2Lbl: 'Accurate Payroll',
        metric3: 'Real-Time', metric3Lbl: 'Biometric Sync',
        features: [
          'Biometric Device & Geo-Fencing Attendance',
          '1-Click Salary Sheet with Tax & Bonuses',
          'Mobile Leave Application & Approvals',
          'Bank Transfer Statement Export',
        ],
        demoUrl: 'https://hr.nextxenit.com',
        frameUrl: 'https://hr.nextxenit.com',
        img: 'images/app/hr-payroll-1.webp',
      },
      drhour: {
        badge: 'Healthcare & Booking',
        title: 'Dr Hour - Doctor Appointments & Smart Clinic ERP',
        tagline: 'Online queuing, digital prescriptions & integrated clinic billing',
        desc: 'End long waiting-room lines with SMS & QR queue tokens, live TV waiting displays, and cloud-based patient medical history.',
        metric1: '0 Min', metric1Lbl: 'Unwanted Wait',
        metric2: '100%', metric2Lbl: 'Digital History',
        metric3: 'Live', metric3Lbl: 'TV Queue Display',
        features: [
          'Online Smart Patient Appointment Booking',
          'Waiting Room Live TV Queue Board',
          '1-Minute Professional Digital Prescriptions',
          'Integrated Lab & Pharmacy Billing',
        ],
        demoUrl: 'https://dr-hour.nextxenit.com',
        frameUrl: 'https://dr-hour.nextxenit.com',
        img: 'images/app/dr-hour-1.webp',
      },
      dinepos: {
        badge: 'Restaurant, Cafe & POS',
        title: 'DinePOS - Smart Restaurant & Cafe Cloud POS',
        tagline: 'Cloud Point of Sale, Kitchen Display (KDS), table reservations & billing',
        desc: 'Built for high-speed billing, table management, recipe-based stock inventory, and real-time profit & loss tracking.',
        metric1: '3 Sec', metric1Lbl: 'Per Bill Print',
        metric2: 'Live', metric2Lbl: 'Stock Alerts',
        metric3: '100%', metric3Lbl: 'Accurate Ledger',
        features: [
          'Touch POS & Kitchen Order Display (KDS)',
          'Barcode Scanner & Thermal Printer Support',
          'Low-Stock Alerts & Supplier Ledger',
          'Daily Sales & Tax/VAT Return Reports',
        ],
        demoUrl: 'https://dinepos.nextxenit.com',
        frameUrl: 'https://dinepos.nextxenit.com',
        img: 'images/app/dinepos-1.webp',
      },
      rinshiri: {
        badge: 'Microfinance & Cooperatives',
        title: 'Rinshiri - Microfinance & Cooperative Cloud ERP',
        tagline: 'Real-time field installment collection & automated accounting',
        desc: 'Member accounts, loan approvals, weekly/monthly installment collection, and instant SMS passbook updates for microfinance & NGOs.',
        metric1: '100%', metric1Lbl: 'Field Transparency',
        metric2: 'Instant', metric2Lbl: 'SMS Receipts',
        metric3: 'Offline', metric3Lbl: 'Mobile Collection',
        features: [
          'Android Field Collection App for Officers',
          'Instant Digital SMS Receipts for Savings & Loans',
          'Automated Overdue & Recovery Analytics',
          'PKSF & Regulatory Audit-Ready Reporting',
        ],
        demoUrl: 'https://rinshiri.nextxenit.com',
        frameUrl: 'https://rinshiri.nextxenit.com',
        img: 'images/app/rinshiri-1.webp',
      },
    },
  };

  PLAYGROUND_DATA.bn.billify = PLAYGROUND_DATA.bn.dinepos;
  PLAYGROUND_DATA.bn.ngo = PLAYGROUND_DATA.bn.rinshiri;
  PLAYGROUND_DATA.en.billify = PLAYGROUND_DATA.en.dinepos;
  PLAYGROUND_DATA.en.ngo = PLAYGROUND_DATA.en.rinshiri;

  const ROI_DATA = {
    bn: {
      school: {
        title: 'EduSync School ERP',
        sub: 'স্কুল ও শিক্ষা প্রতিষ্ঠানের শিক্ষার্থী, অভিভাবক ও অ্যাকাডেমিক ইকোসিস্টেম।',
        hours: { small: '৪০+ ঘণ্টা', medium: '৪০+ ঘণ্টা', large: '৮০+ ঘণ্টা', enterprise: '১২০+ ঘণ্টা' },
      },
      corporate: {
        title: 'NextXen HR & Payroll',
        sub: 'বায়োমেট্রিক হাজিরা, ছুটি ব্যবস্থাপনা ও ১-ক্লিকে ১০০% নির্ভুল স্যালারি শিট।',
        hours: { small: '৩০+ ঘণ্টা', medium: '৩০+ ঘণ্টা', large: '৬০+ ঘণ্টা', enterprise: '১০০+ ঘণ্টা' },
      },
      clinic: {
        title: 'Dr Hour Clinic Management',
        sub: 'অনলাইন সিরিয়াল বুকিং, চেম্বার টিভি কিউ এবং ডিজিটাল প্রেসক্রিপশন।',
        hours: { small: '৫০+ ঘণ্টা', medium: '৫০+ ঘণ্টা', large: '৫০+ ঘণ্টা', enterprise: '৫০+ ঘণ্টা' },
      },
      restaurant: {
        title: 'DinePOS Restaurant POS',
        sub: 'টাচ পিওএস, কিচেন ডিসপ্লে (KDS), টেবিল অর্ডার ও লাইভ ইনভেন্টরি।',
        hours: { small: '৪৫+ ঘণ্টা', medium: '৪৫+ ঘণ্টা', large: '৪৫+ ঘণ্টা', enterprise: '৪৫+ ঘণ্টা' },
      },
      ngo: {
        title: 'Rinshiri Microfinance ERP',
        sub: 'ক্ষুদ্রঋণ, সমবায় সমিতি ও মাঠ পর্যায়ের কিস্তি কালেকশন অটোমেশন।',
        hours: { small: '৭০+ ঘণ্টা', medium: '৭০+ ঘণ্টা', large: '৭০+ ঘণ্টা', enterprise: '১৫০+ ঘণ্টা' },
      },
      custom: {
        title: 'NextXen কাস্টম ক্লাউড সল্যুশন',
        sub: 'আপনার ব্যবসার নির্দিষ্ট প্রয়োজন অনুযায়ী কাস্টমাইজড সফটওয়্যার ও এন্টারপ্রাইজ সিস্টেম।',
        hours: { small: '৮০+ ঘণ্টা', medium: '৮০+ ঘণ্টা', large: '৮০+ ঘণ্টা', enterprise: '৮০+ ঘণ্টা' },
      },
      setup: { standard: '২৪ ঘণ্টা', pro: '৪৮ ঘণ্টা (কাস্টমাইজড)' },
    },
    en: {
      school: {
        title: 'EduSync School ERP',
        sub: 'Unified student, parent, and academic management suite for educational institutions.',
        hours: { small: '40+ Hours', medium: '40+ Hours', large: '80+ Hours', enterprise: '120+ Hours' },
      },
      corporate: {
        title: 'NextXen HR & Payroll',
        sub: 'Biometric attendance, leave workflows, and 1-click 100% accurate payroll sheets.',
        hours: { small: '30+ Hours', medium: '30+ Hours', large: '60+ Hours', enterprise: '100+ Hours' },
      },
      clinic: {
        title: 'Dr Hour Clinic Management',
        sub: 'Online appointment booking, waiting room TV queue display, and digital prescriptions.',
        hours: { small: '50+ Hours', medium: '50+ Hours', large: '50+ Hours', enterprise: '50+ Hours' },
      },
      restaurant: {
        title: 'DinePOS Restaurant POS',
        sub: 'Touch POS, Kitchen Display System (KDS), table orders, and live recipe inventory.',
        hours: { small: '45+ Hours', medium: '45+ Hours', large: '45+ Hours', enterprise: '45+ Hours' },
      },
      ngo: {
        title: 'Rinshiri Microfinance ERP',
        sub: 'Microfinance, cooperative savings, loans, and field installment collection automation.',
        hours: { small: '70+ Hours', medium: '70+ Hours', large: '70+ Hours', enterprise: '150+ Hours' },
      },
      custom: {
        title: 'NextXen Custom Cloud Solution',
        sub: 'Tailored enterprise software and cloud platforms engineered around your exact business workflow.',
        hours: { small: '80+ Hours', medium: '80+ Hours', large: '80+ Hours', enterprise: '80+ Hours' },
      },
      setup: { standard: '24 Hours', pro: '48 Hours (Customized)' },
    },
  };

  function getPageId() {
    if (document.body && document.body.dataset.page) {
      return document.body.dataset.page;
    }
    const path = (window.location.pathname || '').toLowerCase();
    const file = path.split('/').pop() || 'index.html';
    if (!file || file === 'index.html') return 'home';
    return file.replace(/\.html$/, '');
  }

  function detectSyncLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'bn' || saved === 'en') return saved;

      const cached = JSON.parse(localStorage.getItem(GEO_CACHE_KEY) || 'null');
      if (cached && (Date.now() - cached.ts) < GEO_TTL_MS && (cached.lang === 'bn' || cached.lang === 'en')) {
        return cached.lang;
      }
    } catch (e) {}

    let tz = '';
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch (e) {}
    const navLangs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    const hasBn = navLangs.some(l => String(l).toLowerCase().startsWith('bn'));
    return (tz === 'Asia/Dhaka' || hasBn) ? 'bn' : 'en';
  }

  let currentLang = window.__NX_LANG__ || detectSyncLang();

  function captureOriginalMeta() {
    if (originalMeta.captured) return;
    originalMeta.captured = true;
    originalMeta.title = document.title;
    const descEl = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    originalMeta.description = descEl ? descEl.getAttribute('content') : '';
    originalMeta.ogTitle = ogTitle ? ogTitle.getAttribute('content') : '';
    originalMeta.ogDesc = ogDesc ? ogDesc.getAttribute('content') : '';
    originalMeta.ogLocale = ogLocale ? ogLocale.getAttribute('content') : 'bn_BD';
    originalMeta.twTitle = twTitle ? twTitle.getAttribute('content') : '';
    originalMeta.twDesc = twDesc ? twDesc.getAttribute('content') : '';
  }

  function applyMeta(lang) {
    captureOriginalMeta();
    const pageId = getPageId();
    const enMeta = META_EN[pageId];
    const descEl = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    const twDesc = document.querySelector('meta[name="twitter:description"]');

    if (lang === 'en' && enMeta) {
      document.title = enMeta.title;
      if (descEl) descEl.setAttribute('content', enMeta.description);
      if (ogTitle) ogTitle.setAttribute('content', enMeta.title);
      if (ogDesc) ogDesc.setAttribute('content', enMeta.description);
      if (ogLocale) ogLocale.setAttribute('content', 'en_US');
      if (twTitle) twTitle.setAttribute('content', enMeta.title);
      if (twDesc) twDesc.setAttribute('content', enMeta.description);
    } else {
      document.title = originalMeta.title;
      if (descEl) descEl.setAttribute('content', originalMeta.description);
      if (ogTitle) ogTitle.setAttribute('content', originalMeta.ogTitle);
      if (ogDesc) ogDesc.setAttribute('content', originalMeta.ogDesc);
      if (ogLocale) ogLocale.setAttribute('content', originalMeta.ogLocale);
      if (twTitle) twTitle.setAttribute('content', originalMeta.twTitle);
      if (twDesc) twDesc.setAttribute('content', originalMeta.twDesc);
    }
  }

  function applyAttrTranslation(el, attrName, key, lang) {
    if (!key) return;
    let saved = originalAttrMap.get(el);
    if (!saved) {
      saved = {};
      originalAttrMap.set(el, saved);
    }
    if (!(attrName in saved)) {
      saved[attrName] = el.getAttribute(attrName) || '';
    }
    if (lang === 'en' && key in EN) {
      el.setAttribute(attrName, EN[key]);
    } else {
      el.setAttribute(attrName, saved[attrName]);
    }
  }

  function applyTranslations(root = document) {
    const lang = currentLang;

    root.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (!originalTextMap.has(el)) {
        originalTextMap.set(el, el.textContent);
      }
      if (lang === 'en' && key in EN) {
        el.textContent = EN[key];
      } else {
        el.textContent = originalTextMap.get(el);
      }
    });

    root.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (!originalHtmlMap.has(el)) {
        originalHtmlMap.set(el, el.innerHTML);
      }
      if (lang === 'en' && key in EN) {
        el.innerHTML = EN[key];
      } else {
        el.innerHTML = originalHtmlMap.get(el);
      }
    });

    root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      applyAttrTranslation(el, 'placeholder', el.getAttribute('data-i18n-placeholder'), lang);
    });

    root.querySelectorAll('[data-i18n-aria]').forEach(el => {
      applyAttrTranslation(el, 'aria-label', el.getAttribute('data-i18n-aria'), lang);
    });

    root.querySelectorAll('[data-i18n-title]').forEach(el => {
      applyAttrTranslation(el, 'title', el.getAttribute('data-i18n-title'), lang);
    });

    root.querySelectorAll('[data-i18n-alt]').forEach(el => {
      applyAttrTranslation(el, 'alt', el.getAttribute('data-i18n-alt'), lang);
    });

    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear().toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', { useGrouping: false });
    }

    if (root === document) {
      applyMeta(lang);
      updateSwitchersUI(lang);
    }
  }

  function updateSwitchersUI(lang) {
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.setAttribute('aria-label', lang === 'en' ? EN['common.nav.langAria'] : 'ভাষা পরিবর্তন করুন (বাংলা / English)');
      btn.querySelectorAll('.lang-opt').forEach(opt => {
        const isCurrent = opt.getAttribute('data-lang-opt') === lang;
        opt.classList.toggle('active', isCurrent);
        opt.setAttribute('aria-pressed', String(isCurrent));
      });
    });
  }

  function ensureMobileSwitcher() {
    const navContainer = document.querySelector('.nav-container');
    const menuBtn = document.querySelector('.menu-btn, .mobile-toggle');
    const desktopToggle = document.querySelector('.nav-links .lang-toggle');
    if (!navContainer || !menuBtn || !desktopToggle) return;
    if (navContainer.querySelector('.lang-toggle-mobile')) return;

    const mobileBtn = desktopToggle.cloneNode(true);
    mobileBtn.classList.add('lang-toggle-mobile');
    navContainer.insertBefore(mobileBtn, menuBtn);
  }

  function bindSwitcherEvents() {
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      if (btn.dataset.i18nBound === 'true') return;
      btn.dataset.i18nBound = 'true';
      btn.addEventListener('click', (e) => {
        const opt = e.target.closest('.lang-opt');
        const nextLang = opt
          ? opt.getAttribute('data-lang-opt')
          : (currentLang === 'bn' ? 'en' : 'bn');
        if (nextLang && nextLang !== currentLang) {
          setLang(nextLang, true);
        } else if (!opt) {
          setLang(currentLang === 'bn' ? 'en' : 'bn', true);
        }
      });
    });
  }

  function setLang(lang, isManual = true) {
    if (lang !== 'bn' && lang !== 'en') return;
    currentLang = lang;
    if (isManual) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {}
    }
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    window.__NX_LANG__ = lang;

    applyTranslations(document);
    window.dispatchEvent(new CustomEvent('lang:change', { detail: { lang } }));
  }

  async function fetchCountryWithTimeout(url, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function verifyGeoDefault() {
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
      const cached = JSON.parse(localStorage.getItem(GEO_CACHE_KEY) || 'null');
      if (cached && (Date.now() - cached.ts) < GEO_TTL_MS && (cached.lang === 'bn' || cached.lang === 'en')) {
        if (cached.lang !== currentLang) setLang(cached.lang, false);
        return;
      }
    } catch (e) {}

    let country = null;
    try {
      const data = await fetchCountryWithTimeout('https://api.country.is/', 2500);
      country = data && data.country ? String(data.country).toUpperCase() : null;
    } catch (e) {
      try {
        const data2 = await fetchCountryWithTimeout('https://get.geojs.io/v1/ip/country.json', 2500);
        country = data2 && data2.country ? String(data2.country).toUpperCase() : null;
      } catch (e2) {}
    }

    if (!country || country.length !== 2) return;
    const geoLang = country === 'BD' ? 'bn' : 'en';

    try {
      localStorage.setItem(GEO_CACHE_KEY, JSON.stringify({
        country,
        lang: geoLang,
        ts: Date.now(),
      }));
    } catch (e) {}

    // Respect manual preference if user toggled while geo request was in flight
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch (e) {}

    if (geoLang !== currentLang) {
      setLang(geoLang, false);
    }
  }

  function t(key, fallbackBn = '') {
    if (currentLang === 'en' && key in EN) return EN[key];
    return fallbackBn;
  }

  function init() {
    ensureMobileSwitcher();
    bindSwitcherEvents();
    applyTranslations(document);
    document.documentElement.classList.remove('i18n-pending');
    verifyGeoDefault();
  }

  window.NextXenI18n = {
    getLang: () => currentLang,
    setLang,
    t,
    applyTranslations,
    getPlaygroundData: () => PLAYGROUND_DATA[currentLang] || PLAYGROUND_DATA.bn,
    getRoiData: () => ROI_DATA[currentLang] || ROI_DATA.bn,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
