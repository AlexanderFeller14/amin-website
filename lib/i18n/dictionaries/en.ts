import type { Dictionary } from "../types";

export const en: Dictionary = {
  booking: {
    cardTitle: "Book an appointment",
    cardRef: "ONLINE CALENDAR",
    formatStep: {
      title: "How would you like to meet?",
      options: [
        { value: "online", label: "Online", hint: "Video call, link follows by email" },
        { value: "phone", label: "Phone", hint: "Amin will call you at the agreed time" },
        { value: "office", label: "In person", hint: "At the office in Zollikofen" },
      ],
    },
    dateStep: {
      title: "Choose a date",
      prev: "Previous month",
      next: "Next month",
      loading: "Loading availability",
      noSlots: "There are no appointments available this month. Please choose another month.",
      timezoneNote: "All times in Swiss time (Europe/Zurich).",
    },
    timeStep: {
      title: "Available times",
      none: "There are no times available on this day.",
      durationNote: "Duration: {min} minutes",
    },
    detailsStep: {
      title: "Your details",
      nameLabel: "First and last name",
      namePlaceholder: "First and last name",
      emailLabel: "Email",
      emailPlaceholder: "name@example.com",
      phoneLabel: "Phone",
      phonePlaceholder: "+41 79 000 00 00",
      phoneRequiredNote: "For a phone call we need your number.",
      yearLabel: "Year of birth (opt.)",
      yearPlaceholder: "YYYY",
      topicLabel: "What is it about?",
      topicOptions: [
        { value: "vers", label: "Insurance check" },
        { value: "vorsorge", label: "Pillar 3a and pension provision" },
        { value: "sparen", label: "Saving and budgeting" },
        { value: "etf", label: "Wealth building / ETF" },
        { value: "analyse", label: "Complete financial analysis" },
        { value: "anderes", label: "Something else" },
      ],
      messageLabel: "Message (opt.)",
      messagePlaceholder: "A short description of your situation, if you like.",
      consentPre: "I accept the ",
      consentLink: "privacy policy",
      consentPost: ".",
      privacy: "Data stored in the EU, not shared with third parties.",
    },
    summary: {
      formatLabel: "Format",
      dateLabel: "Date",
      timeLabel: "Time",
      change: "Change",
    },
    buttons: {
      back: "Back",
      next: "Next",
      submit: "Book appointment",
      submitting: "Booking",
    },
    confirmation: {
      title: "Request sent",
      body: "We have received your request and sent an acknowledgement to {email}. As soon as Amin confirms the appointment, you will receive the definitive confirmation by email.",
      referenceLabel: "Reference",
      onlineLine: "For an online appointment, you will receive the video link with the confirmation.",
      phoneLine: "For the phone call, Amin will get in touch after the confirmation.",
      officeLine: "In person: Bernstrasse 162, 3052 Zollikofen.",
      addAnother: "Request another appointment",
      manageNote: "You can withdraw your request via the link in the email.",
    },
    errors: {
      slotTaken: "This slot has just been taken. Please choose another time.",
      generic: "Something went wrong. Please try again.",
      loadFailed: "Availability could not be loaded.",
    },
    formatLabels: {
      online: "Online video call",
      phone: "Phone",
      office: "In person in Zollikofen",
    },
  },
  meta: {
    home: {
      title:
        "Amin Financial Advice. Pensions, insurance and wealth from Zollikofen",
      description:
        "Personal financial advice in Zollikofen. Pensions, insurance and wealth building, from your first savings plan to retirement. First consultation free of charge.",
    },
    impressum: {
      title: "Legal Notice · Amin Financial Advice",
      description:
        "Legal notice and provider identification of the personal financial advisory practice of Amin Barraza in Zollikofen.",
    },
    datenschutz: {
      title: "Privacy Policy · Amin Financial Advice",
      description:
        "Privacy policy of the personal financial advisory practice of Amin Barraza. Handling of personal data under the Swiss DPA and GDPR.",
    },
  },

  nav: {
    items: [
      { href: "#problem", label: "Diagnosis" },
      { href: "#leistungen", label: "Services" },
      { href: "#prozess", label: "Process" },
      { href: "#vorteile", label: "Benefits" },
      { href: "#stimmen", label: "Voices" },
      { href: "#faq", label: "FAQ" },
    ],
    appointment: "Appointment",
    backToTop: "Back to top",
    language: "Language",
  },

  hero: {
    badge: ["Pensions", "Insurance", "Wealth"],
    metaStrong: "Personal financial advice",
    metaItems: ["Zollikofen office", "On-site appointments available"],
    stamp: ["First consultation", "free of charge"],
    titleLine1: "Clarity about",
    titleLine2Pre: "your ",
    titleLine2Mark: "finances.",
    lead: "Personal advice on pensions, insurance and wealth, from your first savings plan to retirement. I bring order to what is already in place, close the gaps, and you keep the overview.",
    ctaServices: "View services",
    ctaBook: "Book a first consultation",
    noteLine1: "45 min,",
    noteLine2: "free and without obligation.",
    advisorLabel: "Advisor",
    advisorPlace: "Advice in Zollikofen or on-site",
    yourAdvisor: "Your advisor",
    signatureNote: "Signature · Placeholder",
  },

  ticker: [
    "Appointment at the office or on-site",
    "Pensions with Swiss tradition",
    "First consultation free of charge",
    "Optimise pillar 3a",
    "Compare pension funds",
    "Insurance check",
    "Wealth building",
    "Plan taxes",
  ],

  problem: {
    kicker: "Where money is lost",
    head: {
      line1: "Insured twice.",
      line2: "Wrongly invested.",
      line3: "Over-protected at too high a cost.",
    },
    lead: {
      pre: "On average, Swiss families pay for insurance they hold twice over, and save in pillar 3a on accounts that have for years been ",
      em: "losing real value.",
    },
    quote: "I make visible what was invisible until now.",
    items: [
      {
        title: "Duplicate insurance cover.",
        body: "Household, liability and supplementary insurance overlap in 6 out of 10 mandates.",
        unit: "/year",
      },
      {
        title: "Pillar 3a sitting in a savings account.",
        body: "After 30 years, a six-figure difference compared with a 3a securities account.",
        unit: null,
      },
      {
        title: "Health insurance left unchecked.",
        body: "Only 18 % compare annually. For the same cover, optimisation saves:",
        unit: "/year",
      },
    ],
  },

  services: {
    kicker: "Services",
    head: {
      pre: "Four areas, one purpose:",
      em: "clarity",
      post: " about your finances.",
    },
    items: [
      {
        tag: "Saving",
        titleStart: "Budget & ",
        titleEm: "savings plan",
        body: "Fixed costs analysed, hidden subscriptions revealed, a plan that fits your life.",
      },
      {
        tag: "Insurance",
        titleStart: "Insurance ",
        titleEm: "check",
        body: "Every policy reviewed, duplicate cover removed, comparison quotes obtained.",
      },
      {
        tag: "Pensions",
        titleStart: "Pillar 3a & ",
        titleEm: "pension fund",
        body: "3a providers compared, BVG statement reviewed, tax effect simulated.",
      },
      {
        tag: "Building",
        titleStart: "Wealth ",
        titleEm: "building",
        body: "From your first ETF savings plan to a diversified allocation. No commission.",
      },
    ],
    cta: "Arrange an appointment",
  },

  process: {
    kicker: "Approach",
    head: {
      pre: "Four steps, from the first conversation to a ",
      em: "measurable result.",
    },
    steps: [
      {
        title: "First consultation",
        body: "I listen. Goals, concerns, situation. No selling, no documents needed.",
        dur: "45 min · free of charge · on-site or online",
      },
      {
        title: "Analysis",
        body: "You upload your documents securely. I review every policy, every contract, every pension statement.",
        dur: "10–14 days · data held in Switzerland",
      },
      {
        title: "Recommendation",
        body: "A clear report. What stays, what goes, what can be improved. Figures instead of gut feeling.",
        dur: "90-min appointment · written plan",
      },
      {
        title: "Implementation",
        body: "You decide, I support you. Cancellations, applications, provider switches: all taken care of. Annual review included.",
        dur: "12 months of support",
      },
    ],
  },

  benefits: {
    kicker: "Benefits",
    head: {
      pre: "Why clients entrust me with their ",
      em: "finances",
      post: ".",
    },
    leadLine1: "One point of contact.",
    leadLine2: "One file.",
    note: "over decades.",
    items: [
      {
        title: "Personal, not delegated.",
        body: "You speak with the advisor who knows your file. A reply within 24h.",
      },
      {
        title: "First consultation free of charge.",
        body: "45 minutes, at your place, at the office or online. Without obligation.",
      },
      {
        title: "A broad product network.",
        body: "Access to a broad network of Swiss insurers, banks and pension providers. The solution fits your situation, not the provider.",
      },
    ],
  },

  testimonials: {
    kicker: "Client voices",
    head: {
      pre: "What clients report after ",
      em: "one year",
      post: ".",
    },
    items: [
      {
        quote:
          "We thought we had everything under control. The check revealed three policies with almost identical cover. Calmly explained what stays and what goes.",
        name: "Andrea Keller & Familie",
        meta: ["Teacher, 42 · Winterthur", "Client since 2023"],
        saved: "CHF 3’180",
        savedLbl: "saved per year",
      },
      {
        quote:
          "Starting my first full-time job: no idea about 3a or ETFs. Everything explained in 90 minutes. Today I save in a structured way. And I understand why.",
        name: "Tobias Schmid",
        meta: ["UX Engineer, 29 · Zürich", "Client since 2024"],
        saved: "+CHF 9’600",
        savedLbl: "wealth p.a.",
      },
      {
        quote:
          "Before retirement, the fear of overlooking something. The report was honest, including where we are well positioned. That builds the trust we had been missing at the bank.",
        name: "Heinz & Mira Hofmann",
        meta: ["Architect & nurse, 58/56 · Bern", "Client since 2022"],
        saved: "CHF 41’200",
        savedLbl: "taxes saved (pension fund buy-in)",
      },
    ],
  },

  faq: {
    kicker: "Frequently asked questions",
    head: {
      pre: "What you should ",
      em: "still know",
      post: " before the first consultation.",
    },
    qLabel: "Q",
    sidebar: {
      pre: "If your question is not covered, write to me. ",
      em: "I reply personally,",
      post: " usually the same day.",
    },
    emailLabel: "Direct line by email",
    items: [
      {
        q: "What does the advice cost?",
        a: "The first consultation is free of charge. Solutions are financed through the providers, as a rule without direct fees. Separately commissioned analyses are agreed in writing in advance.",
      },
      {
        q: "Where does the advice take place?",
        a: "At the office at Bernstrasse 162 in Zollikofen, at your location, or by video call. You choose what suits you best.",
      },
      {
        q: "Which insurance policies do I review?",
        a: "Health insurance, liability, household, life and term life, loss of earnings and disability, motor vehicle, legal protection, pension fund. For the self-employed, additionally BVG, UVG and daily sickness benefits.",
      },
      {
        q: "How long does advice take?",
        a: "From first consultation to recommendation: 4–6 weeks. Implementation a further 4–12 weeks, depending on the contract. A status report at any time.",
      },
      {
        q: "Who sees my data?",
        a: "Confidential, used only for the advice. Processing in accordance with the Swiss Data Protection Act. On request, deletion after the end of the mandate, confirmed in writing.",
      },
    ],
  },

  contact: {
    kicker: "Contact",
    head: {
      pre: "Let's talk. ",
      em: "45 minutes,",
      post: " no obligation.",
    },
    lead: "Each year I take on only a limited number of new mandates, so that every advisory relationship gets the depth it deserves.",
    signatureRole: "Personal financial advisor",
    meta: {
      locationLabel: "Location",
      locationExtra: "or at your location",
      phoneLabel: "Phone",
      emailLabel: "Email",
      hoursLabel: "Office hours",
      hoursLine1: "Mon–Fri · 09:00–18:00",
      hoursLine2: "Sat by appointment",
    },
    form: {
      title: "Request a first consultation",
      ref: "F · 2026-04",
      nameLabel: "First and last name",
      namePlaceholder: "First and last name",
      yearLabel: "Year of birth (opt.)",
      yearPlaceholder: "YYYY",
      emailLabel: "Email",
      emailPlaceholder: "name@example.com",
      phoneLabel: "Phone (opt.)",
      topicLabel: "What is it about?",
      topicOptions: [
        { value: "vers", label: "Insurance check" },
        { value: "vorsorge", label: "Pillar 3a & pensions" },
        { value: "sparen", label: "Saving & budget" },
        { value: "etf", label: "Wealth building / ETF" },
        { value: "komplett", label: "Complete financial analysis" },
        { value: "other", label: "Something else" },
      ],
      whenLabel: "Preferred date",
      whenOptions: [
        { value: "diese", label: "This week" },
        { value: "naechste", label: "Next week" },
        { value: "24w", label: "In the next 2–4 weeks" },
        { value: "flex", label: "Flexible" },
      ],
      msgLabel: "Message (opt.)",
      msgPlaceholder: "A short description of your situation, if you like.",
      privacy: "Data held in Switzerland · no disclosure to third parties",
      submit: "Send request",
      sent: "Thank you, I will be in touch.",
    },
  },

  footer: {
    tagline:
      "Personal financial advice in Zollikofen. Appointments at the office or at your location.",
    sublineItems: ["Personal advice", "Zollikofen"],
    orientationLabel: "Orientation",
    contactLabel: "Contact",
    phoneLabel: "Phone",
    mailLabel: "Mail",
    hoursLine1: "Mon–Fri · 09:00–18:00",
    hoursLine2: "Sat by appointment",
    bookAppointment: "Book an appointment",
    impressum: "Legal Notice",
    datenschutz: "Privacy Policy",
  },

  impressum: {
    kicker: "Legal Notice",
    titlePre: "Who stands behind ",
    titleEm: "this site.",
    updated: "As of May 2026",
    provider: {
      title: "Provider",
      lines: [
        "Amin Barraza, personal financial advisor",
        "Bernstrasse 162",
        "3052 Zollikofen",
        "Switzerland",
      ],
      phoneLabel: "Phone:",
      emailLabel: "Email:",
    },
    activity: {
      title: "Professional activity",
      body: "The financial advice described on this website is provided in the context of an activity as an affiliated advisor of Swiss Life Select Schweiz AG, General Agency Zollikofen. The brokerage of insurance and pension products is handled through Swiss Life Select Schweiz AG, which is registered as an untied insurance intermediary in the register of the Swiss Financial Market Supervisory Authority FINMA.",
    },
    supervision: {
      title: "Supervision and register",
      body: [
        "Insurance brokerage: Eidgenössische Finanzmarktaufsicht FINMA, Laupenstrasse 27, 3003 Bern.",
        "Professional liability: existing cover through Swiss Life Select Schweiz AG.",
      ],
    },
    responsibility: {
      title: "Responsibility for content",
      body: "Responsible for the content within the meaning of the Swiss provider identification rules and the relevant provisions of the Swiss Federal Act against Unfair Competition (UWG) is Amin Barraza, address as above.",
    },
    liabilityContent: {
      title: "Liability for content",
      body: "The content of this website is created with the utmost care and reviewed on an ongoing basis. However, no guarantee can be given for the accuracy, completeness and timeliness of all content. All information serves general orientation and does not replace individual advice. Binding statements only arise from a personal conversation and the written documents.",
    },
    liabilityLinks: {
      title: "Liability for links",
      body: "This website may contain references to third-party websites. Such linked sites lie outside the provider's sphere of influence. The respective provider is solely responsible for the content, availability and data protection of these third-party sites.",
    },
    copyright: {
      title: "Copyright",
      body: "The texts, images, graphics and design appearance of this website are protected by copyright. Reproduction, modification, distribution or any form of exploitation beyond the limits of copyright requires the written consent of the provider.",
    },
    law: {
      title: "Applicable law",
      body: "The relationship between the provider and users of this website is governed, to the extent permissible, exclusively by Swiss law. The place of jurisdiction is, to the extent permissible, Bern.",
    },
  },

  datenschutz: {
    kicker: "Privacy",
    titlePre: "How I handle your ",
    titleEm: "data.",
    updated: "As of May 2026",
    summary: {
      title: "In brief",
      body: "Your data belongs to you. I collect only what is necessary for sound advice, store it in Switzerland, disclose nothing to third parties, and delete it as soon as statutory retention periods allow.",
    },
    controller: {
      title: "Data controller",
      address: "Amin Barraza, Bernstrasse 162, 3052 Zollikofen, Switzerland.",
      emailLabel: "Email:",
      body2:
        "For processing carried out within the brokerage activity through Swiss Life Select Schweiz AG, the privacy policy of Swiss Life Select Schweiz AG additionally applies.",
    },
    legalBasis: {
      title: "Applicable legal bases",
      body: "The processing of your personal data is governed by the revised Swiss Data Protection Act (revDSG). For persons resident in the European Economic Area, the General Data Protection Regulation (GDPR) additionally applies, insofar as its material scope is engaged.",
    },
    dataTypes: {
      title: "Which data I process",
      intro: "I process exclusively the following types of data:",
      items: [
        {
          strong: "Contact details",
          rest: " that you provide in the form or by email: name, email, and optionally phone and year of birth.",
        },
        {
          strong: "Your request",
          rest: ", that is, your selection in the form as well as any free-text details about your situation.",
        },
        {
          strong: "Advisory data",
          rest: " that arises over the course of the mandate: income, pension, insurance and wealth details. I only record these when you actively provide them.",
        },
        {
          strong: "Technical data",
          rest: " that the hosting provider processes automatically when the site is accessed: IP address, browser type, time of access, resource requested.",
        },
      ],
    },
    purposes: {
      title: "Purposes of processing",
      body: "Your data is used exclusively to answer your enquiry, to arrange a first consultation, to carry out any advisory mandate that may arise, and to fulfil statutory retention and documentation obligations.",
    },
    sharing: {
      title: "Disclosure to third parties",
      body: [
        "Disclosure to third parties takes place only if you have consented, if it is necessary to perform the contract, for instance to obtain a quote from an insurance or pension institution, or if there is a legal obligation.",
        "External processors (for example hosting, email) are contractually bound to comply with data protection and process data exclusively on instruction.",
      ],
    },
    hosting: {
      title: "Hosting and data location",
      body: "This website is operated in a data centre within Switzerland or the European Economic Area. When the site is accessed, server log files are processed to ensure the operation and security of the site. These logs are anonymised or deleted at the latest after 90 days.",
    },
    cookies: {
      title: "Cookies and tracking",
      body: "This website sets no marketing or tracking cookies and embeds no third-party analytics tools. Only technically necessary data is processed, without a usage profile being created from it.",
    },
    retention: {
      title: "Retention period",
      body: "Data from contact enquiries that do not lead to a mandate is deleted at the latest twelve months after the last communication. Advisory and mandate data is retained for the statutory retention periods, as a rule ten years, and then securely deleted.",
    },
    rights: {
      title: "Your rights",
      intro: "You have the right to,",
      items: [
        "obtain information about the data processed about you,",
        "have inaccurate data corrected,",
        "request the deletion or blocking of your data, insofar as there is no statutory retention obligation,",
        "object to processing,",
        "withdraw any consent given at any time with effect for the future.",
      ],
      outro:
        "A short note by email is sufficient. You also have the right to lodge a complaint with the competent supervisory authority, in Switzerland the Federal Data Protection and Information Commissioner (EDÖB).",
    },
    security: {
      title: "Security",
      body: "The website is transmitted in encrypted form via TLS. On request, I exchange sensitive advisory documents via a password-protected portal, not by unencrypted email.",
    },
    changes: {
      title: "Changes",
      body: "This privacy policy may be adjusted if legal or technical conditions change. The version published at the time of the data processing is the one that applies.",
    },
  },
};
