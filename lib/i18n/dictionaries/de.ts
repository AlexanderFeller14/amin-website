import type { Dictionary } from "../types";

export const de: Dictionary = {
  booking: {
    cardTitle: "Termin buchen",
    cardRef: "ONLINE-KALENDER",
    formatStep: {
      title: "Wie möchten Sie sich treffen?",
      options: [
        { value: "online", label: "Online", hint: "Videocall, Link folgt per E-Mail" },
        { value: "phone", label: "Telefon", hint: "Amin ruft Sie zur vereinbarten Zeit an" },
        { value: "office", label: "Vor Ort", hint: "Im Büro in Zollikofen" },
      ],
    },
    dateStep: {
      title: "Datum wählen",
      prev: "Vorheriger Monat",
      next: "Nächster Monat",
      loading: "Verfügbarkeiten werden geladen",
      noSlots: "In diesem Monat sind keine Termine frei. Bitte wählen Sie einen anderen Monat.",
      timezoneNote: "Alle Zeiten in Schweizer Zeit (Europe/Zurich).",
    },
    timeStep: {
      title: "Freie Zeiten",
      none: "An diesem Tag sind keine Zeiten frei.",
      durationNote: "Dauer: {min} Minuten",
    },
    detailsStep: {
      title: "Ihre Angaben",
      nameLabel: "Vor- und Nachname",
      namePlaceholder: "Vorname Nachname",
      emailLabel: "E-Mail",
      emailPlaceholder: "name@example.com",
      phoneLabel: "Telefon",
      phonePlaceholder: "+41 79 000 00 00",
      phoneRequiredNote: "Für ein Telefongespräch benötigen wir Ihre Nummer.",
      yearLabel: "Geburtsjahr (opt.)",
      yearPlaceholder: "JJJJ",
      topicLabel: "Worum geht es?",
      topicOptions: [
        { value: "vers", label: "Versicherungs-Check" },
        { value: "vorsorge", label: "Säule 3a und Vorsorge" },
        { value: "sparen", label: "Sparen und Budget" },
        { value: "etf", label: "Vermögensaufbau / ETF" },
        { value: "analyse", label: "Komplette Finanzanalyse" },
        { value: "anderes", label: "Etwas Anderes" },
      ],
      messageLabel: "Nachricht (opt.)",
      messagePlaceholder: "Kurze Beschreibung Ihrer Situation, falls Sie möchten.",
      consentPre: "Ich akzeptiere die ",
      consentLink: "Datenschutzerklärung",
      consentPost: ".",
      privacy: "Datenhaltung in der EU, keine Weitergabe an Dritte.",
    },
    summary: {
      formatLabel: "Format",
      dateLabel: "Datum",
      timeLabel: "Zeit",
      change: "Ändern",
    },
    buttons: {
      back: "Zurück",
      next: "Weiter",
      submit: "Termin buchen",
      submitting: "Wird gebucht",
    },
    confirmation: {
      title: "Anfrage gesendet",
      body: "Wir haben Ihre Anfrage erhalten und eine Eingangsbestätigung an {email} geschickt. Sobald Amin den Termin bestätigt, erhalten Sie die definitive Zusage per E-Mail.",
      referenceLabel: "Referenz",
      onlineLine: "Bei einem Online-Termin erhalten Sie den Videolink mit der Bestätigung.",
      phoneLine: "Für das Telefongespräch meldet sich Amin nach der Bestätigung.",
      officeLine: "Vor Ort: Bernstrasse 162, 3052 Zollikofen.",
      addAnother: "Weiteren Termin anfragen",
      manageNote: "Sie können Ihre Anfrage über den Link in der E-Mail zurückziehen.",
    },
    errors: {
      slotTaken: "Dieser Termin wurde gerade vergeben. Bitte wählen Sie eine andere Zeit.",
      generic: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.",
      loadFailed: "Verfügbarkeiten konnten nicht geladen werden.",
    },
    formatLabels: {
      online: "Online-Videocall",
      phone: "Telefon",
      office: "Vor Ort in Zollikofen",
    },
  },
  meta: {
    home: {
      title:
        "Amin Finanzberatung. Vorsorge, Versicherung und Vermögen aus Zollikofen",
      description:
        "Persönliche Finanzberatung in Zollikofen. Vorsorge, Versicherung und Vermögensaufbau, vom ersten Sparplan bis zur Pensionierung. Erstgespräch kostenlos.",
    },
    impressum: {
      title: "Impressum · Amin Finanzberatung",
      description:
        "Impressum und Anbieterkennzeichnung der persönlichen Finanzberatung von Amin Barraza in Zollikofen.",
    },
    datenschutz: {
      title: "Datenschutz · Amin Finanzberatung",
      description:
        "Datenschutzerklärung der persönlichen Finanzberatung von Amin Barraza. Umgang mit Personendaten nach Schweizer DSG und DSGVO.",
    },
  },

  nav: {
    items: [
      { href: "#problem", label: "Diagnose" },
      { href: "#leistungen", label: "Leistungen" },
      { href: "#prozess", label: "Prozess" },
      { href: "#vorteile", label: "Vorteile" },
      { href: "#stimmen", label: "Stimmen" },
      { href: "#faq", label: "FAQ" },
    ],
    appointment: "Termin",
    backToTop: "Zurück nach oben",
    language: "Sprache",
  },

  hero: {
    badge: ["Vorsorge", "Versicherung", "Vermögen"],
    metaStrong: "Persönliche Finanzberatung",
    metaItems: ["Büro Zollikofen", "Termin vor Ort möglich"],
    stamp: ["Erstgespräch", "kostenlos"],
    titleLine1: "Klarheit über",
    titleLine2Pre: "Ihre ",
    titleLine2Mark: "Finanzen.",
    lead: "Persönliche Beratung für Vorsorge, Versicherung und Vermögen, vom ersten Sparplan bis zur Pensionierung. Ich sortiere, was vorhanden ist, schliesse Lücken, und Sie behalten den Überblick.",
    ctaServices: "Leistungen ansehen",
    ctaBook: "Erstgespräch buchen",
    noteLine1: "45 Min.,",
    noteLine2: "kostenlos & unverbindlich.",
    advisorLabel: "Berater",
    advisorPlace: "Beratung in Zollikofen oder vor Ort",
    yourAdvisor: "Ihr Berater",
    signatureNote: "Signatur · Platzhalter",
  },

  ticker: [
    "Termin im Büro oder vor Ort",
    "Vorsorge mit Schweizer Tradition",
    "Erstgespräch kostenlos",
    "Säule 3a optimieren",
    "Pensionskasse vergleichen",
    "Versicherungs-Check",
    "Vermögensaufbau",
    "Steuern planen",
  ],

  problem: {
    kicker: "Wo Geld verloren geht",
    head: {
      line1: "Doppelt versichert.",
      line2: "Falsch angelegt.",
      line3: "Zu teuer abgesichert.",
    },
    lead: {
      pre: "Schweizer Familien zahlen im Schnitt für Versicherungen, die sie doppelt haben, und sparen in der Säule 3a auf Konten, die seit Jahren ",
      em: "real an Wert verlieren.",
    },
    quote: "Ich mache sichtbar, was bisher unsichtbar war.",
    items: [
      {
        title: "Doppelte Versicherungsdeckung.",
        body: "Hausrat, Haftpflicht und Zusatzversicherungen überschneiden sich in 6 von 10 Mandaten.",
        unit: "/Jahr",
      },
      {
        title: "Säule 3a auf dem Sparkonto.",
        body: "Nach 30 Jahren ein sechsstelliger Unterschied, verglichen mit einem 3a-Depot.",
        unit: null,
      },
      {
        title: "Krankenkasse ungeprüft.",
        body: "Nur 18 % vergleichen jährlich. Bei gleicher Deckung spart eine Optimierung:",
        unit: "/Jahr",
      },
    ],
  },

  services: {
    kicker: "Leistungen",
    head: {
      pre: "Vier Bereiche, ein Auftrag:",
      em: "Klarheit",
      post: " über Ihre Finanzen.",
    },
    items: [
      {
        tag: "Sparen",
        titleStart: "Budget & ",
        titleEm: "Sparplan",
        body: "Fixkosten analysiert, stille Abos sichtbar, ein Plan, der zu Ihrem Leben passt.",
      },
      {
        tag: "Versicherung",
        titleStart: "Versicherungs-",
        titleEm: "Check",
        body: "Alle Policen geprüft, Doppeldeckung raus, Vergleichsofferten geholt.",
      },
      {
        tag: "Vorsorge",
        titleStart: "Säule 3a & ",
        titleEm: "Pensionskasse",
        body: "3a-Anbieter verglichen, BVG-Auszug geprüft, Steuerwirkung simuliert.",
      },
      {
        tag: "Aufbau",
        titleStart: "Vermögens-",
        titleEm: "aufbau",
        body: "Vom ersten ETF-Sparplan zur diversifizierten Allokation. Ohne Provision.",
      },
    ],
    cta: "Termin vereinbaren",
  },

  process: {
    kicker: "Vorgehen",
    head: {
      pre: "Vier Schritte, vom ersten Gespräch bis zum ",
      em: "messbaren Resultat.",
    },
    steps: [
      {
        title: "Erstgespräch",
        body: "Ich höre zu. Ziele, Sorgen, Situation. Kein Verkauf, keine Unterlagen nötig.",
        dur: "45 Min · kostenlos · vor Ort oder online",
      },
      {
        title: "Analyse",
        body: "Sie laden Unterlagen verschlüsselt hoch. Ich prüfe jede Police, jeden Vertrag, jeden Vorsorgeauszug.",
        dur: "10–14 Tage · CH-Datenhaltung",
      },
      {
        title: "Empfehlung",
        body: "Klarer Bericht. Was bleibt, was geht, was sich verbessert. Zahlen statt Bauchgefühl.",
        dur: "90-Min-Termin · schriftlicher Plan",
      },
      {
        title: "Umsetzung",
        body: "Sie entscheiden, ich begleite. Kündigungen, Anträge, Anbieterwechsel: alles übernommen. Jahres-Review inklusive.",
        dur: "Begleitung 12 Monate",
      },
    ],
  },

  benefits: {
    kicker: "Vorteile",
    head: {
      pre: "Warum Kundinnen und Kunden mir ihre ",
      em: "Finanzen",
      post: " anvertrauen.",
    },
    leadLine1: "Ein Ansprechpartner.",
    leadLine2: "Eine Akte.",
    note: "über Jahrzehnte.",
    items: [
      {
        title: "Persönlich, nicht delegiert.",
        body: "Sie sprechen mit dem Berater, der Ihre Akte kennt. Antwort innerhalb 24h.",
      },
      {
        title: "Erstgespräch kostenlos.",
        body: "45 Minuten, bei Ihnen, im Büro oder online. Ohne Verpflichtung.",
      },
      {
        title: "Breites Produkt-Netzwerk.",
        body: "Zugang zu einem breiten Netzwerk Schweizer Versicherer, Banken und Vorsorge-Anbieter. Lösung passt zur Situation, nicht zum Anbieter.",
      },
    ],
  },

  testimonials: {
    kicker: "Kundenstimmen",
    head: {
      pre: "Was Mandantinnen und Mandanten nach ",
      em: "einem Jahr",
      post: " berichten.",
    },
    items: [
      {
        quote:
          "Wir dachten, wir hätten alles im Griff. Der Check zeigte drei Policen mit fast identischer Deckung. In Ruhe erklärt, was bleibt und was geht.",
        name: "Andrea Keller & Familie",
        meta: ["Lehrerin, 42 · Winterthur", "Mandat seit 2023"],
        saved: "CHF 3’180",
        savedLbl: "jährlich gespart",
      },
      {
        quote:
          "Mit dem ersten Vollzeit-Job: keine Ahnung von 3a oder ETFs. In 90 Minuten alles erklärt. Heute spare ich strukturiert. Und verstehe wofür.",
        name: "Tobias Schmid",
        meta: ["UX Engineer, 29 · Zürich", "Mandat seit 2024"],
        saved: "+CHF 9’600",
        savedLbl: "Vermögen p.a.",
      },
      {
        quote:
          "Vor der Pensionierung die Angst, etwas zu übersehen. Der Bericht war ehrlich, auch dort, wo wir gut aufgestellt sind. Das schafft Vertrauen, das wir bei der Bank vermisst haben.",
        name: "Heinz & Mira Hofmann",
        meta: ["Architekt & Pflegefachfrau, 58/56 · Bern", "Mandat seit 2022"],
        saved: "CHF 41’200",
        savedLbl: "Steuern eingespart (PK-Einkauf)",
      },
    ],
  },

  faq: {
    kicker: "Häufige Fragen",
    head: {
      pre: "Was Sie vor dem Erstgespräch ",
      em: "noch wissen",
      post: " sollten.",
    },
    qLabel: "Q",
    sidebar: {
      pre: "Wenn Ihre Frage nicht dabei ist, schreiben Sie mir. ",
      em: "Ich antworte persönlich,",
      post: " meist am gleichen Tag.",
    },
    emailLabel: "Direkter Draht per E-Mail",
    items: [
      {
        q: "Was kostet die Beratung?",
        a: "Das Erstgespräch ist kostenlos. Lösungen werden über die Anbieter finanziert, in der Regel ohne direkte Honorare. Separat beauftragte Analysen werden vorab schriftlich vereinbart.",
      },
      {
        q: "Wo findet die Beratung statt?",
        a: "Im Büro an der Bernstrasse 162 in Zollikofen, bei Ihnen vor Ort, oder per Videocall. Sie wählen, was am besten passt.",
      },
      {
        q: "Welche Versicherungen prüfe ich?",
        a: "Krankenkasse, Haftpflicht, Hausrat, Leben und Risikoleben, Erwerbs- und Berufsunfähigkeit, Motorfahrzeug, Rechtsschutz, Pensionskasse. Bei Selbständigen zusätzlich BVG, UVG und Krankentaggeld.",
      },
      {
        q: "Wie lange dauert eine Beratung?",
        a: "Erstgespräch bis Empfehlung: 4–6 Wochen. Umsetzung weitere 4–12 Wochen, je nach Vertrag. Statusbericht jederzeit.",
      },
      {
        q: "Wer sieht meine Daten?",
        a: "Vertraulich, nur für die Beratung verwendet. Verarbeitung nach Schweizer Datenschutzgesetz. Auf Wunsch Löschung nach Mandatsende, schriftlich bestätigt.",
      },
    ],
  },

  contact: {
    kicker: "Kontakt",
    head: {
      pre: "Reden wir. ",
      em: "45 Minuten,",
      post: " keine Verpflichtung.",
    },
    lead: "Ich nehme jährlich nur eine begrenzte Zahl neuer Mandate an, damit jede Beratung die Tiefe bekommt, die sie verdient.",
    signatureRole: "Persönlicher Finanzberater",
    meta: {
      locationLabel: "Standort",
      locationExtra: "oder bei Ihnen vor Ort",
      phoneLabel: "Telefon",
      emailLabel: "E-Mail",
      hoursLabel: "Sprechstunden",
      hoursLine1: "Mo–Fr · 09:00–18:00",
      hoursLine2: "Sa nach Vereinbarung",
    },
    form: {
      title: "Erstgespräch anfragen",
      ref: "F · 2026-04",
      nameLabel: "Vor- und Nachname",
      namePlaceholder: "Vorname Nachname",
      yearLabel: "Geburtsjahr (opt.)",
      yearPlaceholder: "JJJJ",
      emailLabel: "E-Mail",
      emailPlaceholder: "name@example.com",
      phoneLabel: "Telefon (opt.)",
      topicLabel: "Worum geht es?",
      topicOptions: [
        { value: "vers", label: "Versicherungs-Check" },
        { value: "vorsorge", label: "Säule 3a & Vorsorge" },
        { value: "sparen", label: "Sparen & Budget" },
        { value: "etf", label: "Vermögensaufbau / ETF" },
        { value: "komplett", label: "Komplette Finanzanalyse" },
        { value: "other", label: "Etwas Anderes" },
      ],
      whenLabel: "Wunsch-Termin",
      whenOptions: [
        { value: "diese", label: "Diese Woche" },
        { value: "naechste", label: "Nächste Woche" },
        { value: "24w", label: "In den nächsten 2–4 Wochen" },
        { value: "flex", label: "Flexibel" },
      ],
      msgLabel: "Nachricht (opt.)",
      msgPlaceholder: "Kurze Beschreibung Ihrer Situation, falls Sie möchten.",
      privacy: "Datenhaltung Schweiz · keine Weitergabe an Dritte",
      submit: "Anfrage senden",
      sent: "Vielen Dank, ich melde mich.",
    },
  },

  footer: {
    tagline:
      "Persönliche Finanzberatung in Zollikofen. Termin im Büro oder bei Ihnen vor Ort.",
    sublineItems: ["Persönlich beraten", "Zollikofen"],
    orientationLabel: "Orientierung",
    contactLabel: "Kontakt",
    phoneLabel: "Telefon",
    mailLabel: "Mail",
    hoursLine1: "Mo–Fr · 09–18 Uhr",
    hoursLine2: "Sa nach Vereinbarung",
    bookAppointment: "Termin buchen",
    impressum: "Impressum",
    datenschutz: "Datenschutz",
  },

  impressum: {
    kicker: "Impressum",
    titlePre: "Wer hinter dieser Seite ",
    titleEm: "steht.",
    updated: "Stand: Mai 2026",
    provider: {
      title: "Anbieter",
      lines: [
        "Amin Barraza, persönlicher Finanzberater",
        "Bernstrasse 162",
        "3052 Zollikofen",
        "Schweiz",
      ],
      phoneLabel: "Telefon:",
      emailLabel: "E-Mail:",
    },
    activity: {
      title: "Berufliche Tätigkeit",
      body: "Die auf dieser Website beschriebene Finanzberatung erfolgt im Rahmen einer Tätigkeit als angeschlossener Berater der Swiss Life Select Schweiz AG, Generalagentur Zollikofen. Vermittlungen von Versicherungs- und Vorsorgeprodukten werden über die Swiss Life Select Schweiz AG abgewickelt, die als ungebundene Versicherungsvermittlerin im Register der Eidgenössischen Finanzmarktaufsicht FINMA eingetragen ist.",
    },
    supervision: {
      title: "Aufsicht und Register",
      body: [
        "Versicherungsvermittlung: Eidgenössische Finanzmarktaufsicht FINMA, Laupenstrasse 27, 3003 Bern.",
        "Berufshaftpflicht: bestehende Deckung über die Swiss Life Select Schweiz AG.",
      ],
    },
    responsibility: {
      title: "Inhaltliche Verantwortung",
      body: "Verantwortlich für den Inhalt im Sinne der Schweizer Anbieterkennzeichnung und der einschlägigen Bestimmungen des Schweizer Bundesgesetzes gegen den unlauteren Wettbewerb (UWG) ist Amin Barraza, Adresse wie oben.",
    },
    liabilityContent: {
      title: "Haftung für Inhalte",
      body: "Die Inhalte dieser Website werden mit grösster Sorgfalt erstellt und laufend geprüft. Für die Richtigkeit, Vollständigkeit und Aktualität sämtlicher Inhalte kann jedoch keine Gewähr übernommen werden. Sämtliche Informationen dienen der allgemeinen Orientierung und ersetzen keine individuelle Beratung. Verbindliche Aussagen ergeben sich erst aus einem persönlichen Gespräch und den schriftlichen Unterlagen.",
    },
    liabilityLinks: {
      title: "Haftung für Links",
      body: "Diese Website kann Verweise auf Websites Dritter enthalten. Solche verlinkten Seiten liegen ausserhalb des Einflussbereichs des Anbieters. Für die Inhalte, die Verfügbarkeit und den Datenschutz dieser Drittseiten ist ausschliesslich der jeweilige Anbieter verantwortlich.",
    },
    copyright: {
      title: "Urheberrecht",
      body: "Texte, Bilder, Grafiken und das gestalterische Erscheinungsbild dieser Website sind urheberrechtlich geschützt. Vervielfältigung, Bearbeitung, Verbreitung oder jede Form der Verwertung ausserhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des Anbieters.",
    },
    law: {
      title: "Anwendbares Recht",
      body: "Auf das Verhältnis zwischen Anbieter und Nutzerinnen sowie Nutzern dieser Website findet, soweit zulässig, ausschliesslich Schweizer Recht Anwendung. Gerichtsstand ist, soweit zulässig, Bern.",
    },
  },

  datenschutz: {
    kicker: "Datenschutz",
    titlePre: "Wie ich mit Ihren ",
    titleEm: "Daten umgehe.",
    updated: "Stand: Mai 2026",
    summary: {
      title: "In Kürze",
      body: "Ihre Daten gehören Ihnen. Ich erhebe nur, was für eine seriöse Beratung nötig ist, speichere in der Schweiz, gebe nichts an Dritte weiter und lösche, sobald gesetzliche Aufbewahrungsfristen das zulassen.",
    },
    controller: {
      title: "Verantwortliche Stelle",
      address: "Amin Barraza, Bernstrasse 162, 3052 Zollikofen, Schweiz.",
      emailLabel: "E-Mail:",
      body2:
        "Für Bearbeitungen, die im Rahmen der Vermittlungstätigkeit über die Swiss Life Select Schweiz AG erfolgen, ist zusätzlich die Datenschutzerklärung der Swiss Life Select Schweiz AG anwendbar.",
    },
    legalBasis: {
      title: "Geltende Rechtsgrundlagen",
      body: "Die Bearbeitung Ihrer Personendaten richtet sich nach dem revidierten Schweizer Datenschutzgesetz (revDSG). Für Personen mit Wohnsitz im Europäischen Wirtschaftsraum kommt zusätzlich die Datenschutz-Grundverordnung (DSGVO) zur Anwendung, soweit ihr sachlicher Geltungsbereich eröffnet ist.",
    },
    dataTypes: {
      title: "Welche Daten ich bearbeite",
      intro: "Ich bearbeite ausschliesslich die folgenden Datenarten:",
      items: [
        {
          strong: "Kontaktangaben",
          rest: ", die Sie im Formular oder per E-Mail mitteilen: Name, E-Mail, optional Telefon und Geburtsjahr.",
        },
        {
          strong: "Anliegen",
          rest: ", also Ihre Auswahl im Formular sowie allfällige Freitextangaben zu Ihrer Situation.",
        },
        {
          strong: "Beratungsdaten",
          rest: ", die im Mandatsverlauf entstehen: Einkommens-, Vorsorge-, Versicherungs- und Vermögensangaben. Diese erfasse ich nur, wenn Sie sie aktiv bereitstellen.",
        },
        {
          strong: "Technische Daten",
          rest: ", die der Hosting-Anbieter beim Aufruf der Seite automatisch verarbeitet: IP-Adresse, Browsertyp, Zeitpunkt des Aufrufs, abgerufene Ressource.",
        },
      ],
    },
    purposes: {
      title: "Zwecke der Bearbeitung",
      body: "Ihre Daten werden ausschliesslich verwendet, um Ihre Anfrage zu beantworten, ein Erstgespräch zu vereinbaren, ein allenfalls entstehendes Beratungsmandat durchzuführen sowie gesetzliche Aufbewahrungs- und Dokumentationspflichten zu erfüllen.",
    },
    sharing: {
      title: "Weitergabe an Dritte",
      body: [
        "Eine Weitergabe an Dritte erfolgt nur, wenn Sie eingewilligt haben, wenn es zur Vertragserfüllung erforderlich ist, etwa zur Einholung einer Offerte bei einer Versicherungs- oder Vorsorgeeinrichtung, oder wenn eine gesetzliche Verpflichtung besteht.",
        "Externe Auftragsbearbeiter (zum Beispiel Hosting, E-Mail) sind vertraglich auf die Einhaltung des Datenschutzes verpflichtet und bearbeiten Daten ausschliesslich auf Weisung.",
      ],
    },
    hosting: {
      title: "Hosting und Datenstandort",
      body: "Diese Website wird in einem Rechenzentrum innerhalb der Schweiz oder des Europäischen Wirtschaftsraums betrieben. Beim Aufruf werden Server-Logfiles bearbeitet, um Betrieb und Sicherheit der Seite zu gewährleisten. Diese Logs werden spätestens nach 90 Tagen anonymisiert oder gelöscht.",
    },
    cookies: {
      title: "Cookies und Tracking",
      body: "Diese Website setzt keine Marketing- oder Tracking-Cookies und bindet keine Analyse-Tools von Dritten ein. Es werden lediglich technisch notwendige Daten verarbeitet, ohne dass daraus ein Nutzungsprofil erstellt wird.",
    },
    retention: {
      title: "Aufbewahrungsdauer",
      body: "Daten aus Kontaktanfragen, die zu keinem Mandat führen, lösche ich spätestens zwölf Monate nach der letzten Kommunikation. Beratungs- und Mandatsdaten werden während der gesetzlichen Aufbewahrungsfristen aufbewahrt, in der Regel zehn Jahre, und danach sicher gelöscht.",
    },
    rights: {
      title: "Ihre Rechte",
      intro: "Sie haben das Recht,",
      items: [
        "Auskunft über die zu Ihrer Person bearbeiteten Daten zu erhalten,",
        "unrichtige Daten berichtigen zu lassen,",
        "die Löschung oder Sperrung Ihrer Daten zu verlangen, soweit keine gesetzliche Aufbewahrungspflicht besteht,",
        "einer Bearbeitung zu widersprechen,",
        "eine erteilte Einwilligung jederzeit mit Wirkung für die Zukunft zu widerrufen.",
      ],
      outro:
        "Eine kurze Mitteilung per E-Mail genügt. Sie haben zudem das Recht, sich bei der zuständigen Aufsichtsbehörde zu beschweren, in der Schweiz dem Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB).",
    },
    security: {
      title: "Sicherheit",
      body: "Die Übertragung der Website erfolgt verschlüsselt über TLS. Sensible Beratungsunterlagen tausche ich auf Wunsch über ein passwortgeschütztes Portal aus, nicht per unverschlüsselter E-Mail.",
    },
    changes: {
      title: "Änderungen",
      body: "Diese Datenschutzerklärung kann angepasst werden, wenn sich rechtliche oder technische Rahmenbedingungen ändern. Massgebend ist jeweils die zum Zeitpunkt der Datenbearbeitung veröffentlichte Fassung.",
    },
  },
};
