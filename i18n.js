const translations = {
  es: {
    nav: {
      about: "About",
      works: "Works",
      downloadCV: "Descargar CV",
    },
    about: {
      heading: "About",
      p1: "Diseño sistemas para contextos de alta complejidad operativa: plataformas internas, flujos de datos densos, procesos que involucran múltiples equipos y roles. Me muevo con igual comodidad en la estrategia y en el detalle de interfaz, y trabajo cerca de producto y desarrollo desde la definición del problema hasta el handoff.",
      p2: "Mi medida de éxito es cuando el diseño cambia genuinamente la forma en que las personas trabajan o se relacionan con un sistema.",
    },
    works: {
      heading: "Works",
    },
    cases: [
      {
        id: "mkr",
        eyebrow: "Blink · MKR",
        title: "Plataforma AdTech para campañas a escala",
        year: "2023",
        intro: "Diseñé MKR, una plataforma AdTech para automatizar la producción de display ads de alto volumen, reduciendo tiempos, errores y complejidad operativa a la edición de un set mínimo de variables. MKR fue desarrollada en Blink.la para escalar campañas de marketing digital sin depender de la edición manual de cada pieza. A partir de conversaciones con clientes y del análisis del mercado, detectamos una oportunidad clara: crear un sistema basado en templates que permitiera generar grandes volúmenes de variaciones manteniendo consistencia visual y control creativo.",
        sections: [
          {
            heading: "Problema",
            body: "La producción de campañas requiere generar múltiples piezas en distintos tamaños y variaciones, lo que implica repetir tareas manuales (textos, imágenes, layouts), aumentando tiempos y errores. Las herramientas existentes ofrecían soluciones parciales, con poca flexibilidad o dentro de ecosistemas cerrados.",
          },
          {
            heading: "Solución",
            body: "En conjunto con desarrollo, definí un workflow de Figma a HTML basado en slots y variables, permitiendo transformar diseños en templates dinámicos listos para escalar. Definí un modelo de overrides en cascada para modificar variables globales y propagar cambios automáticamente a todas las piezas. Diseñé un sistema de animación basado en parámetros y orden de elementos, eliminando la necesidad de manejar timelines complejos.",
          },
          {
            heading: "Impacto",
            body: "Reduje la complejidad operativa en la producción de campañas. Permití generar múltiples variaciones desde un único template. Habilité escalabilidad manteniendo consistencia visual y control creativo. En un caso concreto, un solo template automatizado generó 380 piezas en un día, un proceso que con el workflow tradicional llevaba entre 1 y 2 semanas. Más allá del número: el sistema habilitó escalar campañas manteniendo control creativo y consistencia visual, sin depender del tamaño del equipo.",
          },
        ],
      },
      {
        id: "blink-content",
        eyebrow: "Blink · Content Studio",
        title: "Plataforma de gestión de producciones audiovisuales",
        year: "2022–2024",
        intro: "Content Studio es una plataforma propietaria para gestionar producciones audiovisuales end to end (operación, finanzas y equipos). Las producciones involucraban múltiples áreas, vendors y datos financieros gestionados de forma manual o en herramientas dispersas, generando fricción, demoras, errores y poca visibilidad. Trabajé en la evolución del producto durante dos años, definiendo junto a las áreas qué procesos debían sistematizarse y diseñando soluciones para centralizar la operación y la información financiera en un único sistema.",
        sections: [
          {
            heading: "Research",
            body: "Trabajé sobre el backlog de producto e hice entrevistas con usuarios internos de producción, operaciones y finanzas para profundizar en los problemas detectados. Las entrevistas revelaron un patrón claro: la información existía, pero estaba fragmentada. Nadie tenía visibilidad completa del estado real de una producción; la gestión financiera, la coordinación de equipos y el seguimiento de cada proyecto se manejaban de forma manual o dispersa en herramientas externas.",
          },
          {
            heading: "Funcionalidades principales",
            body: "Dashboards de producción que permitían visualizar el estado general de cada proyecto. Dashboards financieros integrando budgets, invoices, costos y revenue por producción. Mejora de los flujos de carga de invoices y documentación de vendors, reduciendo procesos manuales. Herramientas de booking y asignación de equipos, integrando crews, roles y disponibilidad de creativos dentro del flujo de producción. Sistemas de seguimiento de costos, vinculando decisiones operativas con su impacto en el plan financiero de cada proyecto.",
          },
          {
            heading: "Resultados",
            body: "Mayor visibilidad financiera: los dashboards centralizaron budgets, invoices y costos en un único sistema, mejorando la transparencia sobre el estado económico de cada producción y el seguimiento de forecast y revenue en tiempo real. Menos errores operativos: la sistematización de invoices y onboarding de vendors redujo errores administrativos y evitó demoras por documentación incompleta o incorrecta. Mejor uso del equipo interno: la visibilidad sobre disponibilidad de creativos internos permitió planificar mejor las producciones, reducir la dependencia y el costo de vendors externos y evitar sobreasignación.",
          },
        ],
      },
      {
        id: "blink-vendor",
        eyebrow: "Blink · Vendor Portal",
        title: "Portal de onboarding autónomo para vendors",
        year: "2023",
        intro: "Blink necesitaba simplificar el proceso de incorporación de proveedores, fotógrafos y colaboradores externos a su plataforma de gestión. El sistema debía recopilar información personal, fiscal y bancaria para generar contratos y habilitar pagos, permitiendo que los vendors completaran el proceso de forma autónoma.",
        sections: [
          {
            heading: "Desafío",
            body: "El proceso debía adaptarse a distintos tipos de usuarios: proveedores independientes, miembros de empresas y representantes legales, cada uno con distintos requisitos legales, documentación y estructuras de pago. A esto se sumaba un volumen de onboarding que podía variar entre 5 y 30 proveedores por semana, gestionado por un equipo de operaciones pequeño y con alta carga de trabajo. Documentación incompleta o demorada había causado retrasos reales en producciones: si algún involucrado no tenía los papeles firmados, todo el proyecto se frenaba.",
          },
          {
            heading: "Solución",
            body: "Diseñé un flujo de onboarding guiado por etapas que identifica el tipo de cuenta al inicio y adapta dinámicamente los formularios según el perfil del usuario: independiente, empresa o representante legal. El proceso incorpora validaciones para datos sensibles y genera el contrato automáticamente para firma digital.",
          },
          {
            heading: "Resultado",
            body: "El onboarding pasó de ser una tarea operativa a un flujo autoservicio, eliminando la intervención manual y permitiendo escalar el proceso sin fricción, independientemente del volumen semanal. Esto le dio al proceso la capacidad de escalar con el crecimiento del negocio sin necesidad de sumar carga operativa.",
          },
        ],
      },
      {
        id: "remax",
        eyebrow: "Kambrica · Remax",
        title: "Workflow de asignación de leads inmobiliarios",
        year: "2021",
        intro: "Diseñé un workflow para centralizar las consultas y organizar el flujo de leads entre el equipo central, las oficinas y los agentes de la red. El proceso existente era totalmente manual: en la oficina central se revisaban los emails entrantes y los leads se asignaban de forma discrecional. Esto generaba errores de asignación, consultas sin asignar y una falta de visibilidad sobre el seguimiento de cada oportunidad. El objetivo fue optimizar la asignación de leads y permitir visualizar el estado de cada consulta, facilitando el seguimiento por parte de las oficinas y los agentes responsables.",
        sections: [
          {
            heading: "Solución",
            body: "Tras las primeras entrevistas con el cliente, realicé un mapeo del proceso, identificando las etapas, las personas involucradas y los distintos estados desde la recepción de la consulta hasta su asignación. A partir de ese análisis propuse un nuevo workflow integrado a la plataforma existente. Desarrollé un prototipo funcional que fue testeado con oficinas y agentes de la red, con resultados satisfactorios que validaron el flujo propuesto.",
          },
          {
            heading: "Resultado",
            body: "El sistema organiza los ingresos mediante estados claros del proceso (recibido, asignado, contactado, captado, rechazado) y permite asignarlos a oficinas y agentes, priorizar consultas cercanas a vencer y registrar el historial de cada lead. Dado que el cliente necesitaba tomar acción de forma inmediata, propuse un roadmap en tres etapas con el handoff correspondiente para cada una, permitiendo una transición gradual de un workflow manual a uno automatizado.",
          },
        ],
      },
      {
        id: "movistar-login",
        eyebrow: "Kambrica · Movistar",
        title: "Registro y login unificado",
        year: "2020",
        intro: "El objetivo fue resolver problemas en el proceso de registro tanto en Mi Movistar como en Movistar Play, con el fin de mejorar la conversión y la satisfacción de los usuarios en ambos productos. Uno de los principales desafíos era que Movistar ofrecía distintos métodos de acceso: mediante usuario y contraseña o número de línea, lo que generaba flujos de login complejos, superpuestos y difíciles de comprender para los usuarios. Trabajé en la simplificación del workflow y en la optimización del contenido de las pantallas para mejorar la claridad del proceso y reducir la fricción en el ingreso. Desarrollé un prototipo funcional que fue testeado con usuarios, obteniendo resultados satisfactorios y validando las mejoras propuestas.",
        sections: [],
      },
      {
        id: "movistar-ficha",
        eyebrow: "Kambrica · Movistar",
        title: "Optimización de la ficha de producto",
        year: "2020",
        intro: "Optimicé la ficha de producto dentro del flujo de compra de celulares de Movistar. El objetivo fue identificar fricciones en el proceso y mejorar la comprensión de la oferta, alineando la experiencia de compra con el modelo comercial del producto. Realicé pruebas con usuarios en Tienda Movistar para detectar problemas de usabilidad y comprensión a lo largo del flujo completo, desde la navegación en la tienda hasta el checkout.",
        sections: [
          {
            heading: "Proceso",
            body: "A partir de las pruebas identifiqué distintos puntos de fricción, especialmente en la selección de color del equipo, las opciones de pago, los rótulos de interfaz y funcionalidades como \"Ingresá tu número y te llamamos\". En lugar de rediseñar el flujo completo, trabajé en una optimización iterativa del proceso existente, aplicando mejoras puntuales en las pantallas que dificultaban la comprensión o generaban dudas en los usuarios. El trabajo incluyó el rediseño UI de la ficha de producto a nivel de detalle (pixel-perfect), la definición de grillas y la normalización de tamaños de componentes y elementos de interfaz. También coordiné con los responsables de imagen institucional y producto, generando referencias visuales precisas para su implementación por parte del equipo de desarrollo.",
          },
        ],
      },
      {
        id: "ypf",
        eyebrow: "Kambrica · YPF",
        title: "Gestión de incidentes críticos para YPF",
        year: "2021",
        intro: "Participé en el rediseño de una plataforma de gestión de incidentes medioambientales junto al equipo de YPF, abarcando desde las definiciones iniciales de arquitectura de información hasta la definición de la UI. Creé wireframes y mockups, definiendo una estructura que priorizara la escalabilidad del sistema. Diseñé la interfaz y desarrollé componentes pixel perfect en Figma y HTML. Además, coordiné la implementación junto al equipo de YPF, actuando como nexo entre el cliente y la agencia.",
        sections: [],
      },
      {
        id: "bid",
        eyebrow: "Kambrica · BID",
        title: "Visualización de proyectos y timelines complejos",
        year: "2021",
        intro: "Trabajé en el diseño de la interfaz de una plataforma de gestión de tareas, enfocada en la visualización de información compleja: timelines y diagramas de Gantt. Exploré distintas propuestas y diseñé estos componentes, evaluando alternativas de visualización y comportamiento, y adaptándolos a la interfaz. Los alineé con los procesos previamente analizados, priorizando claridad de la información y facilidad de uso.",
        sections: [],
      },
      {
        id: "zurich",
        eyebrow: "Kambrica · Zurich",
        title: "Sección de inversiones rediseñada para Zurich",
        year: "2020",
        intro: "Diseñamos la sección de inversiones de Zurich con el objetivo de mejorar la comprensión de la oferta y facilitar la toma de decisiones de los usuarios. A partir de los insights obtenidos en pruebas con usuarios, traduje wireframes de baja fidelidad a diseños pixel perfect, asegurando consistencia visual, alineación con el branding y claridad en la experiencia. Además, diseñé la versión mobile completa y desarrollé el Front End.",
        sections: [],
      },
    ],
    nextCase: "Siguiente caso →",
    footer: {
      email: "roman@romanpaparella.com",
      linkedin: "linkedin.com/in/romanpaparella",
      copy: "© 2025 Román Paparella",
      confidential: "El contenido de este portfolio, incluyendo capturas de pantalla, flujos, datos y nombres de clientes, es confidencial. Está destinado exclusivamente a procesos de evaluación profesional y no puede ser reproducido, compartido ni utilizado sin autorización expresa.",
    },
  },

  en: {
    nav: {
      about: "About",
      works: "Works",
      downloadCV: "Download CV",
    },
    about: {
      heading: "About",
      p1: "I design systems for high operational complexity contexts: internal platforms, dense data flows, processes involving multiple teams and roles. I'm equally comfortable working at the strategy level and in interface detail, and I work closely with product and engineering from problem definition through handoff.",
      p2: "My measure of success is when design genuinely changes how people work or how they relate to a system.",
    },
    works: {
      heading: "Works",
    },
    cases: [
      {
        id: "mkr",
        eyebrow: "Blink · MKR",
        title: "AdTech platform for campaigns at scale",
        year: "2023",
        intro: "I designed MKR, an AdTech platform to automate high-volume display ad production, reducing time, errors, and operational complexity to the editing of a minimal set of variables. MKR was developed at Blink.la to scale digital marketing campaigns without relying on manual edits for every single asset. Through client conversations and market analysis, we identified a clear opportunity: build a template-based system that could generate large volumes of variations while maintaining visual consistency and creative control.",
        sections: [
          {
            heading: "Problem",
            body: "Campaign production requires generating multiple assets in different sizes and variations, which means repeating manual tasks (copy, images, layouts) that increase both time and errors. Existing tools offered partial solutions with limited flexibility or within closed ecosystems.",
          },
          {
            heading: "Solution",
            body: "Working with engineering, I defined a Figma-to-HTML workflow based on slots and variables, enabling designs to become dynamic templates ready to scale. I defined a cascading override model to modify global variables and automatically propagate changes across all assets. I designed an animation system based on parameters and element order, eliminating the need to manage complex timelines.",
          },
          {
            heading: "Impact",
            body: "Reduced operational complexity in campaign production. Enabled generating multiple variations from a single template. Unlocked scalability while maintaining visual consistency and creative control. In one concrete case, a single automated template generated 328 assets in one day, a process that previously took 1 to 2 weeks with the traditional workflow. Beyond the number: the system enabled campaigns to scale while keeping creative control and visual consistency, independent of team size.",
          },
        ],
      },
      {
        id: "blink-content",
        eyebrow: "Blink · Content Studio",
        title: "Audiovisual production management platform",
        year: "2022–2024",
        intro: "Content Studio is a proprietary platform to manage audiovisual productions end to end (operations, finances, and teams). Productions involved multiple departments, vendors, and financial data managed manually or across scattered tools, creating friction, delays, errors, and poor visibility. I worked on the product's evolution for two years, defining alongside each department which processes needed to be systematized and designing solutions to centralize operational and financial information in a single system.",
        sections: [
          {
            heading: "Research",
            body: "I worked through the product backlog and ran interviews with internal users across production, operations, and finance to dig deeper into the detected problems. The interviews revealed a clear pattern: the information existed, but it was fragmented. Nobody had full visibility into the real status of a production. Financial management, team coordination, and project tracking were all handled manually or spread across external tools.",
          },
          {
            heading: "Key features",
            body: "Production dashboards giving teams a clear view of each project's overall status. Financial dashboards integrating budgets, invoices, costs, and revenue per production. Improved invoice upload and vendor documentation flows, reducing manual processes. Booking and team assignment tools integrating crew, roles, and creative availability within the production flow. Cost tracking systems linking operational decisions to their financial impact on each project.",
          },
          {
            heading: "Results",
            body: "Greater financial visibility: dashboards centralized budgets, invoices, and costs in one system, improving transparency around each production's financial health and enabling real-time forecast and revenue tracking. Fewer operational errors: integrating invoice and vendor onboarding into a unified workflow reduced admin mistakes and avoided delays from incomplete or incorrect documentation. Better use of the internal team: visibility into internal creative availability enabled better production planning, reduced dependency on external vendors, and avoided over-allocation.",
          },
        ],
      },
      {
        id: "blink-vendor",
        eyebrow: "Blink · Vendor Portal",
        title: "Autonomous onboarding portal for vendors",
        year: "2023",
        intro: "Blink needed to simplify the onboarding process for suppliers, photographers, and external collaborators into their management platform. The system had to collect personal, tax, and banking information to generate contracts and enable payments, letting vendors complete the process entirely on their own.",
        sections: [
          {
            heading: "Challenge",
            body: "The process had to adapt to different user types: independent contractors, company members, and legal representatives, each with different legal requirements, documentation, and payment structures. On top of that, onboarding volume could vary between 5 and 30 vendors per week, managed by a small, high-load operations team. Incomplete or delayed documentation had caused real production delays. If any party didn't have signed paperwork, the entire project stalled.",
          },
          {
            heading: "Solution",
            body: "I designed a step-by-step guided onboarding flow that identifies the account type upfront and dynamically adapts forms based on the user profile: independent contractor, company, or legal representative. The process includes validation for sensitive data and automatically generates the contract for digital signature.",
          },
          {
            heading: "Result",
            body: "Onboarding went from being an operational task to a self-service flow, eliminating manual intervention and enabling the process to scale without friction, regardless of weekly volume. This gave the process the capacity to grow with the business without adding operational overhead.",
          },
        ],
      },
      {
        id: "remax",
        eyebrow: "Kambrica · Remax",
        title: "Real estate lead assignment workflow",
        year: "2021",
        intro: "I designed a workflow to centralize inquiries and organize the lead flow between the central team, offices, and agents across the network. The existing process was entirely manual. The central office reviewed incoming emails and assigned leads at their own discretion, leading to assignment errors, unassigned inquiries, and poor visibility into follow-up on each opportunity. The goal was to optimize lead assignment and enable tracking of each inquiry's status.",
        sections: [
          {
            heading: "Solution",
            body: "After initial client interviews, I mapped the process, identifying stages, stakeholders, and the different states from inquiry receipt to assignment. From that analysis, I proposed a new workflow integrated into the existing platform. I built a functional prototype that was tested with offices and agents across the network, with satisfying results that validated the proposed flow.",
          },
          {
            heading: "Result",
            body: "The system organizes incoming leads through clear process states (received, assigned, contacted, captured, rejected), allows assignment to offices and agents, prioritizes inquiries close to expiring, and logs each lead's history. Since the client needed to take action immediately, I proposed a three-stage roadmap allowing a gradual transition from manual to automated workflow.",
          },
        ],
      },
      {
        id: "movistar-login",
        eyebrow: "Kambrica · Movistar",
        title: "Unified registration and login",
        year: "2020",
        intro: "The goal was to fix issues in the registration process across both Mi Movistar and Movistar Play, to improve conversion and user satisfaction on both products. One of the main challenges was that Movistar offered different access methods: username/password or phone number, creating overlapping, complex login flows that users found hard to follow. I worked on simplifying the workflow and optimizing screen content to improve clarity and reduce friction at login. I built a functional prototype that was tested with users, with satisfying results that validated the proposed improvements.",
        sections: [],
      },
      {
        id: "movistar-ficha",
        eyebrow: "Kambrica · Movistar",
        title: "Product page optimization",
        year: "2020",
        intro: "I optimized the product page within Movistar's phone purchase flow. The goal was to identify friction points in the process and improve comprehension of the offer, aligning the purchase experience with the product's commercial model. I ran usability tests with users at Tienda Movistar to detect comprehension and usability issues across the full flow, from store browsing through checkout.",
        sections: [
          {
            heading: "Process",
            body: "From those tests, I identified multiple friction points, particularly around color selection, payment options, interface labels, and features like \"Enter your number and we'll call you.\" Instead of redesigning the entire flow, I worked on iterative optimization of the existing process, applying targeted improvements to the screens that were creating confusion or hesitation for users. The work included a pixel-perfect UI redesign of the product page, grid definition, and normalization of component and interface element sizes. I also coordinated with the brand and product teams, generating precise visual specs for the dev team to implement.",
          },
        ],
      },
      {
        id: "ypf",
        eyebrow: "Kambrica · YPF",
        title: "Critical incident management platform",
        year: "2021",
        intro: "I participated in the redesign of an environmental incident management platform alongside the YPF team, covering everything from initial information architecture to UI definition. I created wireframes and mockups, defining a structure that prioritized system scalability. I designed the interface and built pixel-perfect components in Figma and HTML. I also coordinated implementation with the YPF team, acting as the bridge between the client and the agency.",
        sections: [],
      },
      {
        id: "bid",
        eyebrow: "Kambrica · BID",
        title: "Complex project and timeline visualization",
        year: "2021",
        intro: "I worked on the interface design of a task management platform focused on visualizing complex information: timelines and Gantt charts. I explored multiple proposals and designed these components, evaluating visualization and behavior alternatives and adapting them to the interface. I aligned them with previously analyzed processes, prioritizing information clarity and ease of use.",
        sections: [],
      },
      {
        id: "zurich",
        eyebrow: "Kambrica · Zurich",
        title: "Redesigned investment section for Zurich",
        year: "2020",
        intro: "We redesigned Zurich's investments section with the goal of improving offer comprehension and making it easier for users to make decisions. Using insights from user testing, I translated low-fidelity wireframes into pixel-perfect designs, ensuring visual consistency, brand alignment, and clarity of experience. I also designed the full mobile version and developed the front end.",
        sections: [],
      },
    ],
    nextCase: "Next case study →",
    footer: {
      email: "roman@romanpaparella.com",
      linkedin: "linkedin.com/in/romanpaparella",
      copy: "© 2025 Román Paparella",
      confidential: "The content of this portfolio, including screenshots, flows, data, and client names, is confidential. It is intended exclusively for professional evaluation purposes and may not be reproduced, shared, or used without express authorization.",
    },
  },
};

// Cover images and case study images per case id
const caseImages = {
  mkr: {
    menuLabel: "Blink · MKR",
    cover: "assets/MKR/MKR - Canvas.png",
    images: [
      "assets/MKR/MKR - Google sheet.png",
      "assets/MKR/MKR - Collections (1200x1200).png",
      "assets/MKR/MKR - Canvas.png",
    ],
  },
  "blink-content": {
    menuLabel: "Blink · Content Studio",
    cover: "assets/CS - Content studio/CS - Productions.png",
    images: [
      "assets/CS - Content studio/CS - Interviews.png",
      "assets/CS - Content studio/CS - Interviews 2.png",
      "assets/CS - Content studio/CS - Financial dashboard (long).png",
      "assets/CS - Content studio/CS - Financial dashboard (short).png",
      "assets/CS - Content studio/CS - Financial report.png",
      "assets/CS - Content studio/CS - Productions.png",
    ],
  },
  "blink-vendor": {
    menuLabel: "Blink · Vendor Portal",
    cover: "assets/Vendor portal/Vendor portal 01.png",
    images: [
      "assets/Vendor portal/Vendor portal - Reserach 01.png",
      "assets/Vendor portal/Vendor portal - Reserach 02.png",
      "assets/Vendor portal/Vendor portal - Reserach 03.png",
      "assets/Vendor portal/Vendor portal - Reserach 04.png",
      "assets/Vendor portal/Vendor portal 01.png",
      "assets/Vendor portal/Vendor portal 02.png",
    ],
  },
  remax: {
    menuLabel: "Kambrica · Remax",
    cover: "assets/Remax/Remax 01 - Diagrama.png",
    images: [
      "assets/Remax/Remax 01 - Diagrama.png",
      "assets/Remax/Remax 02 - Entrevistas.png",
      "assets/Remax/Remax 03 - Entrevistas.png",
      "assets/Remax/Remax 04 - Flowchart.png",
      "assets/Remax/Remax 05 - Wireframe.png",
    ],
  },
  "movistar-login": {
    menuLabel: "Movistar · Login",
    cover: "assets/Movistar - Login/Movistar - Login - Screens.png",
    images: [
      "assets/Movistar - Login/Movistar - Login - Flow chart.png",
      "assets/Movistar - Login/Movistar - Login - Foto ilustrativa mia haciendo las pruebas de usuario.png",
      "assets/Movistar - Login/Movistar - Login - Screens.png",
      "assets/Movistar - Login/Movistar - Login - Ejemplo landing.png",
    ],
  },
  "movistar-ficha": {
    menuLabel: "Movistar · Ficha de producto",
    cover: "assets/Movistar - Ficha de producto/Movistar - Optimización de la ficha de producto 01.png",
    images: [
      "assets/Movistar - Ficha de producto/Movistar - Optimización de la ficha de producto 01.png",
      "assets/Movistar - Ficha de producto/Movistar - Optimización de la ficha de producto 02.png",
      "assets/Movistar - Ficha de producto/Movistar - Optimización de la ficha de producto 03.png",
      "assets/Movistar - Ficha de producto/Movistar - Optimización de la ficha de producto 04.png",
    ],
  },
  ypf: {
    menuLabel: "Kambrica · YPF",
    cover: "assets/YPF/YPF - Desktop.png",
    images: [
      "assets/YPF/YPF - Desktop.png",
      "assets/YPF/YPF - Mobile.png",
      "assets/YPF/YPF - Design system.png",
    ],
  },
  bid: {
    menuLabel: "Kambrica · BID",
    cover: "assets/BID/BID - Gantt.png",
    images: ["assets/BID/BID - Gantt.png"],
  },
  zurich: {
    menuLabel: "Kambrica · Zurich",
    cover: "assets/Zurich/Zurich UI.png",
    images: ["assets/Zurich/Zurich UI.png"],
  },
};
