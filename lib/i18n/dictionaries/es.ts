import type { Dictionary } from "../types";

export const es: Dictionary = {
  booking: {
    cardTitle: "Reservar cita",
    cardRef: "CALENDARIO ONLINE",
    formatStep: {
      title: "¿Cómo desea reunirse?",
      options: [
        { value: "online", label: "Online", hint: "Videollamada, el enlace se enviará por correo electrónico" },
        { value: "phone", label: "Teléfono", hint: "Amin le llamará a la hora acordada" },
        { value: "office", label: "Presencial", hint: "En la oficina de Zollikofen" },
      ],
    },
    dateStep: {
      title: "Elegir fecha",
      prev: "Mes anterior",
      next: "Mes siguiente",
      loading: "Cargando disponibilidad",
      noSlots: "No hay citas disponibles este mes. Por favor, elija otro mes.",
      timezoneNote: "Todas las horas en hora suiza (Europe/Zurich).",
    },
    timeStep: {
      title: "Horas disponibles",
      none: "No hay horas disponibles este día.",
      durationNote: "Duración: {min} minutos",
    },
    detailsStep: {
      title: "Sus datos",
      nameLabel: "Nombre y apellido",
      namePlaceholder: "Nombre y apellido",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "name@example.com",
      phoneLabel: "Teléfono",
      phonePlaceholder: "+41 79 000 00 00",
      phoneRequiredNote: "Para una conversación telefónica necesitamos su número.",
      yearLabel: "Año de nacimiento (opc.)",
      yearPlaceholder: "AAAA",
      topicLabel: "¿De qué se trata?",
      topicOptions: [
        { value: "vers", label: "Revisión de seguros" },
        { value: "vorsorge", label: "Pilar 3a y previsión" },
        { value: "sparen", label: "Ahorro y presupuesto" },
        { value: "etf", label: "Crecimiento del patrimonio / ETF" },
        { value: "analyse", label: "Análisis financiero completo" },
        { value: "anderes", label: "Otro asunto" },
      ],
      messageLabel: "Mensaje (opc.)",
      messagePlaceholder: "Una breve descripción de su situación, si lo desea.",
      consentPre: "Acepto la ",
      consentLink: "política de privacidad",
      consentPost: ".",
      privacy: "Datos almacenados en la UE, sin cesión a terceros.",
    },
    summary: {
      formatLabel: "Formato",
      dateLabel: "Fecha",
      timeLabel: "Hora",
      change: "Cambiar",
    },
    buttons: {
      back: "Atrás",
      next: "Continuar",
      submit: "Reservar cita",
      submitting: "Reservando",
    },
    confirmation: {
      title: "Solicitud enviada",
      body: "Hemos recibido su solicitud y le hemos enviado un acuse de recibo a {email}. En cuanto Amin confirme la cita, recibirá la confirmación definitiva por correo electrónico.",
      referenceLabel: "Referencia",
      onlineLine: "Si se trata de una cita en línea, recibirá el enlace de vídeo junto con la confirmación.",
      phoneLine: "Para la llamada telefónica, Amin se pondrá en contacto con usted tras la confirmación.",
      officeLine: "En persona: Bernstrasse 162, 3052 Zollikofen.",
      addAnother: "Solicitar otra cita",
      manageNote: "Puede retirar su solicitud a través del enlace del correo electrónico.",
    },
    errors: {
      slotTaken: "Esta cita acaba de ser reservada. Por favor, elija otra hora.",
      generic: "Algo ha salido mal. Por favor, inténtelo de nuevo.",
      loadFailed: "No se pudo cargar la disponibilidad.",
    },
    formatLabels: {
      online: "Videollamada online",
      phone: "Teléfono",
      office: "Presencial en Zollikofen",
    },
  },
  meta: {
    home: {
      title:
        "Amin Asesoría Financiera. Previsión, seguros y patrimonio desde Zollikofen",
      description:
        "Asesoría financiera personal en Zollikofen. Previsión, seguros y crecimiento del patrimonio, desde el primer plan de ahorro hasta la jubilación. Primera consulta gratuita.",
    },
    impressum: {
      title: "Aviso legal · Amin Asesoría Financiera",
      description:
        "Aviso legal e identificación del proveedor de la asesoría financiera personal de Amin Barraza en Zollikofen.",
    },
    datenschutz: {
      title: "Protección de datos · Amin Asesoría Financiera",
      description:
        "Política de privacidad de la asesoría financiera personal de Amin Barraza. Tratamiento de datos personales según la LPD suiza y el RGPD.",
    },
  },

  nav: {
    items: [
      { href: "#problem", label: "Diagnóstico" },
      { href: "#leistungen", label: "Servicios" },
      { href: "#prozess", label: "Proceso" },
      { href: "#vorteile", label: "Ventajas" },
      { href: "#stimmen", label: "Opiniones" },
      { href: "#faq", label: "FAQ" },
    ],
    appointment: "Cita",
    backToTop: "Volver arriba",
    language: "Idioma",
  },

  hero: {
    badge: ["Previsión", "Seguros", "Patrimonio"],
    metaStrong: "Asesoría financiera personal",
    metaItems: ["Oficina en Zollikofen", "Cita presencial posible"],
    stamp: ["Primera consulta", "gratuita"],
    titleLine1: "Claridad sobre",
    titleLine2Pre: "sus ",
    titleLine2Mark: "finanzas.",
    lead: "Asesoría personal en previsión, seguros y patrimonio, desde el primer plan de ahorro hasta la jubilación. Ordeno lo que ya tiene, cierro las brechas y usted mantiene la visión de conjunto.",
    ctaServices: "Ver servicios",
    ctaBook: "Reservar primera consulta",
    noteLine1: "45 min.,",
    noteLine2: "gratis y sin compromiso.",
    advisorLabel: "Asesor",
    advisorPlace: "Asesoría en Zollikofen o presencial",
    yourAdvisor: "Su asesor",
    signatureNote: "Firma · marcador de posición",
  },

  ticker: [
    "Cita en la oficina o presencial",
    "Previsión con tradición suiza",
    "Primera consulta gratuita",
    "Optimizar el pilar 3a",
    "Comparar la caja de pensiones",
    "Revisión de seguros",
    "Crecimiento del patrimonio",
    "Planificación fiscal",
  ],

  problem: {
    kicker: "Dónde se pierde el dinero",
    head: {
      line1: "Asegurado por partida doble.",
      line2: "Mal invertido.",
      line3: "Cubierto a un coste excesivo.",
    },
    lead: {
      pre: "Las familias suizas pagan de media por seguros que tienen duplicados y ahorran en el pilar 3a en cuentas que desde hace años ",
      em: "pierden valor real.",
    },
    quote: "Hago visible lo que hasta ahora era invisible.",
    items: [
      {
        title: "Cobertura de seguros duplicada.",
        body: "El seguro del hogar, la responsabilidad civil y los seguros complementarios se solapan en 6 de cada 10 mandatos.",
        unit: "/año",
      },
      {
        title: "Pilar 3a en la cuenta de ahorro.",
        body: "Tras 30 años, una diferencia de seis cifras en comparación con una cartera 3a.",
        unit: null,
      },
      {
        title: "Caja de enfermedad sin revisar.",
        body: "Solo el 18 % compara cada año. Con la misma cobertura, una optimización ahorra:",
        unit: "/año",
      },
    ],
  },

  services: {
    kicker: "Servicios",
    head: {
      pre: "Cuatro áreas, un solo encargo:",
      em: "claridad",
      post: " sobre sus finanzas.",
    },
    items: [
      {
        tag: "Ahorro",
        titleStart: "Presupuesto y ",
        titleEm: "plan de ahorro",
        body: "Costes fijos analizados, suscripciones ocultas a la vista, un plan que se ajusta a su vida.",
      },
      {
        tag: "Seguros",
        titleStart: "Revisión de ",
        titleEm: "seguros",
        body: "Todas las pólizas revisadas, las coberturas duplicadas eliminadas, ofertas comparativas obtenidas.",
      },
      {
        tag: "Previsión",
        titleStart: "Pilar 3a y ",
        titleEm: "caja de pensiones",
        body: "Proveedores de 3a comparados, extracto del BVG revisado, efecto fiscal simulado.",
      },
      {
        tag: "Crecimiento",
        titleStart: "Crecimiento del ",
        titleEm: "patrimonio",
        body: "Desde el primer plan de ahorro en ETF hasta una asignación diversificada. Sin comisión.",
      },
    ],
    cta: "Concertar una cita",
  },

  process: {
    kicker: "Procedimiento",
    head: {
      pre: "Cuatro pasos, desde la primera conversación hasta el ",
      em: "resultado medible.",
    },
    steps: [
      {
        title: "Primera consulta",
        body: "Escucho. Objetivos, preocupaciones, situación. Sin venta, sin documentos necesarios.",
        dur: "45 min · gratis · presencial o en línea",
      },
      {
        title: "Análisis",
        body: "Usted sube los documentos de forma cifrada. Reviso cada póliza, cada contrato, cada extracto de previsión.",
        dur: "10–14 días · datos alojados en CH",
      },
      {
        title: "Recomendación",
        body: "Informe claro. Qué se mantiene, qué se elimina, qué mejora. Cifras en lugar de intuición.",
        dur: "Cita de 90 min · plan por escrito",
      },
      {
        title: "Implementación",
        body: "Usted decide, yo acompaño. Cancelaciones, solicitudes, cambios de proveedor: todo gestionado. Revisión anual incluida.",
        dur: "Acompañamiento 12 meses",
      },
    ],
  },

  benefits: {
    kicker: "Ventajas",
    head: {
      pre: "Por qué las clientas y los clientes me confían sus ",
      em: "finanzas",
      post: ".",
    },
    leadLine1: "Un único interlocutor.",
    leadLine2: "Un único expediente.",
    note: "durante décadas.",
    items: [
      {
        title: "Personal, no delegado.",
        body: "Usted habla con el asesor que conoce su expediente. Respuesta en menos de 24 h.",
      },
      {
        title: "Primera consulta gratuita.",
        body: "45 minutos, donde usted prefiera, en la oficina o en línea. Sin compromiso.",
      },
      {
        title: "Amplia red de productos.",
        body: "Acceso a una amplia red de aseguradoras, bancos y proveedores de previsión suizos. La solución se ajusta a la situación, no al proveedor.",
      },
    ],
  },

  testimonials: {
    kicker: "Opiniones de clientes",
    head: {
      pre: "Lo que cuentan las clientas y los clientes después de ",
      em: "un año",
      post: ".",
    },
    items: [
      {
        quote:
          "Pensábamos que lo teníamos todo bajo control. La revisión mostró tres pólizas con una cobertura casi idéntica. Con calma me explicó qué se mantiene y qué se elimina.",
        name: "Andrea Keller & Familie",
        meta: ["Profesora, 42 · Winterthur", "Cliente desde 2023"],
        saved: "CHF 3’180",
        savedLbl: "ahorrados al año",
      },
      {
        quote:
          "Con mi primer empleo a tiempo completo: ni idea de 3a ni de ETF. En 90 minutos me lo explicó todo. Hoy ahorro de forma estructurada. Y entiendo para qué.",
        name: "Tobias Schmid",
        meta: ["UX Engineer, 29 · Zürich", "Cliente desde 2024"],
        saved: "+CHF 9’600",
        savedLbl: "patrimonio al año",
      },
      {
        quote:
          "Antes de la jubilación, el miedo a pasar algo por alto. El informe fue honesto, también allí donde estamos bien posicionados. Eso genera la confianza que echábamos de menos en el banco.",
        name: "Heinz & Mira Hofmann",
        meta: ["Arquitecto y enfermera, 58/56 · Bern", "Cliente desde 2022"],
        saved: "CHF 41’200",
        savedLbl: "impuestos ahorrados (compra de PK)",
      },
    ],
  },

  faq: {
    kicker: "Preguntas frecuentes",
    head: {
      pre: "Lo que debería ",
      em: "saber aún",
      post: " antes de la primera consulta.",
    },
    qLabel: "P",
    sidebar: {
      pre: "Si su pregunta no aparece, escríbame. ",
      em: "Respondo personalmente,",
      post: " normalmente el mismo día.",
    },
    emailLabel: "Contacto directo por correo electrónico",
    items: [
      {
        q: "¿Cuánto cuesta la asesoría?",
        a: "La primera consulta es gratuita. Las soluciones se financian a través de los proveedores, por lo general sin honorarios directos. Los análisis encargados por separado se acuerdan previamente por escrito.",
      },
      {
        q: "¿Dónde se realiza la asesoría?",
        a: "En la oficina de Bernstrasse 162 en Zollikofen, en su domicilio o por videollamada. Usted elige lo que mejor le convenga.",
      },
      {
        q: "¿Qué seguros reviso?",
        a: "Caja de enfermedad, responsabilidad civil, seguro del hogar, vida y vida riesgo, incapacidad laboral y profesional, vehículo, protección jurídica, caja de pensiones. En el caso de autónomos, además BVG, UVG y subsidio diario por enfermedad.",
      },
      {
        q: "¿Cuánto dura una asesoría?",
        a: "Desde la primera consulta hasta la recomendación: 4–6 semanas. La implementación, otras 4–12 semanas, según el contrato. Informe de estado en cualquier momento.",
      },
      {
        q: "¿Quién ve mis datos?",
        a: "Confidenciales, utilizados únicamente para la asesoría. Tratamiento conforme a la Ley suiza de protección de datos. Si lo desea, eliminación tras finalizar el mandato, confirmada por escrito.",
      },
    ],
  },

  contact: {
    kicker: "Contacto",
    head: {
      pre: "Hablemos. ",
      em: "45 minutos,",
      post: " sin compromiso.",
    },
    lead: "Cada año acepto solo un número limitado de nuevos mandatos, para que cada asesoría reciba la profundidad que merece.",
    signatureRole: "Asesor financiero personal",
    meta: {
      locationLabel: "Ubicación",
      locationExtra: "o en su domicilio",
      phoneLabel: "Teléfono",
      emailLabel: "Correo electrónico",
      hoursLabel: "Horario de atención",
      hoursLine1: "Lu–Vi · 09:00–18:00",
      hoursLine2: "Sa con cita previa",
    },
    form: {
      title: "Solicitar primera consulta",
      ref: "F · 2026-04",
      nameLabel: "Nombre y apellidos",
      namePlaceholder: "Nombre y apellido",
      yearLabel: "Año de nacimiento (opt.)",
      yearPlaceholder: "AAAA",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "name@example.com",
      phoneLabel: "Teléfono (opt.)",
      topicLabel: "¿De qué se trata?",
      topicOptions: [
        { value: "vers", label: "Revisión de seguros" },
        { value: "vorsorge", label: "Pilar 3a y previsión" },
        { value: "sparen", label: "Ahorro y presupuesto" },
        { value: "etf", label: "Crecimiento del patrimonio / ETF" },
        { value: "komplett", label: "Análisis financiero completo" },
        { value: "other", label: "Otra cosa" },
      ],
      whenLabel: "Cita deseada",
      whenOptions: [
        { value: "diese", label: "Esta semana" },
        { value: "naechste", label: "La próxima semana" },
        { value: "24w", label: "En las próximas 2–4 semanas" },
        { value: "flex", label: "Flexible" },
      ],
      msgLabel: "Mensaje (opt.)",
      msgPlaceholder: "Una breve descripción de su situación, si lo desea.",
      privacy: "Datos alojados en Suiza · sin cesión a terceros",
      submit: "Enviar solicitud",
      sent: "Muchas gracias, me pondré en contacto con usted.",
    },
  },

  footer: {
    tagline:
      "Asesoría financiera personal en Zollikofen. Cita en la oficina o en su domicilio.",
    sublineItems: ["Asesoría personal", "Zollikofen"],
    orientationLabel: "Orientación",
    contactLabel: "Contacto",
    phoneLabel: "Teléfono",
    mailLabel: "Correo",
    hoursLine1: "Lu–Vi · 09–18 h",
    hoursLine2: "Sa con cita previa",
    bookAppointment: "Reservar cita",
    impressum: "Aviso legal",
    datenschutz: "Protección de datos",
  },

  impressum: {
    kicker: "Aviso legal",
    titlePre: "Quién está detrás de esta ",
    titleEm: "página.",
    updated: "Actualizado: mayo de 2026",
    provider: {
      title: "Proveedor",
      lines: [
        "Amin Barraza, asesor financiero personal",
        "Bernstrasse 162",
        "3052 Zollikofen",
        "Suiza",
      ],
      phoneLabel: "Teléfono:",
      emailLabel: "Correo electrónico:",
    },
    activity: {
      title: "Actividad profesional",
      body: "La asesoría financiera descrita en este sitio web se presta en el marco de una actividad como asesor afiliado de Swiss Life Select Schweiz AG, agencia general de Zollikofen. La intermediación de productos de seguros y de previsión se tramita a través de Swiss Life Select Schweiz AG, inscrita como intermediaria de seguros no vinculada en el registro de la Autoridad Federal de Supervisión de los Mercados Financieros FINMA.",
    },
    supervision: {
      title: "Supervisión y registro",
      body: [
        "Intermediación de seguros: Eidgenössische Finanzmarktaufsicht FINMA, Laupenstrasse 27, 3003 Bern.",
        "Responsabilidad civil profesional: cobertura vigente a través de Swiss Life Select Schweiz AG.",
      ],
    },
    responsibility: {
      title: "Responsabilidad del contenido",
      body: "Responsable del contenido en el sentido de la identificación del proveedor suizo y de las disposiciones pertinentes de la Ley Federal suiza contra la competencia desleal (UWG) es Amin Barraza, con la dirección indicada arriba.",
    },
    liabilityContent: {
      title: "Responsabilidad por los contenidos",
      body: "Los contenidos de este sitio web se elaboran con el máximo cuidado y se revisan de forma continua. No obstante, no puede garantizarse la exactitud, integridad y actualidad de todos los contenidos. Toda la información sirve de orientación general y no sustituye a un asesoramiento individual. Las declaraciones vinculantes solo se derivan de una conversación personal y de la documentación escrita.",
    },
    liabilityLinks: {
      title: "Responsabilidad por los enlaces",
      body: "Este sitio web puede contener referencias a sitios web de terceros. Dichas páginas enlazadas quedan fuera del ámbito de influencia del proveedor. El proveedor respectivo es el único responsable de los contenidos, la disponibilidad y la protección de datos de esas páginas de terceros.",
    },
    copyright: {
      title: "Derechos de autor",
      body: "Los textos, imágenes, gráficos y la apariencia de diseño de este sitio web están protegidos por derechos de autor. La reproducción, modificación, distribución o cualquier forma de explotación fuera de los límites de los derechos de autor requiere el consentimiento por escrito del proveedor.",
    },
    law: {
      title: "Derecho aplicable",
      body: "A la relación entre el proveedor y las usuarias y usuarios de este sitio web se aplica, en la medida en que sea admisible, exclusivamente el derecho suizo. El fuero competente es, en la medida en que sea admisible, Bern.",
    },
  },

  datenschutz: {
    kicker: "Protección de datos",
    titlePre: "Cómo trato sus ",
    titleEm: "datos.",
    updated: "Actualizado: mayo de 2026",
    summary: {
      title: "En resumen",
      body: "Sus datos le pertenecen. Solo recopilo lo necesario para una asesoría seria, los almaceno en Suiza, no cedo nada a terceros y los elimino en cuanto los plazos legales de conservación lo permiten.",
    },
    controller: {
      title: "Responsable del tratamiento",
      address: "Amin Barraza, Bernstrasse 162, 3052 Zollikofen, Suiza.",
      emailLabel: "Correo electrónico:",
      body2:
        "Para los tratamientos que se realizan en el marco de la actividad de intermediación a través de Swiss Life Select Schweiz AG, se aplica además la política de privacidad de Swiss Life Select Schweiz AG.",
    },
    legalBasis: {
      title: "Bases jurídicas aplicables",
      body: "El tratamiento de sus datos personales se rige por la Ley suiza de protección de datos revisada (revDSG). Para las personas con residencia en el Espacio Económico Europeo se aplica además el Reglamento General de Protección de Datos (RGPD), en la medida en que se abra su ámbito de aplicación material.",
    },
    dataTypes: {
      title: "Qué datos trato",
      intro: "Trato exclusivamente los siguientes tipos de datos:",
      items: [
        {
          strong: "Datos de contacto",
          rest: " que usted comunica en el formulario o por correo electrónico: nombre, correo electrónico y, opcionalmente, teléfono y año de nacimiento.",
        },
        {
          strong: "Solicitud",
          rest: ", es decir, su selección en el formulario, así como las posibles indicaciones en texto libre sobre su situación.",
        },
        {
          strong: "Datos de asesoría",
          rest: " que surgen durante el mandato: datos de ingresos, previsión, seguros y patrimonio. Estos solo los registro si usted los facilita activamente.",
        },
        {
          strong: "Datos técnicos",
          rest: " que el proveedor de hosting procesa automáticamente al acceder a la página: dirección IP, tipo de navegador, momento del acceso, recurso solicitado.",
        },
      ],
    },
    purposes: {
      title: "Finalidades del tratamiento",
      body: "Sus datos se utilizan exclusivamente para responder a su consulta, concertar una primera consulta, llevar a cabo un eventual mandato de asesoría, así como para cumplir las obligaciones legales de conservación y documentación.",
    },
    sharing: {
      title: "Cesión a terceros",
      body: [
        "Una cesión a terceros solo se produce si usted ha dado su consentimiento, si es necesaria para el cumplimiento del contrato, por ejemplo para obtener una oferta de una entidad de seguros o de previsión, o si existe una obligación legal.",
        "Los encargados externos del tratamiento (por ejemplo, hosting, correo electrónico) están obligados contractualmente a cumplir la protección de datos y tratan los datos exclusivamente siguiendo instrucciones.",
      ],
    },
    hosting: {
      title: "Hosting y ubicación de los datos",
      body: "Este sitio web se opera en un centro de datos situado en Suiza o en el Espacio Económico Europeo. Al acceder se tratan archivos de registro del servidor para garantizar el funcionamiento y la seguridad de la página. Estos registros se anonimizan o eliminan a más tardar a los 90 días.",
    },
    cookies: {
      title: "Cookies y seguimiento",
      body: "Este sitio web no utiliza cookies de marketing ni de seguimiento y no integra herramientas de análisis de terceros. Solo se tratan datos técnicamente necesarios, sin que con ello se cree un perfil de uso.",
    },
    retention: {
      title: "Plazo de conservación",
      body: "Los datos de consultas de contacto que no conducen a ningún mandato los elimino a más tardar doce meses después de la última comunicación. Los datos de asesoría y de mandato se conservan durante los plazos legales de conservación, por lo general diez años, y después se eliminan de forma segura.",
    },
    rights: {
      title: "Sus derechos",
      intro: "Usted tiene derecho a",
      items: [
        "obtener información sobre los datos tratados acerca de su persona,",
        "rectificar datos incorrectos,",
        "solicitar la eliminación o el bloqueo de sus datos, siempre que no exista una obligación legal de conservación,",
        "oponerse a un tratamiento,",
        "revocar en cualquier momento un consentimiento otorgado, con efecto para el futuro.",
      ],
      outro:
        "Basta con una breve comunicación por correo electrónico. Además, tiene derecho a presentar una reclamación ante la autoridad de supervisión competente, en Suiza ante el Comisario Federal de Protección de Datos y Transparencia (EDÖB).",
    },
    security: {
      title: "Seguridad",
      body: "La transmisión del sitio web se realiza de forma cifrada mediante TLS. Si lo desea, intercambio la documentación de asesoría sensible a través de un portal protegido con contraseña, no por correo electrónico sin cifrar.",
    },
    changes: {
      title: "Modificaciones",
      body: "Esta política de privacidad puede adaptarse cuando cambien las condiciones jurídicas o técnicas. En cada caso es determinante la versión publicada en el momento del tratamiento de los datos.",
    },
  },
};
