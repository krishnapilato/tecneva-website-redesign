// Shared story and supporting information for both language versions.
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
  {
    place: { it: 'Milano', en: 'Milan' },
    code: 'MI',
    roles: [
      'Java Junior Developer',
      'Java/J2EE Developer',
      'SW Embedded C Developer',
      'Senior Tester TLC',
      'Network Administrator',
    ],
  },
  {
    place: { it: 'Milano o Torino', en: 'Milan or Turin' },
    code: 'TO',
    roles: ['C Embedded Developer', '.Net/C# Developer'],
  },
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
      benvenuto: 'Inizio',
      'chi-siamo': 'Chi siamo',
      missione: 'Persone e progetti',
      servizi: 'Come lavoriamo',
      prodotti: 'Isarflow e partner',
      'lavora-con-noi': 'Lavora con noi',
      contatti: 'Contatti',
    },
    cta: 'Contattaci',
    back: 'Torna all’inizio',
    close: 'Chiudi',
    switchLabel: 'English',
    switchShort: 'EN',
    skip: 'Vai ai contenuti',
    railLabel: 'Percorso della pagina',
  },
  hero: {
    title: 'Ogni progetto trova le sue persone',
    second: 'Ogni persona, il suo progetto',
    meta: 'Software Development & Consulting · Novara, dal 2007',
  },
  about: {
    title: 'Novara,',
    p1: 'Matteo Cardano e Sergio Spanio fondano Tecneva dopo vent’anni di sviluppo software tra la Silicon Valley e l’Italia, in aziende come Cisco, Oracle e Vodafone.',
    p2: 'A Novara portano una domanda che ancora oggi apre ogni progetto.',
  },
  mission: {
    title: 'Chi farà parte del team?',
    lead: 'Prima di proporre un consulente, verifichiamo insieme competenze, tempi e costi. Se ci manca qualcosa, lo diciamo subito e cerchiamo un’alternativa con i nostri partner.',
    enthusiasm: {
      title: 'Entusiasmo e competenza',
      p: 'La selezione e lo sviluppo della carriera dei nostri dipendenti e collaboratori si basano su tecniche acquisite e sviluppate nelle società software leader nel mondo, e sono implementate con meticolosità, pazienza e rigorosità per garantire persone entusiaste e competenti. Questo ci permette di avere un bassissimo turn-over, a vantaggio della continuità e della qualità delle nostre consulenze e della manutenzione dei progetti che realizziamo per i nostri clienti.',
    },
    statement: {
      title: 'Cosa promettiamo a clienti e consulenti',
      items: [
        'Soddisfare il cliente fornendo consulenti e soluzioni software di qualità assoluta a costi ragionevoli e competitivi, con trasparenza, integrità, entusiasmo e competenza.',
        'Offrire ai propri dipendenti la possibilità di sviluppare la propria carriera sul piano professionale ed economico, incentivando lo sviluppo continuo delle proprie competenze con corsi di apprendimento e aggiornamento periodici.',
      ],
    },
  },
  services: {
    title: 'Come lavoriamo',
    lead: 'Possiamo affiancare il tuo team o seguire tutto il progetto, dai requisiti alla manutenzione.',
    items: [
      {
        title: 'Consulenza Time & Material',
        text: 'Affianchiamo i team nella gestione dei progetti, nello sviluppo software e firmware, nei test e nell’amministrazione di reti, sistemi e database.',
      },
      {
        title: 'Soluzioni chiavi in mano',
        text: 'Per banche, operatori di telecomunicazioni e grandi aziende curiamo sviluppo, test, certificazione, rilascio e manutenzione.',
      },
      {
        title: 'Java/J2EE, .Net, Embedded',
        text: 'Applicazioni su piattaforme Java/J2EE, .Net ed Embedded (Linux, custom).',
      },
      {
        title: 'SAP',
        text: 'Una Business Unit dal 2008 sui moduli PM, PS e MM, con sviluppi ABAP e integrazione con sistemi esterni.',
      },
      {
        title: 'CMS e DMS',
        text: 'Soluzioni basate su Alfresco, SharePoint e Q-DM.',
      },
      {
        title: 'Monitoraggio di rete',
        text: 'Per capire dove si concentra il traffico e pianificare gli interventi, analizziamo i dati NetFlow con Isarflow.',
      },
    ],
  },
  network: {
    places: {
      novara: 'Novara',
      milano: 'Milano',
      torino: 'Torino',
    },
  },
  products: {
    title: 'Cosa rallenta la rete?',
    lead: 'Per scoprirlo usiamo Isarflow, che distribuiamo in esclusiva in Italia. Legge i flussi NetFlow dei router e mostra come si distribuisce il traffico IP, senza interferire con la rete.',
    more: 'Cosa puoi fare con Isarflow',
    uses: [
      'Ricerca delle cause di possibili malfunzionamenti',
      'Pianificazione di rete',
      'Verifica della qualità della rete (ritardi, perdite di pacchetti, ecc.)',
      'Controllo attivo della sicurezza della rete',
      "Attribuzione automatica dei costi dell'uso della rete ai differenti gruppi di utenti",
    ],
    links: {
      sales: 'Informazioni commerciali',
      brochure: 'Brochure del prodotto (PDF)',
      site: 'Sito di Isarflow',
    },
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
    title: 'Il prossimo progetto può essere il tuo',
    lead: 'A Milano e Torino cerchiamo persone che sviluppano software e firmware, testano sistemi e gestiscono reti.',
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
    careerAsk:
      'Chiedi informazioni dettagliate sui percorsi di carriera scrivendo a',
  },
  contact: {
    title: 'Parliamone',
    details: 'Sedi e dati societari',
    doors: [
      { who: 'Per un progetto o una consulenza', key: 'sales' },
      { who: 'Per lavorare con noi', key: 'jobs' },
      { who: 'Per informazioni', key: 'info' },
    ],
    phoneLabel: 'Telefono',
    copy: 'Copia',
    copied: 'Copiato',
    hqTitle: 'Sede legale e operativa',
    hq: ['Via Monte San Gabriele 14/E', '28100 Novara (NO)'],
    adminTitle: 'Sede amministrativa',
    admin: ['Via dei Mille 5/b', '28070 Garbagna Novarese (NO)'],
    company: 'TECNEVA S.r.l.',
    legal: {
      vat: 'P.IVA/C.F.',
      sdi: 'Codice destinatario',
      rea: 'REA',
      pec: 'PEC',
      fax: 'Fax',
    },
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
      benvenuto: 'Start',
      'chi-siamo': 'About us',
      missione: 'People and projects',
      servizi: 'How we work',
      prodotti: 'Isarflow and partners',
      'lavora-con-noi': 'Careers',
      contatti: 'Contact',
    },
    cta: 'Contact us',
    back: 'Back to top',
    close: 'Close',
    switchLabel: 'Italiano',
    switchShort: 'IT',
    skip: 'Skip to content',
    railLabel: 'Page route',
  },
  hero: {
    title: 'Every project finds its people',
    second: 'Every person finds their project',
    meta: 'Software Development & Consulting · Novara, Italy, since 2007',
  },
  about: {
    title: 'Novara,',
    p1: 'Matteo Cardano and Sergio Spanio founded Tecneva after twenty years developing software in Silicon Valley and Italy at companies including Cisco, Oracle and Vodafone.',
    p2: 'They brought one question back to Novara. We still ask it at the start of every project.',
  },
  mission: {
    title: 'Who will join the team?',
    lead: 'Before we recommend a consultant, we work through the skills, time and budget you need. If we fall short, we tell you straight away and look for an alternative with our partners.',
    enthusiasm: {
      title: 'Enthusiasm and competence',
      p: "Hiring and career development for our employees and collaborators are based on techniques learned and refined at the world's leading software companies, applied with care, patience and rigour to ensure enthusiastic, competent people. This gives us a very low turnover, which benefits the continuity and quality of our consulting and the maintenance of the projects we build for our clients.",
    },
    statement: {
      title: 'Our commitment to clients and consultants',
      items: [
        'To satisfy our clients by providing consultants and software solutions of the highest quality at reasonable, competitive costs, with transparency, integrity, enthusiasm and competence.',
        'To give our employees the opportunity to grow their careers, professionally and financially, by encouraging the continuous development of their skills with regular training and refresher courses.',
      ],
    },
  },
  services: {
    title: 'How we work',
    lead: 'We can join your team or take on the whole project, from requirements to maintenance.',
    items: [
      {
        title: 'Time & Material consulting',
        text: 'We support teams with project management, software and firmware development, testing, and network, system and database administration.',
      },
      {
        title: 'Turnkey solutions',
        text: 'We handle development, testing, certification, deployment and maintenance for banks, telecom operators and large businesses.',
      },
      {
        title: 'Java/J2EE, .Net, Embedded',
        text: 'Applications on Java/J2EE, .Net and Embedded (Linux, custom) platforms.',
      },
      {
        title: 'SAP',
        text: 'A Business Unit since 2008 on the PM, PS and MM modules, with ABAP development and integration with external systems.',
      },
      {
        title: 'CMS and DMS',
        text: 'Solutions based on Alfresco, SharePoint and Q-DM.',
      },
      {
        title: 'Network monitoring',
        text: 'We use Isarflow to analyse NetFlow data, see where traffic builds up and plan network changes.',
      },
    ],
  },
  network: {
    places: {
      novara: 'Novara',
      milano: 'Milan',
      torino: 'Turin',
    },
  },
  products: {
    title: 'What’s slowing down the network?',
    lead: 'To find out, we use Isarflow. We’re its exclusive distributor in Italy. It reads NetFlow records from routers to show how IP traffic moves without disrupting the network.',
    more: 'What you can do with Isarflow',
    uses: [
      'Finding the causes of malfunctions',
      'Network planning',
      'Checking network quality (delays, packet loss, etc.)',
      'Active network security control',
      'Automatic allocation of network usage costs to different user groups',
    ],
    links: {
      sales: 'Sales enquiries',
      brochure: 'Product brochure (PDF, Italian)',
      site: 'Isarflow website',
    },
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
    title: 'The next project could be yours',
    lead: 'In Milan and Turin we’re looking for people who develop software and firmware, test systems and manage networks.',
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
    apply: 'Apply',
    spontaneous:
      'If you think you have what it takes to join our team and there are no open positions that fit your profile, send us your CV anyway, with this in the email subject: developer or tester, Java, .Net or Embedded environment, years of experience, preferred workplace. Example: Java/J2EE Developer (3 years) - Milan.',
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
    title: 'Let’s talk',
    details: 'Offices and company details',
    doors: [
      { who: 'For a project or consultancy', key: 'sales' },
      { who: 'To work with us', key: 'jobs' },
      { who: 'For information', key: 'info' },
    ],
    phoneLabel: 'Phone',
    copy: 'Copy',
    copied: 'Copied',
    hqTitle: 'Registered and operating office',
    hq: ['Via Monte San Gabriele 14/E', '28100 Novara (NO), Italy'],
    adminTitle: 'Administrative office',
    admin: ['Via dei Mille 5/b', '28070 Garbagna Novarese (NO), Italy'],
    company: 'TECNEVA S.r.l.',
    legal: {
      vat: 'VAT/Tax ID',
      sdi: 'SDI code',
      rea: 'REA',
      pec: 'Certified email (PEC)',
      fax: 'Fax',
    },
  },
};

export const copy: Record<Lang, Copy> = { it, en };
