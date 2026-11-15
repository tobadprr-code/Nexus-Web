export type Lang = "es" | "en" | "pt";

export type ChatLine = { from: "client" | "bot"; text: string };

/** Texto de un proyecto (producto propio, web de cliente o demo). */
export type ProjectCopy = {
  name: string;
  category: string;
  status: string;
  /** Si se define, reemplaza el badge genérico de su grupo. */
  badge?: string;
  description: string;
  longDescription: string;
  highlights: string[];
  process: string[];
  whatsappDemo?: ChatLine[];
};

export type Translations = {
  nav: {
    services: string;
    projects: string;
    process: string;
    about: string;
    faq: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    skip: string;
    language: string;
  };
  whatsapp: {
    defaultMessage: string;
    floatLabel: string;
  };
  hero: {
    badge: string;
    titlePre: string;
    titleHighlight: string;
    titlePost: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trust: string[];
  };
  demo: {
    business: string;
    online: string;
    botLabel: string;
    script: ChatLine[];
    systemNote: string;
    events: { title: string; detail: string }[];
    intro: string;
    placeholder: string;
    hint: string;
    suggestions: string[];
    send: string;
    chatDefault: string;
    chatReplies: { match: RegExp; reply: string }[];
    cta: string;
  };
  industries: string[];
  compare: {
    tag: string;
    heading: string;
    subtitle: string;
    beforeTitle: string;
    beforeItems: string[];
    afterTitle: string;
    afterItems: string[];
    mission: string;
  };
  services: {
    tag: string;
    heading: string;
    subtitle: string;
    items: { title: string; text: string }[];
    visuals: {
      flow: { client: string; core: string; outputs: string[] };
      panel: {
        title: string;
        today: string;
        members: string;
        upToDate: string;
        due: string;
        dueIn: (days: number) => string;
        notify: string;
        sent: string;
      };
      ai: { message: string; tags: [string, string][]; ready: string };
      chart: { tabs: string[]; days: string[] };
      app: { toast: string; detail: string };
    };
  };
  projects: {
    tag: string;
    heading: string;
    subtitle: string;
    moreTitle: string;
    viewCase: string;
    viewLive: string;
    viewDetail: string;
  };
  products: { badge: string; items: ProjectCopy[] };
  nexusWebs: { badge: string; items: ProjectCopy[] };
  webDemos: { badge: string; items: ProjectCopy[] };
  projectModal: {
    includes: string;
    howWeBuilt: string;
    viewLive: string;
    wantOne: string;
    whatsappMessage: (name: string) => string;
    whatsappDemoLabel: string;
    whatsappDemoOnline: string;
    close: string;
    prev: string;
    next: string;
    screenshot: (name: string, n: number) => string;
  };
  process: {
    tag: string;
    heading: string;
    subtitle: string;
    steps: { title: string; text: string }[];
  };
  techstack: {
    tag: string;
    heading: string;
  };
  about: {
    tag: string;
    heading: string;
    role: string;
    bio1: string;
    bio2: string;
    pillars: { title: string; text: string }[];
  };
  faq: {
    tag: string;
    heading: string;
    subtitle: string;
    cta: string;
    items: { q: string; a: string }[];
  };
  contact: {
    tag: string;
    headingPrefix: string;
    headingSuffix: string;
    businessWords: string[];
    subtitle: string;
    whatsappLabel: string;
    whatsappHint: string;
    emailLabel: string;
    stepsTitle: string;
    steps: string[];
    formTitle: string;
    formName: string;
    formNamePlaceholder: string;
    formBusiness: string;
    formBusinessPlaceholder: string;
    formContact: string;
    formContactPlaceholder: string;
    formMessage: string;
    formMessagePlaceholder: string;
    formSubmit: string;
    formSending: string;
    formWhatsapp: string;
    successTitle: string;
    successText: string;
    errorText: string;
    whatsappFormMessage: (d: { name: string; business: string; message: string }) => string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    rights: string;
    madeBy: string;
    backToTop: string;
  };
};
