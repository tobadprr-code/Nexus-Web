import type { Translations } from "./types";

// English. In headings, text between *asterisks* is rendered as the highlighted accent.
export const en: Translations = {
  nav: {
    services: "Services",
    projects: "Projects",
    process: "Process",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    cta: "Let's talk",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
    language: "Language",
  },
  whatsapp: {
    defaultMessage: "Hi NEXUS Dev! I'd like to automate my business, can you tell me more?",
    floatLabel: "Message us on WhatsApp",
  },
  hero: {
    badge: "Systems, websites and AI automation",
    titlePre: "Systems that",
    titleHighlight: "automate",
    titlePost: "your business",
    subtitle:
      "Websites, management systems and AI-powered WhatsApp bots, custom-built for local businesses. Fewer spreadsheets and manual messages, more time for you.",
    ctaPrimary: "Chat on WhatsApp",
    ctaSecondary: "View projects",
    trust: ["Same-day reply", "Fixed price, no surprises", "Ready in days, not months"],
  },
  demo: {
    business: "North Car Wash",
    online: "online",
    botLabel: "Automatic assistant",
    script: [
      { from: "client", text: "Hi! I'd like a slot for today" },
      { from: "bot", text: "Hi! 👋 I have 5:30 PM or 6:15 PM open today. Which works best?" },
      { from: "client", text: "5:30 👍" },
      { from: "bot", text: "Done ✅ Booking confirmed: today 5:30 PM · Bay 2. I'll remind you an hour before." },
    ],
    systemNote: "Booking saved in the system",
    events: [
      { title: "Booking confirmed", detail: "Today 5:30 PM · Bay 2" },
      { title: "Reminder scheduled", detail: "Goes out at 4:30 PM" },
      { title: "Dashboard updated", detail: "Nobody typed a thing" },
    ],
    intro: "Hi 👋 Type as if you were one of your customers. Try asking me for a booking.",
    placeholder: "Type as a customer…",
    hint: "Live demo · try it yourself",
    suggestions: ["I want a booking", "How much is it?", "What are your hours?"],
    send: "Send",
    chatDefault:
      "Noted. A real NEXUS bot would keep this conversation going until it's solved on its own: booking, charging or handing you over to a person.",
    chatReplies: [
      { match: /appointment|book|slot|reserv/i, reply: "Done! You're booked for tomorrow at 10:00 AM ✅ The confirmation arrives right here." },
      { match: /price|cost|how much/i, reply: "Here are the current prices 👇 Full wash, express and detailing. Want me to book you a slot?" },
      { match: /due|payment|pay|invoice/i, reply: "You can pay by bank transfer, Mercado Pago or cash. Shall I send you the payment link?" },
      { match: /hours|open|schedule|time/i, reply: "We're open Monday to Saturday, 8 AM to 9 PM. I answered this on my own, without anyone typing it by hand." },
      { match: /\bhi\b|hello|hey|good morning/i, reply: "Hi! 👋 I'm the car wash assistant. I can book you a slot or share prices and hours. What do you need?" },
    ],
    cta: "I want a bot like this for my business",
  },
  industries: ["Gyms", "Car services", "Kiosks", "Car washes", "Clinics", "Repair shops", "Cabins", "Shops"],
  compare: {
    tag: "The problem",
    heading: "Your business shouldn't depend on *spreadsheets and manual messages*",
    subtitle:
      "Most local businesses still run on notebooks, spreadsheets and hand-typed WhatsApp messages. We bring order to that operation with a system built for your industry.",
    beforeTitle: "Today, without a system",
    beforeItems: [
      "Members, bookings and payments tracked in spreadsheets or notebooks",
      "WhatsApp messages typed by hand, one by one",
      "Due dates and payments that slip through",
      "Gut-feel decisions, with no clear numbers",
    ],
    afterTitle: "With NEXUS",
    afterItems: [
      "Everything in one system, tailored to your industry",
      "Automatic notices, reminders and replies, 24/7",
      "Due dates and payments tracked automatically",
      "Reports and metrics in real time",
    ],
    mission:
      "Our mission: every local business should have the same technology big chains use, scaled to its size and budget.",
  },
  services: {
    tag: "What we do",
    heading: "From your website to *the system running* behind it",
    subtitle:
      "The website that brings you customers, the system that organizes your day and the bots that answer for you. All connected.",
    items: [
      { title: "Custom management systems", text: "Members, bookings, stock, payments and daily operations in one place, 100% adapted to your industry." },
      { title: "Websites that sell", text: "Corporate sites, landing pages and client portals: modern, fast and built to turn visits into customers." },
      { title: "WhatsApp automations", text: "Bots that book appointments, charge, answer questions and remind about due dates, without anyone typing by hand." },
      { title: "AI-powered solutions", text: "Language models applied to your business: they understand what each customer asks, classify messages and reply on their own." },
      { title: "Dashboards & reports", text: "Clear panels with what matters: revenue, attendance, critical stock and real-time metrics." },
      { title: "Custom mobile apps", text: "Android and iOS apps connected to your management system and your sales channels." },
    ],
    visuals: {
      flow: { client: "Customer", core: "NEXUS", outputs: ["Bookings", "Payments", "Notices"] },
      panel: {
        title: "Dashboard",
        today: "Today",
        members: "Active members",
        upToDate: "Up to date",
        due: "Upcoming due dates",
        dueIn: (days) => `due in ${days} days`,
        notify: "Notify",
        sent: "Sent",
      },
      ai: {
        message: "Do you have a slot tomorrow afternoon?",
        tags: [
          ["Intent", "Book a slot"],
          ["Date", "Tomorrow"],
          ["Time", "Afternoon"],
        ],
        ready: "Reply ready",
      },
      chart: { tabs: ["Revenue", "Attendance", "Stock"], days: ["M", "T", "W", "T", "F", "S", "S"] },
      app: { toast: "Payment received", detail: "Membership renewed" },
    },
  },
  projects: {
    tag: "Projects",
    heading: "Real work, *running today*",
    subtitle: "Sites and systems already in use, plus the ones we're building. Open any of them to see how it was made.",
    moreTitle: "More in-house systems",
    viewCase: "See how it was built",
    viewLive: "View live site",
    viewDetail: "View details",
  },
  products: {
    badge: "In-house product",
    items: [
      {
        name: "Nexus Gym",
        category: "Gym management",
        status: "Completed",
        description:
          "A system for gyms: members, memberships, daily cash register and due dates with automatic WhatsApp reminders. It serves several gyms at once, with roles for owner and staff.",
        longDescription:
          "Born from a real system already in use at a gym, evolved into a multi-tenant architecture so it can be offered as a single system serving multiple gyms at once, each with its own data, members and staff.",
        highlights: ["Roles: super admin, owner and staff", "Check-in and daily cash register", "Automatic due-date tracking", "WhatsApp reminders"],
        process: [
          "We mapped the gym's real workflow: check-in, cash register, due dates and manual WhatsApp reminders.",
          "We designed a multi-tenant database that separates each gym's data while keeping a single system.",
          "We built lightweight dashboards, mobile-first, since the owner checks it from their phone.",
          "We automated due dates and real-time payment requests via n8n + WhatsApp.",
        ],
        whatsappDemo: [
          { from: "client", text: "Hi! When's my membership due?" },
          { from: "bot", text: "Your payment is due on 08/28. Want the payment link now?" },
          { from: "client", text: "Yes, send it over" },
          { from: "bot", text: "Here you go 👉 Payment received = access renewed instantly ✅" },
        ],
      },
      {
        name: "Nexus Kine",
        category: "Clinical management · Physical therapy",
        status: "In development",
        description:
          "Management software for physical therapists and rehab centers: professional scheduling, digital clinical records, patient progress and payments, all in one place.",
        longDescription:
          "Centralizes the clinical, administrative and operational management of a physical therapy practice: from booking to billing, through the patient's file and treatment tracking.",
        highlights: ["Scheduling with appointment series", "Digital clinical records & progress notes", "Payments and account status", "Automatic WhatsApp reminders"],
        process: [
          "We mapped a practice's real workflow: appointments, patient file, sessions and billing.",
          "We designed the digital clinical record: history, therapeutic goals and treatment plan.",
          "We built the scheduler with appointment series, rescheduling and conflict checks.",
          "We automated appointment reminders and payment follow-up via WhatsApp.",
        ],
        whatsappDemo: [
          { from: "client", text: "I need to reschedule Thursday's session" },
          { from: "bot", text: "Sure, these slots are open: Tue 4 PM or Fri 10 AM" },
          { from: "client", text: "Friday 10 works" },
          { from: "bot", text: "Session rescheduled ✅ I'll remind you a day before, right here." },
        ],
      },
      {
        name: "Nexus Repair",
        category: "Phone repair",
        status: "Personal use",
        badge: "Personal service",
        description:
          "The system I use myself for my own phone repair service: from intake to delivery, with quotes and tracking at every step.",
        longDescription:
          "Born out of my own phone repair work: instead of writing everything down by hand, I built a system to organize each repair from intake to delivery, with full traceability per work order. It's not software I sell to other repair shops — it's the tool I use for my own service.",
        highlights: ["Work orders and diagnostics", "Quotes and customer approval", "Parts and inventory control", "Status notifications to the customer"],
        process: [
          "I mapped my own workflow: intake, diagnostics, quote and repair.",
          "I designed the digital work order with clear statuses at each stage.",
          "I added parts and inventory control tied to each repair.",
          "I automated customer notifications whenever their device's status changes.",
        ],
        whatsappDemo: [
          { from: "client", text: "Any update on my phone repair?" },
          { from: "bot", text: "Diagnosis is in: screen replacement, $45,000" },
          { from: "client", text: "Go ahead" },
          { from: "bot", text: "Quote approved ✅ I'll message you the moment it's ready." },
        ],
      },
      {
        name: "Nexus Finance",
        category: "Financial management · SMBs",
        status: "Coming soon",
        description:
          "Financial administration for small and medium businesses: income, expenses, cash flow and indicators to decide with real data, not guesswork.",
        longDescription:
          "Centralizes the business's financial control: accounts receivable and payable, cash reconciliation and projections, with an executive dashboard built for fast decisions.",
        highlights: ["Cash flow and indicators", "Accounts receivable and payable", "Cash count and reconciliation", "Executive dashboard with projections"],
        process: [
          "We mapped how the business currently tracks income, expenses and cash.",
          "We designed the accounts receivable/payable flow with clear statuses.",
          "We built the executive dashboard with indicators and monthly comparisons.",
          "We added projections to anticipate cash flow for upcoming months.",
        ],
        whatsappDemo: [
          { from: "bot", text: "📊 Monthly summary: income $1,240,000 · expenses $890,000" },
          { from: "bot", text: "3 supplier payments due this week" },
          { from: "client", text: "Which ones are most urgent?" },
          { from: "bot", text: "Sending the full breakdown with dates and amounts now." },
        ],
      },
    ],
  },
  nexusWebs: {
    badge: "Client project",
    items: [
      {
        name: "Yasí Travel",
        category: "Car service · Triple Frontier",
        status: "Completed",
        description:
          "A trilingual site for a car service in Puerto Iguazú: services, excursions and a package builder, with every order going straight to WhatsApp with the message already written.",
        longDescription:
          "A full redesign of the site for a car service in Puerto Iguazú, where passengers from Argentina, Brazil and Paraguay travel every day. We rebuilt it in Next.js with one URL per language so Google can find all three versions, and every service, excursion or package ends in WhatsApp with the order ready to send.",
        highlights: ["WhatsApp orders with the message pre-written", "Excursion package builder", "One URL per language: ES / PT / EN", "100% mobile-optimized"],
        process: [
          "We audited the previous site and cut everything that didn't help people book.",
          "We rebuilt it in Next.js with one URL per language (/, /pt and /en) so Google indexes all three versions.",
          "Every service and excursion opens WhatsApp with the order already written, and we added a package builder.",
          "We optimized the images from 15 MB down to 3.3 MB so it loads fast on phones.",
        ],
      },
    ],
  },
  webDemos: {
    badge: "Demo",
    items: [
      {
        name: "CabañasWeb",
        category: "Lodging · Cabins",
        status: "Live demo",
        description:
          "Sample site for cabin rentals: booking calendar, deposit via Mercado Pago or bank transfer, WhatsApp button, and built to show up on Google.",
        longDescription:
          "Demo of a website for cabins and lodgings in the area. It brings together what helps sell the most: a calendar, bookings, deposit payments and direct WhatsApp contact. If you're interested, we build a custom one with your photos, your logo and the features you choose.",
        highlights: ["Calendar and online booking", "Deposit via Mercado Pago or transfer", "WhatsApp button", "Built to show up on Google"],
        process: [
          "We looked at what a cabin needs to get more bookings.",
          "We picked the most useful booking and payment features, without complications.",
          "We designed the page using the colors of the brand's logo.",
          "We left the demo online so it can be adapted to each cabin with its photos and details.",
        ],
      },
    ],
  },
  projectModal: {
    includes: "What's included",
    howWeBuilt: "How we built it",
    viewLive: "View live site",
    wantOne: "I want one like this",
    whatsappMessage: (name) => `Hi! I saw the "${name}" project on the NEXUS Dev site and I'd like something similar for my business.`,
    whatsappDemoLabel: "What your customer sees",
    whatsappDemoOnline: "online",
    close: "Close",
    prev: "Previous image",
    next: "Next image",
    screenshot: (name, n) => `${name} — screenshot ${n}`,
  },
  process: {
    tag: "How we work",
    heading: "From idea to system, *in days*, not months",
    subtitle: "A clear process, no surprises. You know what's being done, when, and at what cost from the first message.",
    steps: [
      { title: "Digital diagnosis", text: "We analyze your business together and define what to digitize or automate first for the biggest impact." },
      { title: "Concrete proposal", text: "We send you a detailed quote: what's included, how long it takes and how much it costs. Fixed price, no surprises." },
      { title: "Build & automate", text: "We develop the system and set up the automations. You see real-time progress and can request changes." },
      { title: "Delivery & support", text: "We launch the system, train you to use it, and stay available for adjustments. Your business runs on its own." },
    ],
  },
  techstack: {
    tag: "Tech stack",
    heading: "Tools chosen for reliability, not trends",
  },
  about: {
    tag: "Who's behind it",
    heading: "One person, *a direct commitment* to every project",
    role: "Founder & full stack developer",
    bio1:
      "I live in Wanda, Misiones, right at the Triple Frontier, and specialize in building real digital solutions for local and regional businesses: websites, management systems, mobile apps and AI automations.",
    bio2:
      "What sets NEXUS Dev apart is that I don't just deliver a system: I automate the client's processes with WhatsApp bots, n8n flows and reminders that run on their own, 24 hours a day. Your business doesn't stop, even when you do.",
    pillars: [
      { title: "Tailored, not generic", text: "Every system is built around how your business actually works, not the other way around." },
      { title: "Real automation", text: "WhatsApp and AI connected to your daily operation: bookings, payments, reminders and reports, no manual work." },
      { title: "Close support", text: "Direct contact with the person who builds the system. No lost tickets, no middlemen." },
    ],
  },
  faq: {
    tag: "Frequently asked questions",
    heading: "Before you *ask*",
    subtitle: "What almost everyone wants to know before getting started.",
    cta: "Another question? Message us",
    items: [
      { q: "How long does a custom system take?", a: "It depends on the scope, but most small to medium projects (single-business management, WhatsApp automation) are ready in 1 to 3 weeks. You get a concrete timeline in the proposal, before we start." },
      { q: "Do I need tech knowledge to use it?", a: "No. Everything is designed for the business owner, not a technician. We also train you when we deliver it and stay available for questions." },
      { q: "What if I need a change after delivery?", a: "That's normal, no business stays the same. We stay available for adjustments and new features: each change is quoted separately, no fine print." },
      { q: "How does payment work?", a: "We work with an upfront deposit to start and the rest on delivery. For larger systems, we split it into stages." },
      { q: "Do you only work with businesses in Misiones?", a: "No, we work remotely across Argentina, Brazil and Paraguay. The Triple Frontier is our base, but the development works for any business in the country." },
    ],
  },
  contact: {
    tag: "Let's talk about your business",
    headingPrefix: "Tell us what your",
    headingSuffix: "needs",
    businessWords: ["gym", "car service", "kiosk", "car wash", "business"],
    subtitle: "We reply on WhatsApp the same day. No commitment, no fine print.",
    whatsappLabel: "Direct WhatsApp",
    whatsappHint: "The fastest way",
    emailLabel: "Email",
    stepsTitle: "What happens next",
    steps: ["You tell us what you need", "We reply the same day", "You get a fixed-price proposal"],
    formTitle: "Or leave us a message",
    formName: "Name",
    formNamePlaceholder: "Your name",
    formBusiness: "Business",
    formBusinessPlaceholder: "Your business name",
    formContact: "Email or WhatsApp",
    formContactPlaceholder: "Where we can reach you",
    formMessage: "Tell us about your business",
    formMessagePlaceholder: "What kind of business you have and what you'd like to automate",
    formSubmit: "Send message",
    formSending: "Sending…",
    formWhatsapp: "Send it via WhatsApp",
    successTitle: "Message sent",
    successText: "Thanks for reaching out. We'll get back to you shortly.",
    errorText: "We couldn't send the message. Try again or send it via WhatsApp.",
    whatsappFormMessage: ({ name, business, message }) =>
      `Hi NEXUS Dev!${name ? ` I'm ${name}${business ? ` (${business})` : ""}.` : ""} ${message}`,
  },
  footer: {
    tagline: "Smart systems for growing businesses.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    rights: "All rights reserved.",
    madeBy: "Designed and developed by Tobias Britez",
    backToTop: "Back to top",
  },
};
