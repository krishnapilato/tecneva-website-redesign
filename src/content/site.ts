// Site copy. Built from the original tecneva.it text: same facts, re-edited so each section hands over to the next
// (Novara, the people, the promises, two ways of working, the network, Isarflow, careers, back to Novara).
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
      benvenuto: 'Novara, 2007',
      'chi-siamo': 'Chi siamo',
      missione: 'Le promesse',
      servizi: 'Come lavoriamo',
      prodotti: 'Isarflow e partner',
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
    title: 'Vent’anni di software, tra la Silicon Valley e l’Italia.',
    founders: 'Fondata nel 2007 da Matteo Cardano e Sergio Spanio.',
    p1: 'I soci hanno sviluppato per vent’anni soluzioni software complesse, nel cuore della Silicon Valley e in Italia, in società leader nel mondo come Cisco, Oracle e Vodafone.',
    p2: 'Da quell’esperienza è nata Tecneva: consulenza Time & Material e progetti chiavi in mano, con la stessa competenza e lo stesso entusiasmo.',
    p3: 'Il metodo è quello imparato lì: selezionare e motivare i consulenti migliori, e gestire i progetti con efficienza e qualità. Su questo si reggono le nostre promesse.',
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
      title: 'La nostra missione, in due punti.',
      items: [
        'Soddisfare il cliente fornendo consulenti e soluzioni software di qualità assoluta a costi ragionevoli e competitivi, con trasparenza, integrità, entusiasmo e competenza.',
        'Offrire ai propri dipendenti la possibilità di sviluppare la propria carriera sul piano professionale ed economico, incentivando lo sviluppo continuo delle proprie competenze con corsi di apprendimento e aggiornamento periodici.',
      ],
    },
  },
  services: {
    title: 'Come lavoriamo',
    lead: 'Due modi di lavorare con noi, chiavi in mano o Time & Material, e un solo obiettivo: la soddisfazione del cliente.',
    // One entry per web of the network that lights on the map; same facts as the original services page.
    items: [
      { icon: 'briefcase', title: 'Soluzioni chiavi in mano', text: 'Negli ambiti TLC, bancario ed enterprise: dai requisiti funzionali del cliente a sviluppo, testing, certificazione, rilascio, supporto e manutenzione.' },
      { icon: 'code', title: 'Java/J2EE, .Net, Embedded', text: 'Applicazioni su piattaforme Java/J2EE, .Net ed Embedded (Linux, custom).' },
      { icon: 'layers', title: 'SAP', text: 'Una Business Unit dal 2008 sui moduli PM, PS e MM, con sviluppi ABAP e integrazione con sistemi esterni.' },
      { icon: 'route', title: 'Monitoring di rete', text: 'Monitoring e pianificazione della rete non invasivi, basati su NetFlow e Isarflow.' },
      { icon: 'doc', title: 'CMS e DMS', text: 'Soluzioni basate su Alfresco, SharePoint e Q-DM.' },
      { icon: 'person', title: 'Consulenza Time & Material', text: 'Per grandi società di consulenza, su progetti nazionali e internazionali: project management, sviluppo software e firmware, QA e system testing, network, system & DB administration.' },
    ],
    done: 'Sei ambiti, una sola rete.',
  },
  network: {
    places: {
      novara: 'Novara',
      novaraNote: 'Sede legale e operativa',
      milano: 'Milano',
      torino: 'Torino',
      jobsNote: 'Posizioni aperte',
      valley: 'Silicon Valley',
      valleyNote: "Dove è nata l'esperienza dei soci",
    },
  },
  products: {
    title: 'Isarflow. Pianificazione e controllo della rete.',
    lead: 'Di reti ci occupiamo anche come prodotto: siamo distributori esclusivi per l’Italia di Isarflow. Sfrutta NetFlow, il protocollo presente in tutti i router sul mercato, per analizzare in modo non invasivo i flussi di traffico della rete IP. Serve per:',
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
      'Quando un progetto chiede competenze che non abbiamo, lo diciamo e coinvolgiamo i nostri partner: prodotti software di qualità e consulenti esperti nelle loro specialità, con esperienza, professionalità e passione.',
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
    title: 'Il prossimo progetto può essere il tuo.',
    invite: [
      'Ti appassionano software, firmware o reti?',
      'Ti piace progettare, sviluppare, o analizzare e proporre architetture di rete?',
      'Da noi trovi un lavoro che dà soddisfazione e una carriera che continua a crescere.',
    ],
    p1: 'Lavorare in Tecneva significa far parte di una società attenta alla crescita professionale ed economica dei propri collaboratori, perché sa che il suo valore sono le persone. Il management chiede molto, ma nulla che non chieda a se stesso.',
    p2: 'Per questo abbiamo preparato percorsi di carriera tecnica e commerciale per i nostri dipendenti.',
    reqTitle: 'Cosa ti chiediamo',
    reqs: [
      'Passione per lo sviluppo e/o il testing software. Desiderio di rimanere aggiornati sulle nuove tecnologie.',
      'Disponibilità e flessibilità personale: viaggi, posizioni ricoperte dal cliente, orari.',
      'Entusiasmo nella realizzazione (sviluppo e/o test) di progetti e soluzioni, indipendentemente dalla tecnologia usata, dal ruolo ricoperto e dalla capacità dei colleghi o del team di lavoro.',
      'Condividere pienamente la nostra missione: soddisfare il cliente.',
    ],
    openTitle: 'Posizioni aperte',
    workplace: 'Luogo di lavoro',
    apply: 'Candidati',
    spontaneous:
      "Se pensi di avere le caratteristiche per far parte del nostro team e non ci sono posizioni aperte adeguate al tuo profilo, inviaci comunque il tuo CV, mettendo nell'oggetto dell'email: developer o tester, ambiente Java, .Net o Embedded, anzianità professionale, luogo di lavoro desiderato. Esempio: Developer Java/J2EE (3 anni) - Milano.",
    spontaneousSubject: 'Candidatura spontanea',
    careerTitle: 'Come si cresce in Tecneva',
    career: [
      'Una carriera in Tecneva è il percorso professionale che una persona compie per acquisire competenze ed esperienze che le permettano progressivamente di ricoprire ruoli e posizioni aziendali di maggiore responsabilità e di maggiore valore per i nostri clienti.',
      'Questi percorsi sono affiancati da review periodiche semestrali (ed annuali per posizione e stipendio), che permettono ai nostri dipendenti di sapere chiaramente in ogni momento cosa la società si aspetta da loro per raggiungere il loro prossimo traguardo, ed essere costantemente aiutati e guidati nella loro crescita professionale.',
      'Nelle review si concordano gli obiettivi di soddisfazione del cliente, di crescita tecnica e di qualità ed efficienza del lavoro svolto, si stabiliscono i corsi formativi e le tecnologie da imparare o da approfondire, e viene dato un feedback chiaro sul raggiungimento o meno degli obiettivi passati, concordando un piano per migliorare gli eventuali punti deboli.',
    ],
    careerAsk: 'Chiedi informazioni dettagliate sui percorsi di carriera scrivendo a',
  },
  contact: {
    title: 'Contattaci',
    lead: 'Dove la storia è cominciata: Novara. Scrivici per un progetto, una consulenza o il prossimo passo della tua carriera.',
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
      benvenuto: 'Novara, 2007',
      'chi-siamo': 'About us',
      missione: 'Our promises',
      servizi: 'How we work',
      prodotti: 'Isarflow and partners',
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
    title: 'Twenty years of software, between Silicon Valley and Italy.',
    founders: 'Founded in 2007 by Matteo Cardano and Sergio Spanio.',
    p1: 'For twenty years our partners developed complex software solutions, in the heart of Silicon Valley and in Italy, at world-leading companies such as Cisco, Oracle and Vodafone.',
    p2: 'Tecneva grew out of that experience: Time & Material consulting and turnkey projects, with the same competence and the same enthusiasm.',
    p3: 'The method is the one learned there: select and motivate the best consultants, and manage projects efficiently and to a high standard. Our promises rest on it.',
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
      title: 'Our mission, in two points.',
      items: [
        'To satisfy our clients by providing consultants and software solutions of the highest quality at reasonable, competitive costs, with transparency, integrity, enthusiasm and competence.',
        'To give our employees the opportunity to grow their careers, professionally and financially, by encouraging the continuous development of their skills with regular training and refresher courses.',
      ],
    },
  },
  services: {
    title: 'How we work',
    lead: 'Two ways to work with us, turnkey or Time & Material, and one goal: our clients’ satisfaction.',
    items: [
      { icon: 'briefcase', title: 'Turnkey solutions', text: 'In telecom, banking and enterprise: from the client’s functional requirements to development, testing, certification, release, support and maintenance.' },
      { icon: 'code', title: 'Java/J2EE, .Net, Embedded', text: 'Applications on Java/J2EE, .Net and Embedded (Linux, custom) platforms.' },
      { icon: 'layers', title: 'SAP', text: 'A Business Unit since 2008 on the PM, PS and MM modules, with ABAP development and integration with external systems.' },
      { icon: 'route', title: 'Network monitoring', text: 'Non-invasive network monitoring and planning, based on NetFlow and Isarflow.' },
      { icon: 'doc', title: 'CMS and DMS', text: 'Solutions based on Alfresco, SharePoint and Q-DM.' },
      { icon: 'person', title: 'Time & Material consulting', text: 'For large consulting firms, on national and international projects: project management, software and firmware development, QA and system testing, network, system & DB administration.' },
    ],
    done: 'Six fields, one network.',
  },
  network: {
    places: {
      novara: 'Novara',
      novaraNote: 'Registered and operating office',
      milano: 'Milan',
      torino: 'Turin',
      jobsNote: 'Open positions',
      valley: 'Silicon Valley',
      valleyNote: "Where our partners' experience began",
    },
  },
  products: {
    title: 'Isarflow. Network planning and control.',
    lead: 'We work on networks as a product too: we are the exclusive distributor in Italy of Isarflow. It builds on NetFlow, the protocol available on every router on the market, to analyse IP network traffic flows non-invasively. It is used for:',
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
      'When a project needs skills we do not have, we say so and bring in our partners: quality software products and consultants who are experts in their fields, with experience, professionalism and passion.',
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
    title: 'The next project could be yours.',
    invite: [
      'Passionate about software, firmware or networks?',
      'Enjoy designing, developing, or analysing and proposing network architectures?',
      'With us you will find a satisfying job and a career that keeps growing.',
    ],
    p1: 'Working at Tecneva means being part of a company that cares about the professional and financial growth of its people, because it knows its value is its people. Management asks a lot, but nothing it does not ask of itself.',
    p2: 'That is why we have designed technical and commercial career paths for our employees.',
    reqTitle: 'What we ask of you',
    reqs: [
      'A passion for software development and/or testing, and the wish to keep up with new technologies.',
      'Personal availability and flexibility: travel, on-site roles at clients, working hours.',
      'Enthusiasm for building (developing and/or testing) projects and solutions, whatever the technology, the role, or the abilities of colleagues and team.',
      'Fully sharing our mission: satisfying the client.',
    ],
    openTitle: 'Open positions',
    workplace: 'Workplace',
    apply: 'Apply',
    spontaneous:
      "If you think you have what it takes to join our team and there are no open positions that fit your profile, send us your CV anyway, with this in the email subject: developer or tester, Java, .Net or Embedded environment, years of experience, preferred workplace. Example: Java/J2EE Developer (3 years) - Milan.",
    spontaneousSubject: 'Open application',
    careerTitle: 'How you grow at Tecneva',
    career: [
      'A career at Tecneva is the professional path a person follows to gain the skills and experience that progressively let them take on roles and positions of greater responsibility and greater value to our clients.',
      'These paths come with half-yearly reviews (and yearly ones for position and salary), so our employees always know clearly what the company expects of them to reach their next milestone, and are constantly helped and guided in their professional growth.',
      'In the reviews we agree goals for client satisfaction, technical growth, and quality and efficiency of work; we set the training courses and the technologies to learn or deepen; and we give clear feedback on whether past goals were met, agreeing a plan to improve any weak points.',
    ],
    careerAsk: 'For detailed information on career paths, write to',
  },
  contact: {
    title: 'Contact us',
    lead: 'Where the story began: Novara. Write to us for a project, a consultancy or the next step in your career.',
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
