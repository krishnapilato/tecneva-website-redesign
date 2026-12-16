// Site copy. Italian is the original tecneva.it text, nearly unchanged (typos fixed, shouting caps lowered);
// English is a faithful translation. New lines (claim, founders, network) were approved in the brief.

export type Lang = 'it' | 'en';

export const contacts = {
  sales: 'sales@tecneva.it',
  jobs: 'jobs@tecneva.it',
  info: 'info@tecneva.it',
  phone: '+39 0321 463 896',
  phoneHref: '+390321463896',
  fax: '+39 0321 050 224',
  pec: 'tecnevasrl@messaggipec.it',
  vat: '02105140038',
  sdi: 'QCNN53Y',
  rea: 'NO-215772',
  brochure: 'https://www.tecneva.it/prodotti/BrochureIsaflow.pdf',
  isarflow: 'https://isarflow.de/',
  linkedin: 'https://it.linkedin.com/company/tecneva-s.r.l.',
};

// Open positions as published on the original site (kept at the client's request).
export const positions = [
  { place: { it: 'Milano', en: 'Milan' }, code: 'MI', roles: ['Java Junior Developer', 'Java/J2EE Developer', 'SW Embedded C Developer', 'Senior Tester TLC', 'Network Administrator'] },
  { place: { it: 'Milano o Torino', en: 'Milan or Turin' }, code: 'TO', roles: ['C Embedded Developer', '.Net/C# Developer'] },
];

const it = {
  lang: 'it',
  meta: {
    title: 'Tecneva | Consulenza informatica e sviluppo software a Novara',
    description:
      'Tecneva è una società di consulenza informatica di Novara, dal 2007: consulenza Time & Material e soluzioni software chiavi in mano in ambito TLC, bancario ed enterprise.',
  },
  nav: {
    stations: {
      benvenuto: 'Benvenuto',
      'chi-siamo': 'Chi siamo',
      missione: 'Missione',
      servizi: 'Servizi',
      rete: 'La rete',
      prodotti: 'Prodotti e partner',
      'lavora-con-noi': 'Lavora con noi',
      contatti: 'Contatti',
    },
    cta: 'Contattaci',
    switchLabel: 'English',
    switchShort: 'EN',
    skip: 'Vai ai contenuti',
    railLabel: 'Percorso della pagina',
  },
  hero: {
    title: 'Ogni progetto trova le sue persone.',
    second: 'Ogni persona, il suo progetto.',
    meta: 'Software Development & Consulting. Novara, dal 2007.',
  },
  about: {
    title: 'La nostra passione al vostro servizio.',
    founders: 'Fondata nel 2007 da Matteo Cardano e Sergio Spanio.',
    p1: "Siamo una società nata dall'esperienza ventennale dei soci nello sviluppo di soluzioni software complesse e articolate nel cuore della Silicon Valley e in Italia, in società leader nel mondo come Cisco, Oracle, Vodafone.",
    p2: 'Offriamo competenza, entusiasmo e qualità con consulenze Time & Material e con progetti chiavi in mano, con la garanzia di ottenere risultati eccellenti.',
    p3: 'Garanzia che basiamo sulla nostra capacità di selezionare e motivare i migliori consulenti e di gestire con efficienza e qualità i progetti, con metodologie acquisite sviluppando sia soluzioni di prodotto che servizi software per società di livello mondiale.',
    words: ['Silicon Valley', 'Cisco', 'Oracle', 'Vodafone', 'Italia'],
  },
  mission: {
    title: 'Le parole non hanno valore se non messe in pratica.',
    transparency: {
      title: 'Trasparenza ed integrità',
      p: 'Se non abbiamo le risorse tecniche o di tempo per fare il progetto che ci chiedete, o non abbiamo i consulenti con le competenze di cui avete bisogno, sarete subito informati e vi aiuteremo a trovare una soluzione alternativa assieme ai nostri partner.',
      promises: [
        'Non forniamo consulenti inadatti alle esigenze dei nostri clienti.',
        'Non prospettiamo costi e tempi non realizzabili per i progetti chiavi in mano al solo fine di aggiudicarci la commessa.',
      ],
    },
    enthusiasm: {
      title: 'Entusiasmo e competenza',
      p: 'La selezione e lo sviluppo della carriera dei nostri dipendenti e collaboratori si basano su tecniche acquisite e sviluppate nelle società software leader nel mondo, e sono implementate con meticolosità, pazienza e rigorosità per garantire persone entusiaste e competenti. Questo ci permette di avere un bassissimo turn-over, a vantaggio della continuità e della qualità delle nostre consulenze e della manutenzione dei progetti che realizziamo per i nostri clienti.',
    },
    statement: {
      title: 'La nostra missione è semplice e chiara.',
      items: [
        'Soddisfare il cliente fornendo consulenti e soluzioni software di qualità assoluta a costi ragionevoli e competitivi, con trasparenza, integrità, entusiasmo e competenza.',
        'Offrire ai propri dipendenti la possibilità di sviluppare la propria carriera sul piano professionale ed economico, incentivando lo sviluppo continuo delle proprie competenze con corsi di apprendimento e aggiornamento periodici.',
      ],
    },
  },
  services: {
    portal: 'Servizi',
    title: 'La soddisfazione dei nostri clienti è il nostro obiettivo principale.',
    domains: ['TLC', 'Bancario', 'Enterprise', 'Java/J2EE', '.Net', 'Embedded Linux', 'SAP PM, PS, MM', 'ABAP', 'NetFlow', 'Alfresco', 'SharePoint', 'Q-DM'],
    turnkey: {
      title: 'Le soluzioni software chiavi in mano',
      ps: [
        'TECNEVA fornisce soluzioni software chiavi in mano a partire dai requisiti funzionali del cliente negli ambiti TLC, bancario ed enterprise, valendosi della nostra esperienza decennale nello sviluppo di soluzioni software complesse. Siamo in grado di gestire tutto il processo di sviluppo, testing, certificazione, rilascio, supporto e manutenzione di applicazioni su piattaforme Java/J2EE, .Net, Embedded (Linux, custom).',
        'Dal 2008 TECNEVA ha costituito una Business Unit su SAP con competenze focalizzate nei moduli PM, PS e MM. Inoltre forniamo servizi di customizzazione e personalizzazione tramite sviluppi ABAP ed integrazione con sistemi esterni.',
        'TECNEVA fornisce soluzioni di monitoring e pianificazione della rete non invasive (NetFlow) basate sul prodotto Isarflow, e soluzioni di CMS e DMS basate su Alfresco, SharePoint e Q-DM.',
      ],
    },
    tm: {
      title: 'La consulenza T&M',
      p1: 'Lavoriamo a stretto contatto con le esigenze dei nostri clienti, grandi società di consulenza che ci permettono di partecipare a grandi progetti nazionali ed internazionali offrendo le nostre competenze specifiche.',
      p2: 'Il nostro know-how ci consente di proporci come partner qualificati ed efficienti per la fornitura di consulenza in modalità Time & Material, sui seguenti profili:',
      profiles: [
        'Project Management',
        'Analisi, sviluppo e manutenzione di software e firmware',
        'Quality Assurance e System Testing',
        'Network, System & DB Administration',
      ],
    },
  },
  network: {
    title: 'Grandi progetti nazionali ed internazionali.',
    p: 'Una rete che parte da Novara, dove siamo nati nel 2007, e arriva ai progetti dei nostri clienti.',
    places: {
      novara: 'Novara',
      novaraNote: 'Sede legale e operativa',
      milano: 'Milano',
      torino: 'Torino',
      valley: 'Silicon Valley',
      valleyNote: "Dove è nata l'esperienza dei soci",
    },
  },
  products: {
    title: 'Isarflow. Pianificazione e controllo della rete.',
    lead: "Tecneva è distributore esclusivo per l'Italia di Isarflow, una soluzione che sfrutta le potenzialità di NetFlow, protocollo presente in tutti i router sul mercato, e permette di effettuare analisi dei flussi di traffico della rete IP in maniera non invasiva per:",
    uses: [
      'Ricerca delle cause di possibili malfunzionamenti',
      'Pianificazione di rete',
      'Verifica della qualità della rete (ritardi, perdite di pacchetti, ecc.)',
      'Controllo attivo della sicurezza della rete',
      "Attribuzione automatica dei costi dell'uso della rete ai differenti gruppi di utenti",
    ],
    roi: "Con la garanzia di un ritorno sull'investimento molto rapido.",
    links: { sales: 'Informazioni commerciali', brochure: 'Brochure del prodotto (PDF)', site: 'Sito di Isarflow' },
    diagram: { routers: 'Router', flows: 'Flussi NetFlow', collector: 'Isarflow', insight: 'Analisi' },
    partnersTitle: 'Tecneva & Partners',
    partnersLead:
      'I nostri partner completano la nostra offerta con prodotti software di qualità e consulenti esperti nelle loro specialità, per la realizzazione di progetti complessi ed articolati con soluzioni avanzate, apportando esperienza, professionalità e... passione.',
    partners: [
      {
        name: 'IsarNet',
        url: 'https://www.isarnet.de/',
        p: "Società specializzata nella fornitura di prodotti per il monitoring e l'analisi di network per Enterprise & Telco. IsarNet si avvale di uno staff tecnico di altissimo livello che comprende oltre 30 specialisti CCIE e 3 CCDE, di cui uno a livello mondiale.",
      },
      {
        name: 'Ectera Sistemi',
        url: 'https://www.ectera.it/',
        p: 'Società fornitrice di prodotti embedded con decennale esperienza nello sviluppo di firmware e BSP per sistemi operativi Real Time. Ectera collabora con WindRiver per la fornitura di corsi e consulenze su VxWorks.',
      },
    ],
  },
  careers: {
    title: "Cogliete l'opportunità!",
    invite: [
      'Se siete appassionati di software, firmware o networking, stiamo cercando persone come voi.',
      'Se siete professionisti che si divertono a progettare, sviluppare soluzioni software e firmware o ad analizzare e proporre architetture di rete,',
      'offriamo non solo un posto di lavoro che vi darà soddisfazioni, ma una carriera che vi permetterà di crescere continuamente.',
    ],
    p1: 'Lavorare in TECNEVA significa far parte di una società attenta allo sviluppo professionale ed economico dei propri collaboratori, di una società che è cosciente che il proprio valore è costituito dalle proprie risorse umane. Una società il cui management chiede molto, ma nulla che non chieda a se stesso.',
    p2: 'Per questi motivi TECNEVA ha preparato dei percorsi per la carriera tecnica e commerciale dei propri dipendenti.',
    reqTitle: 'Se la nostra proposta ti sembra interessante, verifica se hai i requisiti necessari per lavorare con noi:',
    reqs: [
      'Passione per lo sviluppo e/o il testing software. Desiderio di rimanere aggiornati sulle nuove tecnologie.',
      'Disponibilità e flessibilità personale: viaggi, posizioni ricoperte dal cliente, orari.',
      'Entusiasmo nella realizzazione (sviluppo e/o test) di progetti e soluzioni, indipendentemente dalla tecnologia usata, dal ruolo ricoperto e dalla capacità dei colleghi o del team di lavoro.',
      'Condividere pienamente la nostra missione aziendale: soddisfare il cliente!',
    ],
    openTitle: 'Posizioni aperte',
    workplace: 'Luogo di lavoro',
    apply: 'Candidati',
    spontaneous:
      "Se pensi di avere le caratteristiche per far parte del nostro team e non ci sono posizioni aperte adeguate al tuo profilo, inviaci comunque il tuo CV, mettendo nell'oggetto dell'email: developer o tester, ambiente Java, .Net o Embedded, anzianità professionale, luogo di lavoro desiderato. Esempio: Developer Java/J2EE (3 anni) - Milano.",
    spontaneousSubject: 'Candidatura spontanea',
    careerTitle: 'Una carriera in TECNEVA',
    career: [
      'Una carriera in TECNEVA è il percorso professionale che una persona compie per acquisire competenze ed esperienze che le permettano progressivamente di ricoprire ruoli e posizioni aziendali di maggiore responsabilità e di maggiore valore per i nostri clienti.',
      'Questi percorsi sono affiancati da review periodiche semestrali (ed annuali per posizione e stipendio), che permettono ai nostri dipendenti di sapere chiaramente in ogni momento cosa la società si aspetta da loro per raggiungere il loro prossimo traguardo, ed essere costantemente aiutati e guidati nella loro crescita professionale.',
      'Nelle review si concordano gli obiettivi di soddisfazione del cliente, di crescita tecnica e di qualità ed efficienza del lavoro svolto, si stabiliscono i corsi formativi e le tecnologie da imparare o da approfondire, e viene dato un feedback chiaro sul raggiungimento o meno degli obiettivi passati, concordando un piano per migliorare gli eventuali punti deboli.',
    ],
    careerAsk: 'Chiedi informazioni dettagliate sui percorsi di carriera scrivendo a',
  },
  contact: {
    title: 'Contattaci',
    lead: 'Per un progetto, una consulenza o il prossimo passo della tua carriera.',
    doors: [
      { who: 'Per un progetto o una consulenza', key: 'sales' },
      { who: 'Per lavorare con noi', key: 'jobs' },
      { who: 'Per informazioni', key: 'info' },
    ],
    phoneLabel: 'Telefono',
    hqTitle: 'Sede legale e operativa',
    hq: ['Via Monte San Gabriele 14/E', '28100 Novara (NO)'],
    adminTitle: 'Sede amministrativa',
    admin: ['Via dei Mille 5/b', '28070 Garbagna Novarese (NO)'],
    company: 'TECNEVA S.r.l.',
    legal: { vat: 'P.IVA/C.F.', sdi: 'Codice destinatario', rea: 'REA', pec: 'PEC', fax: 'Fax' },
  },
};

export type Copy = typeof it;

const en: Copy = {
  lang: 'en',
  meta: {
    title: 'Tecneva | IT consulting and software development in Novara, Italy',
    description:
      'Tecneva is an IT consulting company based in Novara, Italy, since 2007: Time & Material consulting and turnkey software solutions for telecom, banking and enterprise.',
  },
  nav: {
    stations: {
      benvenuto: 'Welcome',
      'chi-siamo': 'About us',
      missione: 'Mission',
      servizi: 'Services',
      rete: 'Our network',
      prodotti: 'Products and partners',
      'lavora-con-noi': 'Careers',
      contatti: 'Contact',
    },
    cta: 'Contact us',
    switchLabel: 'Italiano',
    switchShort: 'IT',
    skip: 'Skip to content',
    railLabel: 'Page route',
  },
  hero: {
    title: 'Every project finds its people.',
    second: 'Every person finds their project.',
    meta: 'Software Development & Consulting. Novara, Italy, since 2007.',
  },
  about: {
    title: 'Our passion at your service.',
    founders: 'Founded in 2007 by Matteo Cardano and Sergio Spanio.',
    p1: "We are a company born from our partners' twenty years of experience developing complex, sophisticated software solutions in the heart of Silicon Valley and in Italy, at world-leading companies such as Cisco, Oracle and Vodafone.",
    p2: 'We offer competence, enthusiasm and quality through Time & Material consulting and turnkey projects, with the guarantee of excellent results.',
    p3: 'A guarantee built on our ability to select and motivate the best consultants, and to manage projects efficiently and to a high standard, with methods learned developing both products and software services for world-class companies.',
    words: ['Silicon Valley', 'Cisco', 'Oracle', 'Vodafone', 'Italy'],
  },
  mission: {
    title: 'Words have no value unless they are put into practice.',
    transparency: {
      title: 'Transparency and integrity',
      p: "If we don't have the technical resources or the time for the project you are asking for, or we don't have consultants with the skills you need, you will be told straight away, and we will help you find an alternative solution together with our partners.",
      promises: [
        "We don't provide consultants who are unfit for our clients' needs.",
        "We don't promise unrealistic costs and timelines for turnkey projects just to win the contract.",
      ],
    },
    enthusiasm: {
      title: 'Enthusiasm and competence',
      p: "Hiring and career development for our employees and collaborators are based on techniques learned and refined at the world's leading software companies, applied with care, patience and rigour to ensure enthusiastic, competent people. This gives us a very low turnover, which benefits the continuity and quality of our consulting and the maintenance of the projects we build for our clients.",
    },
    statement: {
      title: 'Our mission is simple and clear.',
      items: [
        'To satisfy our clients by providing consultants and software solutions of the highest quality at reasonable, competitive costs, with transparency, integrity, enthusiasm and competence.',
        'To give our employees the opportunity to grow their careers, professionally and financially, by encouraging the continuous development of their skills with regular training and refresher courses.',
      ],
    },
  },
  services: {
    portal: 'Services',
    title: 'Our clients’ satisfaction is our main goal.',
    domains: ['Telecom', 'Banking', 'Enterprise', 'Java/J2EE', '.Net', 'Embedded Linux', 'SAP PM, PS, MM', 'ABAP', 'NetFlow', 'Alfresco', 'SharePoint', 'Q-DM'],
    turnkey: {
      title: 'Turnkey software solutions',
      ps: [
        "TECNEVA delivers turnkey software solutions starting from the client's functional requirements in telecom, banking and enterprise, drawing on our decade of experience developing complex software. We can manage the entire process of development, testing, certification, release, support and maintenance of applications on Java/J2EE, .Net and Embedded (Linux, custom) platforms.",
        'Since 2008 TECNEVA has had a SAP Business Unit focused on the PM, PS and MM modules. We also provide customisation services through ABAP development and integration with external systems.',
        'TECNEVA provides non-invasive network monitoring and planning solutions (NetFlow) based on the Isarflow product, and CMS and DMS solutions based on Alfresco, SharePoint and Q-DM.',
      ],
    },
    tm: {
      title: 'T&M consulting',
      p1: 'We work closely with the needs of our clients, large consulting firms that allow us to take part in major national and international projects, contributing our specific expertise.',
      p2: 'Our know-how lets us act as a qualified, efficient partner for Time & Material consulting in the following profiles:',
      profiles: [
        'Project Management',
        'Software and firmware analysis, development and maintenance',
        'Quality Assurance and System Testing',
        'Network, System & DB Administration',
      ],
    },
  },
  network: {
    title: 'Major national and international projects.',
    p: 'A network that starts in Novara, where we were founded in 2007, and reaches our clients’ projects.',
    places: {
      novara: 'Novara',
      novaraNote: 'Registered and operating office',
      milano: 'Milan',
      torino: 'Turin',
      valley: 'Silicon Valley',
      valleyNote: "Where our partners' experience began",
    },
  },
  products: {
    title: 'Isarflow. Network planning and control.',
    lead: 'Tecneva is the exclusive distributor in Italy of Isarflow, a solution that builds on NetFlow, a protocol available on every router on the market, to analyse IP network traffic flows non-invasively for:',
    uses: [
      'Finding the causes of malfunctions',
      'Network planning',
      'Checking network quality (delays, packet loss, etc.)',
      'Active network security control',
      'Automatic allocation of network usage costs to different user groups',
    ],
    roi: 'With the guarantee of a very fast return on investment.',
    links: { sales: 'Sales enquiries', brochure: 'Product brochure (PDF, Italian)', site: 'Isarflow website' },
    diagram: { routers: 'Routers', flows: 'NetFlow data', collector: 'Isarflow', insight: 'Analysis' },
    partnersTitle: 'Tecneva & Partners',
    partnersLead:
      'Our partners complete our offer with quality software products and consultants who are experts in their fields, to deliver complex, sophisticated projects with advanced solutions, bringing experience, professionalism and... passion.',
    partners: [
      {
        name: 'IsarNet',
        url: 'https://www.isarnet.de/',
        p: 'A company specialised in network monitoring and analysis products for Enterprise & Telco. IsarNet relies on a top-level technical staff of more than 30 CCIE specialists and 3 CCDEs, one of them at world level.',
      },
      {
        name: 'Ectera Sistemi',
        url: 'https://www.ectera.it/',
        p: 'A supplier of embedded products with ten years of experience developing firmware and BSPs for real-time operating systems. Ectera works with WindRiver to provide VxWorks training and consulting.',
      },
    ],
  },
  careers: {
    title: 'Seize the opportunity!',
    invite: [
      'If you are passionate about software, firmware or networking, we are looking for people like you.',
      'If you are a professional who enjoys designing and developing software and firmware, or analysing and proposing network architectures,',
      'we offer not just a job that will satisfy you, but a career that will keep you growing.',
    ],
    p1: 'Working at TECNEVA means being part of a company that cares about the professional and financial growth of its people, a company that knows its value lies in its human resources. A company whose management asks a lot, but nothing it does not ask of itself.',
    p2: 'That is why TECNEVA has designed technical and commercial career paths for its employees.',
    reqTitle: 'If our offer sounds interesting, check whether you have what it takes to work with us:',
    reqs: [
      'A passion for software development and/or testing, and the wish to keep up with new technologies.',
      'Personal availability and flexibility: travel, on-site roles at clients, working hours.',
      'Enthusiasm for building (developing and/or testing) projects and solutions, whatever the technology, the role, or the abilities of colleagues and team.',
      'Fully sharing our company mission: satisfying the client!',
    ],
    openTitle: 'Open positions',
    workplace: 'Workplace',
    apply: 'Apply',
    spontaneous:
      "If you think you have what it takes to join our team and there are no open positions that fit your profile, send us your CV anyway, with this in the email subject: developer or tester, Java, .Net or Embedded environment, years of experience, preferred workplace. Example: Java/J2EE Developer (3 years) - Milan.",
    spontaneousSubject: 'Open application',
    careerTitle: 'A career at TECNEVA',
    career: [
      'A career at TECNEVA is the professional path a person follows to gain the skills and experience that progressively let them take on roles and positions of greater responsibility and greater value to our clients.',
      'These paths come with half-yearly reviews (and yearly ones for position and salary), so our employees always know clearly what the company expects of them to reach their next milestone, and are constantly helped and guided in their professional growth.',
      'In the reviews we agree goals for client satisfaction, technical growth, and quality and efficiency of work; we set the training courses and the technologies to learn or deepen; and we give clear feedback on whether past goals were met, agreeing a plan to improve any weak points.',
    ],
    careerAsk: 'For detailed information on career paths, write to',
  },
  contact: {
    title: 'Contact us',
    lead: 'For a project, a consultancy, or the next step in your career.',
    doors: [
      { who: 'For a project or consultancy', key: 'sales' },
      { who: 'To work with us', key: 'jobs' },
      { who: 'For information', key: 'info' },
    ],
    phoneLabel: 'Phone',
    hqTitle: 'Registered and operating office',
    hq: ['Via Monte San Gabriele 14/E', '28100 Novara (NO), Italy'],
    adminTitle: 'Administrative office',
    admin: ['Via dei Mille 5/b', '28070 Garbagna Novarese (NO), Italy'],
    company: 'TECNEVA S.r.l.',
    legal: { vat: 'VAT/Tax ID', sdi: 'SDI code', rea: 'REA', pec: 'Certified email (PEC)', fax: 'Fax' },
  },
};

export const copy: Record<Lang, Copy> = { it, en };
