import type { Dictionary } from "../types";

export const fr: Dictionary = {
  booking: {
    cardTitle: "Prendre rendez-vous",
    cardRef: "CALENDRIER EN LIGNE",
    formatStep: {
      title: "Comment souhaitez-vous vous rencontrer ?",
      options: [
        { value: "online", label: "En ligne", hint: "Appel vidéo, le lien suit par e-mail" },
        { value: "phone", label: "Téléphone", hint: "Amin vous appelle à l'heure convenue" },
        { value: "office", label: "Sur place", hint: "Au bureau à Zollikofen" },
      ],
    },
    dateStep: {
      title: "Choisir une date",
      prev: "Mois précédent",
      next: "Mois suivant",
      loading: "Chargement des disponibilités",
      noSlots: "Aucun rendez-vous n'est disponible ce mois-ci. Veuillez choisir un autre mois.",
      timezoneNote: "Toutes les heures en heure suisse (Europe/Zurich).",
    },
    timeStep: {
      title: "Heures disponibles",
      none: "Aucune heure n'est disponible ce jour-là.",
      durationNote: "Durée : {min} minutes",
    },
    detailsStep: {
      title: "Vos coordonnées",
      nameLabel: "Prénom et nom",
      namePlaceholder: "Prénom et nom",
      emailLabel: "E-mail",
      emailPlaceholder: "name@example.com",
      phoneLabel: "Téléphone",
      phonePlaceholder: "+41 79 000 00 00",
      phoneRequiredNote: "Pour un entretien téléphonique, nous avons besoin de votre numéro.",
      yearLabel: "Année de naissance (opt.)",
      yearPlaceholder: "AAAA",
      topicLabel: "De quoi s'agit-il ?",
      topicOptions: [
        { value: "vers", label: "Vérification des assurances" },
        { value: "vorsorge", label: "Pilier 3a et prévoyance" },
        { value: "sparen", label: "Épargne et budget" },
        { value: "etf", label: "Constitution de patrimoine / ETF" },
        { value: "analyse", label: "Analyse financière complète" },
        { value: "anderes", label: "Autre chose" },
      ],
      messageLabel: "Message (opt.)",
      messagePlaceholder: "Brève description de votre situation, si vous le souhaitez.",
      consentPre: "J'accepte la ",
      consentLink: "politique de confidentialité",
      consentPost: ".",
      privacy: "Données conservées dans l'UE, aucune transmission à des tiers.",
    },
    summary: {
      formatLabel: "Format",
      dateLabel: "Date",
      timeLabel: "Heure",
      change: "Modifier",
    },
    buttons: {
      back: "Retour",
      next: "Suivant",
      submit: "Prendre rendez-vous",
      submitting: "Réservation en cours",
    },
    confirmation: {
      title: "Demande envoyée",
      body: "Nous avons bien reçu votre demande et vous avons adressé un accusé de réception à {email}. Dès qu'Amin aura confirmé le rendez-vous, vous recevrez la confirmation définitive par e-mail.",
      referenceLabel: "Référence",
      onlineLine: "Pour un rendez-vous en ligne, vous recevrez le lien vidéo avec la confirmation.",
      phoneLine: "Pour l'entretien téléphonique, Amin vous contactera après la confirmation.",
      officeLine: "Sur place : Bernstrasse 162, 3052 Zollikofen.",
      addAnother: "Demander un autre rendez-vous",
      manageNote: "Vous pouvez retirer votre demande via le lien figurant dans l'e-mail.",
    },
    errors: {
      slotTaken: "Ce rendez-vous vient d'être attribué. Veuillez choisir une autre heure.",
      generic: "Une erreur s'est produite. Veuillez réessayer.",
      loadFailed: "Les disponibilités n'ont pas pu être chargées.",
    },
    formatLabels: {
      online: "Appel vidéo en ligne",
      phone: "Téléphone",
      office: "Sur place à Zollikofen",
    },
  },
  meta: {
    home: {
      title:
        "Amin Conseil financier. Prévoyance, assurance et patrimoine à Zollikofen",
      description:
        "Conseil financier personnalisé à Zollikofen. Prévoyance, assurance et constitution de patrimoine, du premier plan d'épargne jusqu'à la retraite. Premier entretien gratuit.",
    },
    impressum: {
      title: "Mentions légales · Amin Conseil financier",
      description:
        "Mentions légales et identification du prestataire du conseil financier personnalisé d'Amin Barraza à Zollikofen.",
    },
    datenschutz: {
      title: "Protection des données · Amin Conseil financier",
      description:
        "Déclaration de protection des données du conseil financier personnalisé d'Amin Barraza. Traitement des données personnelles selon la LPD suisse et le RGPD.",
    },
  },

  nav: {
    items: [
      { href: "#problem", label: "Diagnostic" },
      { href: "#leistungen", label: "Prestations" },
      { href: "#prozess", label: "Démarche" },
      { href: "#vorteile", label: "Avantages" },
      { href: "#stimmen", label: "Témoignages" },
      { href: "#faq", label: "FAQ" },
    ],
    appointment: "Rendez-vous",
    backToTop: "Retour en haut",
    language: "Langue",
  },

  hero: {
    badge: ["Prévoyance", "Assurance", "Patrimoine"],
    metaStrong: "Conseil financier personnalisé",
    metaItems: ["Bureau à Zollikofen", "Rendez-vous sur place possible"],
    stamp: ["Premier entretien", "gratuit"],
    titleLine1: "De la clarté sur",
    titleLine2Pre: "vos ",
    titleLine2Mark: "finances.",
    lead: "Un conseil personnalisé en matière de prévoyance, d'assurance et de patrimoine, du premier plan d'épargne jusqu'à la retraite. Je mets de l'ordre dans l'existant, je comble les lacunes, et vous gardez la vue d'ensemble.",
    ctaServices: "Voir les prestations",
    ctaBook: "Réserver le premier entretien",
    noteLine1: "45 min,",
    noteLine2: "gratuit et sans engagement.",
    advisorLabel: "Conseiller",
    advisorPlace: "Conseil à Zollikofen ou sur place",
    yourAdvisor: "Votre conseiller",
    signatureNote: "Signature · Marque substitutive",
  },

  ticker: [
    "Rendez-vous au bureau ou sur place",
    "Prévoyance de tradition suisse",
    "Premier entretien gratuit",
    "Optimiser le pilier 3a",
    "Comparer la caisse de pension",
    "Bilan des assurances",
    "Constitution de patrimoine",
    "Planifier les impôts",
  ],

  problem: {
    kicker: "Là où l'argent se perd",
    head: {
      line1: "Doublement assuré.",
      line2: "Mal investi.",
      line3: "Couvert trop cher.",
    },
    lead: {
      pre: "En moyenne, les familles suisses paient pour des assurances qu'elles possèdent en double, et épargnent dans le pilier 3a sur des comptes qui, depuis des années, ",
      em: "perdent réellement de la valeur.",
    },
    quote: "Je rends visible ce qui était jusqu'ici invisible.",
    items: [
      {
        title: "Couverture d'assurance en double.",
        body: "Ménage, responsabilité civile et assurances complémentaires se chevauchent dans 6 mandats sur 10.",
        unit: "/an",
      },
      {
        title: "Pilier 3a sur un compte d'épargne.",
        body: "Après 30 ans, une différence à six chiffres comparé à un dépôt 3a.",
        unit: null,
      },
      {
        title: "Caisse maladie jamais vérifiée.",
        body: "Seuls 18 % comparent chaque année. À couverture égale, une optimisation permet d'économiser :",
        unit: "/an",
      },
    ],
  },

  services: {
    kicker: "Prestations",
    head: {
      pre: "Quatre domaines, une seule mission :",
      em: "la clarté",
      post: " sur vos finances.",
    },
    items: [
      {
        tag: "Épargne",
        titleStart: "Budget et ",
        titleEm: "plan d'épargne",
        body: "Coûts fixes analysés, abonnements oubliés mis en lumière, un plan qui correspond à votre vie.",
      },
      {
        tag: "Assurance",
        titleStart: "Bilan des ",
        titleEm: "assurances",
        body: "Toutes les polices vérifiées, doubles couvertures éliminées, offres comparatives obtenues.",
      },
      {
        tag: "Prévoyance",
        titleStart: "Pilier 3a et ",
        titleEm: "caisse de pension",
        body: "Prestataires 3a comparés, extrait LPP vérifié, effet fiscal simulé.",
      },
      {
        tag: "Constitution",
        titleStart: "Constitution de ",
        titleEm: "patrimoine",
        body: "Du premier plan d'épargne en ETF à une allocation diversifiée. Sans commission.",
      },
    ],
    cta: "Convenir d'un rendez-vous",
  },

  process: {
    kicker: "Démarche",
    head: {
      pre: "Quatre étapes, du premier entretien jusqu'au ",
      em: "résultat mesurable.",
    },
    steps: [
      {
        title: "Premier entretien",
        body: "J'écoute. Objectifs, préoccupations, situation. Aucune vente, aucun document nécessaire.",
        dur: "45 min · gratuit · sur place ou en ligne",
      },
      {
        title: "Analyse",
        body: "Vous téléchargez vos documents de manière chiffrée. Je vérifie chaque police, chaque contrat, chaque extrait de prévoyance.",
        dur: "10–14 jours · données hébergées en CH",
      },
      {
        title: "Recommandation",
        body: "Un rapport clair. Ce qui reste, ce qui part, ce qui s'améliore. Des chiffres plutôt qu'une impression.",
        dur: "Rendez-vous de 90 min · plan écrit",
      },
      {
        title: "Mise en œuvre",
        body: "Vous décidez, je vous accompagne. Résiliations, demandes, changements de prestataire : tout est pris en charge. Revue annuelle incluse.",
        dur: "Accompagnement sur 12 mois",
      },
    ],
  },

  benefits: {
    kicker: "Avantages",
    head: {
      pre: "Pourquoi les clientes et clients me confient leurs ",
      em: "finances",
      post: ".",
    },
    leadLine1: "Un interlocuteur.",
    leadLine2: "Un dossier.",
    note: "sur des décennies.",
    items: [
      {
        title: "Personnel, jamais délégué.",
        body: "Vous parlez au conseiller qui connaît votre dossier. Réponse sous 24 h.",
      },
      {
        title: "Premier entretien gratuit.",
        body: "45 minutes, chez vous, au bureau ou en ligne. Sans engagement.",
      },
      {
        title: "Vaste réseau de produits.",
        body: "Accès à un large réseau d'assureurs, de banques et de prestataires de prévoyance suisses. La solution s'adapte à la situation, pas au prestataire.",
      },
    ],
  },

  testimonials: {
    kicker: "Témoignages clients",
    head: {
      pre: "Ce que les mandantes et mandants rapportent après ",
      em: "une année",
      post: ".",
    },
    items: [
      {
        quote:
          "Nous pensions tout maîtriser. Le bilan a révélé trois polices à la couverture presque identique. On nous a expliqué en toute sérénité ce qui reste et ce qui part.",
        name: "Andrea Keller & Familie",
        meta: ["Enseignante, 42 · Winterthur", "Cliente depuis 2023"],
        saved: "CHF 3’180",
        savedLbl: "économisés par an",
      },
      {
        quote:
          "Avec mon premier emploi à plein temps : aucune idée du 3a ni des ETF. En 90 minutes, tout m'a été expliqué. Aujourd'hui j'épargne de manière structurée. Et je comprends pourquoi.",
        name: "Tobias Schmid",
        meta: ["UX Engineer, 29 · Zürich", "Client depuis 2024"],
        saved: "+CHF 9’600",
        savedLbl: "de patrimoine par an",
      },
      {
        quote:
          "Avant la retraite, la peur de passer à côté de quelque chose. Le rapport était honnête, même là où nous étions bien placés. Cela crée une confiance qui nous avait manqué à la banque.",
        name: "Heinz & Mira Hofmann",
        meta: ["Architecte et infirmière, 58/56 · Bern", "Clients depuis 2022"],
        saved: "CHF 41’200",
        savedLbl: "d'impôts économisés (rachat CP)",
      },
    ],
  },

  faq: {
    kicker: "Questions fréquentes",
    head: {
      pre: "Ce que vous devriez ",
      em: "encore savoir",
      post: " avant le premier entretien.",
    },
    qLabel: "Q",
    sidebar: {
      pre: "Si votre question n'y figure pas, écrivez-moi. ",
      em: "Je réponds personnellement,",
      post: " le plus souvent le jour même.",
    },
    emailLabel: "Contact direct par e-mail",
    items: [
      {
        q: "Combien coûte le conseil ?",
        a: "Le premier entretien est gratuit. Les solutions sont financées par les prestataires, en règle générale sans honoraires directs. Les analyses mandatées séparément font l'objet d'un accord écrit préalable.",
      },
      {
        q: "Où le conseil a-t-il lieu ?",
        a: "Au bureau à la Bernstrasse 162 à Zollikofen, chez vous sur place, ou par visioconférence. Vous choisissez ce qui vous convient le mieux.",
      },
      {
        q: "Quelles assurances est-ce que je vérifie ?",
        a: "Caisse maladie, responsabilité civile, ménage, assurance vie et risque décès, incapacité de gain et invalidité professionnelle, véhicule à moteur, protection juridique, caisse de pension. Pour les indépendants, en plus la LPP, la LAA et les indemnités journalières en cas de maladie.",
      },
      {
        q: "Combien de temps dure un conseil ?",
        a: "Du premier entretien à la recommandation : 4–6 semaines. Mise en œuvre : 4–12 semaines de plus, selon le contrat. Point de situation à tout moment.",
      },
      {
        q: "Qui voit mes données ?",
        a: "Confidentielles, utilisées uniquement pour le conseil. Traitement selon la loi suisse sur la protection des données. Suppression sur demande à la fin du mandat, confirmée par écrit.",
      },
    ],
  },

  contact: {
    kicker: "Contact",
    head: {
      pre: "Parlons-en. ",
      em: "45 minutes,",
      post: " sans engagement.",
    },
    lead: "Je n'accepte chaque année qu'un nombre limité de nouveaux mandats, afin que chaque conseil bénéficie de la profondeur qu'il mérite.",
    signatureRole: "Conseiller financier personnel",
    meta: {
      locationLabel: "Lieu",
      locationExtra: "ou chez vous sur place",
      phoneLabel: "Téléphone",
      emailLabel: "E-mail",
      hoursLabel: "Horaires de consultation",
      hoursLine1: "Lu–Ve · 09:00–18:00",
      hoursLine2: "Sa sur rendez-vous",
    },
    form: {
      title: "Demander un premier entretien",
      ref: "F · 2026-04",
      nameLabel: "Prénom et nom",
      namePlaceholder: "Prénom et nom",
      yearLabel: "Année de naissance (opt.)",
      yearPlaceholder: "AAAA",
      emailLabel: "E-mail",
      emailPlaceholder: "name@example.com",
      phoneLabel: "Téléphone (opt.)",
      topicLabel: "De quoi s'agit-il ?",
      topicOptions: [
        { value: "vers", label: "Bilan des assurances" },
        { value: "vorsorge", label: "Pilier 3a et prévoyance" },
        { value: "sparen", label: "Épargne et budget" },
        { value: "etf", label: "Constitution de patrimoine / ETF" },
        { value: "komplett", label: "Analyse financière complète" },
        { value: "other", label: "Autre chose" },
      ],
      whenLabel: "Rendez-vous souhaité",
      whenOptions: [
        { value: "diese", label: "Cette semaine" },
        { value: "naechste", label: "La semaine prochaine" },
        { value: "24w", label: "Dans les 2–4 prochaines semaines" },
        { value: "flex", label: "Flexible" },
      ],
      msgLabel: "Message (opt.)",
      msgPlaceholder: "Une brève description de votre situation, si vous le souhaitez.",
      privacy: "Données hébergées en Suisse · aucune transmission à des tiers",
      submit: "Envoyer la demande",
      sent: "Merci beaucoup, je vous recontacte.",
    },
  },

  footer: {
    tagline:
      "Conseil financier personnalisé à Zollikofen. Rendez-vous au bureau ou chez vous sur place.",
    sublineItems: ["Conseil personnalisé", "Zollikofen"],
    orientationLabel: "Orientation",
    contactLabel: "Contact",
    phoneLabel: "Téléphone",
    mailLabel: "Mail",
    hoursLine1: "Lu–Ve · 09–18 h",
    hoursLine2: "Sa sur rendez-vous",
    bookAppointment: "Réserver un rendez-vous",
    impressum: "Mentions légales",
    datenschutz: "Protection des données",
  },

  impressum: {
    kicker: "Mentions légales",
    titlePre: "Qui se tient derrière ce ",
    titleEm: "site.",
    updated: "Mise à jour: mai 2026",
    provider: {
      title: "Prestataire",
      lines: [
        "Amin Barraza, conseiller financier personnel",
        "Bernstrasse 162",
        "3052 Zollikofen",
        "Suisse",
      ],
      phoneLabel: "Téléphone :",
      emailLabel: "E-mail :",
    },
    activity: {
      title: "Activité professionnelle",
      body: "Le conseil financier décrit sur ce site s'exerce dans le cadre d'une activité de conseiller affilié à Swiss Life Select Schweiz AG, agence générale de Zollikofen. Les intermédiations de produits d'assurance et de prévoyance sont traitées par Swiss Life Select Schweiz AG, inscrite comme intermédiaire d'assurance non liée au registre de l'Autorité fédérale de surveillance des marchés financiers FINMA.",
    },
    supervision: {
      title: "Surveillance et registre",
      body: [
        "Intermédiation d'assurance : Eidgenössische Finanzmarktaufsicht FINMA, Laupenstrasse 27, 3003 Bern.",
        "Responsabilité civile professionnelle : couverture existante via Swiss Life Select Schweiz AG.",
      ],
    },
    responsibility: {
      title: "Responsabilité du contenu",
      body: "Responsable du contenu au sens de l'identification suisse du prestataire et des dispositions applicables de la loi fédérale suisse contre la concurrence déloyale (UWG) : Amin Barraza, adresse comme ci-dessus.",
    },
    liabilityContent: {
      title: "Responsabilité pour les contenus",
      body: "Les contenus de ce site sont élaborés avec le plus grand soin et vérifiés en permanence. Aucune garantie ne peut toutefois être donnée quant à l'exactitude, l'exhaustivité et l'actualité de l'ensemble des contenus. Toutes les informations servent à l'orientation générale et ne remplacent pas un conseil individuel. Des affirmations contraignantes ne résultent que d'un entretien personnel et des documents écrits.",
    },
    liabilityLinks: {
      title: "Responsabilité pour les liens",
      body: "Ce site peut contenir des renvois vers des sites de tiers. De telles pages liées échappent à la sphère d'influence du prestataire. Le prestataire concerné est seul responsable des contenus, de la disponibilité et de la protection des données de ces sites tiers.",
    },
    copyright: {
      title: "Droit d'auteur",
      body: "Les textes, images, graphiques et l'identité visuelle de ce site sont protégés par le droit d'auteur. Toute reproduction, modification, diffusion ou forme d'exploitation hors des limites du droit d'auteur requiert l'accord écrit du prestataire.",
    },
    law: {
      title: "Droit applicable",
      body: "La relation entre le prestataire et les utilisatrices ainsi que les utilisateurs de ce site est soumise, dans la mesure du possible, exclusivement au droit suisse. Le for est, dans la mesure du possible, Bern.",
    },
  },

  datenschutz: {
    kicker: "Protection des données",
    titlePre: "Comment je traite vos ",
    titleEm: "données.",
    updated: "Mise à jour: mai 2026",
    summary: {
      title: "En bref",
      body: "Vos données vous appartiennent. Je ne collecte que ce qui est nécessaire à un conseil sérieux, je les conserve en Suisse, je ne transmets rien à des tiers et je les supprime dès que les délais légaux de conservation le permettent.",
    },
    controller: {
      title: "Organe responsable",
      address: "Amin Barraza, Bernstrasse 162, 3052 Zollikofen, Suisse.",
      emailLabel: "E-mail :",
      body2:
        "Pour les traitements effectués dans le cadre de l'activité d'intermédiation via Swiss Life Select Schweiz AG, la déclaration de protection des données de Swiss Life Select Schweiz AG s'applique en complément.",
    },
    legalBasis: {
      title: "Bases légales applicables",
      body: "Le traitement de vos données personnelles est régi par la loi suisse révisée sur la protection des données (revDSG). Pour les personnes domiciliées dans l'Espace économique européen, le règlement général sur la protection des données (RGPD) s'applique en complément, dans la mesure où son champ d'application matériel est ouvert.",
    },
    dataTypes: {
      title: "Quelles données je traite",
      intro: "Je traite exclusivement les types de données suivants :",
      items: [
        {
          strong: "Coordonnées",
          rest: " que vous communiquez dans le formulaire ou par e-mail : nom, e-mail, et de manière facultative téléphone et année de naissance.",
        },
        {
          strong: "Demande",
          rest: ", c'est-à-dire votre sélection dans le formulaire ainsi que d'éventuelles indications en texte libre sur votre situation.",
        },
        {
          strong: "Données de conseil",
          rest: " qui naissent au cours du mandat : indications de revenu, de prévoyance, d'assurance et de patrimoine. Je ne les enregistre que si vous les fournissez activement.",
        },
        {
          strong: "Données techniques",
          rest: " que l'hébergeur traite automatiquement lors de la consultation du site : adresse IP, type de navigateur, moment de la consultation, ressource appelée.",
        },
      ],
    },
    purposes: {
      title: "Finalités du traitement",
      body: "Vos données sont utilisées exclusivement pour répondre à votre demande, convenir d'un premier entretien, exécuter un éventuel mandat de conseil ainsi que pour respecter les obligations légales de conservation et de documentation.",
    },
    sharing: {
      title: "Transmission à des tiers",
      body: [
        "Une transmission à des tiers n'a lieu que si vous y avez consenti, si elle est nécessaire à l'exécution du contrat, par exemple pour obtenir une offre auprès d'un établissement d'assurance ou de prévoyance, ou s'il existe une obligation légale.",
        "Les sous-traitants externes (par exemple hébergement, e-mail) sont contractuellement tenus de respecter la protection des données et ne traitent les données que sur instruction.",
      ],
    },
    hosting: {
      title: "Hébergement et lieu de stockage des données",
      body: "Ce site est exploité dans un centre de données situé en Suisse ou dans l'Espace économique européen. Lors de la consultation, des fichiers journaux serveur sont traités afin de garantir l'exploitation et la sécurité du site. Ces journaux sont anonymisés ou supprimés au plus tard après 90 jours.",
    },
    cookies: {
      title: "Cookies et suivi",
      body: "Ce site n'utilise aucun cookie de marketing ou de suivi et n'intègre aucun outil d'analyse de tiers. Seules des données techniquement nécessaires sont traitées, sans qu'un profil d'utilisation en soit établi.",
    },
    retention: {
      title: "Durée de conservation",
      body: "Les données issues de demandes de contact qui ne mènent à aucun mandat sont supprimées au plus tard douze mois après la dernière communication. Les données de conseil et de mandat sont conservées pendant les délais légaux de conservation, en règle générale dix ans, puis supprimées de manière sûre.",
    },
    rights: {
      title: "Vos droits",
      intro: "Vous avez le droit",
      items: [
        "d'obtenir des renseignements sur les données traitées vous concernant,",
        "de faire rectifier des données inexactes,",
        "de demander la suppression ou le blocage de vos données, dans la mesure où aucune obligation légale de conservation ne s'y oppose,",
        "de vous opposer à un traitement,",
        "de révoquer à tout moment un consentement donné, avec effet pour l'avenir.",
      ],
      outro:
        "Une brève communication par e-mail suffit. Vous avez en outre le droit de déposer une réclamation auprès de l'autorité de surveillance compétente, en Suisse le Préposé fédéral à la protection des données et à la transparence (EDÖB).",
    },
    security: {
      title: "Sécurité",
      body: "La transmission du site s'effectue de manière chiffrée via TLS. J'échange les documents de conseil sensibles, sur demande, via un portail protégé par mot de passe, et non par e-mail non chiffré.",
    },
    changes: {
      title: "Modifications",
      body: "Cette déclaration de protection des données peut être adaptée si les conditions juridiques ou techniques changent. La version publiée au moment du traitement des données fait foi.",
    },
  },
};
