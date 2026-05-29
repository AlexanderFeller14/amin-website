// Shape of a full translation dictionary. Every locale file must satisfy this.
// Numbers (CHF values), proper names, addresses, phone and email are kept out of
// the dictionary where they are language-independent.

export type RichHead = {
  pre: string;
  em: string;
  post?: string;
};

export type Dictionary = {
  meta: {
    home: { title: string; description: string };
    impressum: { title: string; description: string };
    datenschutz: { title: string; description: string };
  };

  nav: {
    items: { href: string; label: string }[];
    appointment: string;
    backToTop: string;
    language: string;
  };

  hero: {
    badge: string[];
    metaStrong: string;
    metaItems: string[];
    stamp: [string, string];
    titleLine1: string;
    titleLine2Pre: string;
    titleLine2Mark: string;
    lead: string;
    ctaServices: string;
    ctaBook: string;
    noteLine1: string;
    noteLine2: string;
    advisorLabel: string;
    advisorPlace: string;
    yourAdvisor: string;
    signatureNote: string;
  };

  ticker: string[];

  problem: {
    kicker: string;
    head: { line1: string; line2: string; line3: string };
    lead: { pre: string; em: string };
    quote: string;
    items: { title: string; body: string; unit: string | null }[];
  };

  services: {
    kicker: string;
    head: RichHead;
    items: { tag: string; titleStart: string; titleEm: string; body: string }[];
    cta: string;
  };

  process: {
    kicker: string;
    head: RichHead;
    steps: { title: string; body: string; dur: string }[];
  };

  benefits: {
    kicker: string;
    head: RichHead;
    leadLine1: string;
    leadLine2: string;
    note: string;
    items: { title: string; body: string }[];
  };

  testimonials: {
    kicker: string;
    head: RichHead;
    items: { quote: string; name: string; meta: string[]; saved: string; savedLbl: string }[];
  };

  faq: {
    kicker: string;
    head: RichHead;
    qLabel: string;
    sidebar: RichHead;
    emailLabel: string;
    items: { q: string; a: string }[];
  };

  contact: {
    kicker: string;
    head: RichHead;
    lead: string;
    signatureRole: string;
    meta: {
      locationLabel: string;
      locationExtra: string;
      phoneLabel: string;
      emailLabel: string;
      hoursLabel: string;
      hoursLine1: string;
      hoursLine2: string;
    };
    form: {
      title: string;
      ref: string;
      nameLabel: string;
      namePlaceholder: string;
      yearLabel: string;
      yearPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      topicLabel: string;
      topicOptions: { value: string; label: string }[];
      whenLabel: string;
      whenOptions: { value: string; label: string }[];
      msgLabel: string;
      msgPlaceholder: string;
      privacy: string;
      submit: string;
      sent: string;
    };
  };

  booking: {
    cardTitle: string;
    cardRef: string;
    formatStep: {
      title: string;
      options: { value: "online" | "phone" | "office"; label: string; hint: string }[];
    };
    dateStep: {
      title: string;
      prev: string;
      next: string;
      loading: string;
      noSlots: string;
      timezoneNote: string;
    };
    timeStep: {
      title: string;
      none: string;
      durationNote: string; // contains {min}
    };
    detailsStep: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      phoneRequiredNote: string;
      yearLabel: string;
      yearPlaceholder: string;
      topicLabel: string;
      topicOptions: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      consentPre: string;
      consentLink: string;
      consentPost: string;
      privacy: string;
    };
    summary: {
      formatLabel: string;
      dateLabel: string;
      timeLabel: string;
      change: string;
    };
    buttons: {
      back: string;
      next: string;
      submit: string;
      submitting: string;
    };
    confirmation: {
      title: string;
      body: string; // contains {email}
      referenceLabel: string;
      onlineLine: string;
      phoneLine: string;
      officeLine: string;
      addAnother: string;
      manageNote: string;
    };
    errors: {
      slotTaken: string;
      generic: string;
      loadFailed: string;
    };
    formatLabels: { online: string; phone: string; office: string };
  };

  footer: {
    tagline: string;
    sublineItems: string[];
    orientationLabel: string;
    contactLabel: string;
    phoneLabel: string;
    mailLabel: string;
    hoursLine1: string;
    hoursLine2: string;
    bookAppointment: string;
    impressum: string;
    datenschutz: string;
  };

  impressum: {
    kicker: string;
    titlePre: string;
    titleEm: string;
    updated: string;
    provider: {
      title: string;
      lines: string[];
      phoneLabel: string;
      emailLabel: string;
    };
    activity: { title: string; body: string };
    supervision: { title: string; body: string[] };
    responsibility: { title: string; body: string };
    liabilityContent: { title: string; body: string };
    liabilityLinks: { title: string; body: string };
    copyright: { title: string; body: string };
    law: { title: string; body: string };
  };

  datenschutz: {
    kicker: string;
    titlePre: string;
    titleEm: string;
    updated: string;
    summary: { title: string; body: string };
    controller: { title: string; address: string; emailLabel: string; body2: string };
    legalBasis: { title: string; body: string };
    dataTypes: { title: string; intro: string; items: { strong: string; rest: string }[] };
    purposes: { title: string; body: string };
    sharing: { title: string; body: string[] };
    hosting: { title: string; body: string };
    cookies: { title: string; body: string };
    retention: { title: string; body: string };
    rights: { title: string; intro: string; items: string[]; outro: string };
    security: { title: string; body: string };
    changes: { title: string; body: string };
  };
};
