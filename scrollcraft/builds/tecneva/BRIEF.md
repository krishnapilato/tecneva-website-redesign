# BRIEF: Tecneva, sito scroll-craft

Intervista del 16 dicembre 2026. Le risposte sono riportate testualmente; le decisioni di progetto sono marcate come tali.
Brief aziendale completo: https://claude.ai/artifact/MKS15RBykFhKBSUGY2nafS

## Le risposte

**0. Riferimento.** "il sito di riferimento a cui ispirarci per la profondità, l'effetto lenis e l'effetto di scroll è: https://wlt.design/"
Cosa ne prendiamo (analisi del 16/12): smooth scroll Lenis + GSAP ScrollTrigger; la camera che avanza dentro una scena; il "portale" sagomato che si allarga fino a diventare la scena successiva; parole enormi che scorrono di lato. Non ne prendiamo la scena 3D (Three.js + modelli GLTF), il preloader né la cornice arrotondata: non vogliamo un clone.

**1. Atmosfera.** "accogliente, professionale, elegante, coerente e flessibile."

**2. Percorso.** "il visitatore è idealmente o colui che cerca lavoro o il cliente che cerca un'agenzia di consulenza IT, entrambi dovrebbero vedere subito l'accoglienza e la professionalità, i servizi, claim, mission, ecc che offre l'azienda"

**3. Energia.** "deve essere intenso quando si apre e inizia il percorso e durante il percorso, calmandosi via via arrivando all'esposizione dei contatti e le informazioni utili che devono essere chiare e visibili"

**4. Emozione e momento da ricordare.** "il visitatore deve ricordare l'opportunità di realizzare e ottenere le proprie necessità, che sia un sito o un servizio fatto bene senza pensieri o che sia un lavoro stabile, flessibile e a cuor leggero"

**5. Ciò che nessun sito fa.** "offre qualcosa di concreto, l'azienda ha una realtà solida, consulenti piazzati in giro per tutta italia"
Verifica (16/12): Registro Imprese via aziende.it conferma attività dal 2007, 20 dipendenti nel 2025, sede a Novara; le vecchie posizioni aperte indicano Milano e Torino; LinkedIn mostra persone e sedi solo dopo il login. **La presenza dei consulenti in tutta Italia non è verificabile da fonti pubbliche**: la mappa accende solo i luoghi verificati e ha un elenco di città da completare con il cliente.

**6. Gamma estetica.** "editoriale e premium-minimal, senza nulla togliere agli effetti visivi catchy"

**7. Mondo.** "un unico mondo con scene distinte, deve passare l'idea che la rete di lavoro sia ampia stabile e collegata, ma su diversi settori."

**8. Materiali.** "riprendi il logo dal sito tecneva.it e i primary color. Per avere una foto dei founder cercali su LinkedIn"
Esito: logo PNG 255×50 dal sito; colori dal CSS originale: arancio `#FF6600` (11 occorrenze), grigi `#6C6C6C` e `#959595`. Foto dei soci: LinkedIn le mostra solo dopo il login e vanno comunque usate con il loro consenso; il sito nomina i soci senza ritratti finché non arrivano le foto. Niente chiave kie.ai né ffmpeg: nessuna foto generata, nessun video.

**9. Cosa deve credere il visitatore.** "\"siamo presenti per le vostre necessità\" cambia questa frase per non ricadere in banalità e gia visto"
Riscrittura (decisione di progetto), una frase che parla a entrambi i pubblici:
> **Ogni progetto trova le sue persone. Ogni persona, il suo progetto.**
> EN: *Every project finds its people. Every person finds their project.*

**10. Azione.** "contattaci, affinché funzioni sia per clienti che per possibili candidati, senza form di inserimento dati"
Etichetta unica: **Contattaci** / **Contact us**. Porta a due indirizzi diretti (sales@ per i clienti, jobs@ per i candidati), più info@ e telefono. Nessun form.

**11. Contenuti.** a) nomi dei soci: sì. b) togliere Quintetto e Jusan: sì. c) posizioni aperte: "lasciale". d) Isarflow: "non lo so, lascialo". e) "aggiungiamo la lingua inglese".
Testi: quelli del sito originale, quasi invariati (refusi corretti, maiuscolo urlato portato in minuscolo). Tolto il link a Monster: risponde 403.

## Struttura (decisione di progetto)

**Grammatica: "Rete a stazioni"** (nuova). Un unico mondo, la rete, sta fisso sotto tutta la pagina: una costellazione di punti e collegamenti in profondità. Il percorso è una linea con stazioni: in alcune il visitatore è *dentro* la rete (accoglienza, origine, la rete, contatti), in altre una pagina editoriale su carta scorre sopra il mondo e lo copre. Tra le stazioni ci sono stacchi netti, non dissolvenze.
- **Navigazione:** una linea verticale a sinistra con le fermate. Si può cliccare; la fermata attuale è arancio e la linea si "riempie" fino a lì. Sopra, una barra con logo, lingua e "Contattaci".
- **Hero:** posizione d'arrivo dentro la rete. I punti scorrono davanti e dietro il titolo.
- **Chiusura:** la camera arriva su Novara, il nodo da cui parte tutto; i contatti stanno accanto al nodo e restano fermi.
- **Vieta:** contatori di sezione, card identiche in griglia, testo centrato ovunque, dissolvenze di colore continue, cue "scroll", glow e testo sfumato.

Perché non le altre otto. Il *filmic one-shot* è un volo unico senza pagine da leggere, e qui il testo è tanto e reale. Il *continuous world* vieta qualsiasi sezione, ma posizioni aperte e contatti devono essere leggibili come documento. Il *chaptered editorial* da solo non ha il mondo-rete che chiedi. Lo *split stage* serve per un confronto a due lati che qui non c'è. *Live surface*, *typographic poster*, *gallery* e *rhythmic cutlist* non sono adatti a un'azienda di consulenza che deve sembrare solida e calma.

**Mondo visivo:** disegno tecnico di rete (mondo 8, non fotografico), carta grigio chiaro `#ECEEF0` alternata a grafite `#121417`. Accento unico arancio Tecneva, in due tonalità dello stesso tono: `#FF6600` sul fondo scuro e per le campiture, `#B34400` per il testo su carta. Font: Archivo (display, larghezza variabile) + Geist (testo).

**Signature move: la costellazione diventa l'Italia.** Gli stessi punti che volano attorno al visitatore dall'apertura si fermano, si ricompongono nella mappa a punti dell'Italia, e Novara si accende con i collegamenti verso i luoghi dove Tecneva lavora.

**Frase da raccontare:** "È il sito dove la rete di punti che ti vola intorno si ricompone nella forma dell'Italia e da Novara si accendono i collegamenti."

## Curva delle emozioni

1. **Meraviglia accogliente:** la rete si muove attorno a te, i punti passano davanti e dietro il titolo.
2. **Fiducia:** Silicon Valley, Cisco, Oracle, Vodafone scorrono di lato e i soci vengono nominati.
3. **Sollievo:** le frasi oneste ("non forniamo consulenti inadatti") si scoprono come una tendina.
4. **Slancio:** una finestra si apre nella rete e diventa la pagina dei servizi; gli ambiti scorrono.
5. *(silenzio)* Il fondo scuro torna quasi vuoto per un tratto breve: è il respiro prima del picco.
6. **Stupore che diventa appartenenza: PICCO.** La costellazione si ricompone nell'Italia e Novara si accende.
7. **Solidità:** lo schema del flusso di rete di Isarflow si disegna da solo; i partner vengono nominati.
8. **Leggerezza:** fondo arancio, "Cogliete l'opportunità!", le posizioni aperte, il percorso di carriera.
9. **Calma risolta:** la camera arriva su Novara, i contatti sono chiari e restano fermi.

**Picco:** atto 6 ("la rete"), circa 300vh, lo span più lungo della pagina, preceduto dal silenzio.
**Silenzio d'autore:** atto 5, circa 50vh di fondo scuro con pochi punti. Non è scroll morto.

## Partitura

| Atto | Sentimento | Dispositivo | Perché questo |
|---|---|---|---|
| 1 Benvenuto | meraviglia | profondità: 5 piani (griglia, punti lontani, hub, titolo, punti vicini) + dolly della camera, sticky 200vh | il titolo tra i piani dà la profondità chiesta da wlt.design |
| 2 Chi siamo | fiducia | pan: parole enormi che scorrono di lato | lo scorrere laterale fa sentire il percorso dei soci |
| 3 Missione | sollievo | reveal: tendina `clip-path` sulle frasi | scoprire una frase onesta è un cambio di stato |
| 4 Servizi | slancio | portale: finestra arrotondata che si allarga fino a pieno schermo, poi contenuti su carta | la tecnica di wlt.design, usata una sola volta |
| 5 Silenzio | quiete | niente: fondo scuro | il picco ha bisogno di un "prima" |
| 6 La rete | stupore → appartenenza | morph della costellazione in mappa + accensione dei nodi, sticky 300vh | signature move, lo span più lungo |
| 7 Prodotti e partner | solidità | disegno: schema SVG tracciato da `stroke-dashoffset` | il prodotto è analisi di rete: lo mostra il disegno tecnico |
| 8 Lavora con noi | leggerezza | colonna sticky + lista che scorre, fondo arancio | un taglio netto di colore porta energia nuova |
| 9 Contatti | calma | settle: zoom su Novara, poi fermo | la pagina arriva in un posto e lì resta |

Famiglie di dispositivi: profondità, pan, reveal, portale, morph, disegno, sticky, settle (8; nessuna ripetuta in atti adiacenti; zero video).
Lunghezza: circa 16 altezze schermo su 9 atti, fuori dalla fascia 6-7 atti a 13,6-13,8 altezze schermo.

## Gate delle impronte

Il registro è vuoto (prima build in questo workspace): nessuna riga da superare. La riga di questa build va aggiunta a `scrollcraft/FINGERPRINTS.md` alla consegna.

## Implementazione (decisione di progetto)

Il sito vive nel progetto Astro del repo (stack fissato in CLAUDE.md: Astro, Tailwind, GSAP, Lenis), non nel motore `scrollcraft.js`: stesso metodo, strumenti dello stack scelto. Il mondo è un canvas 2D con proiezione prospettica fatta a mano (niente WebGL). Con "riduci movimento" attivo: niente Lenis, niente sticky lunghi, mappa dell'Italia statica e completa.

## Verifica e feel check (2026-12-16)

Scrollato nel browser integrato a 1440×900 e 375×812, piu "riduci movimento" simulato. Una parola per atto, scritta prima di riaprire la curva:

| Atto | Previsto | Provato al primo passaggio | Dopo la correzione |
|---|---|---|---|
| 1 Benvenuto | Meraviglia accogliente | Immersione | invariato |
| 2 Chi siamo | Fiducia | Disturbo: linee della rete sopra il testo | Fiducia (velatura solo dietro il testo) |
| 3 Missione | Sollievo | Chiarezza | invariato |
| 4 Servizi | Slancio | Slancio (portale "erv" che diventa "Servizi") | invariato |
| 5 Silenzio | Attesa | Attesa | invariato |
| 6 La rete (picco) | Stupore, poi appartenenza | Caos: a meta trasformazione i collegamenti si allungavano su tutto lo schermo | Stupore: la nuvola converge pulita, i collegamenti nascono solo a punti atterrati |
| 7 Prodotti | Solidita | Solidita | invariato |
| 8 Lavora con noi | Leggerezza | Energia (fondo arancio pieno) | lasciato: e energia leggera, non peso |
| 9 Contatti | Calma risolta | Arrivo (desktop); confusione su mobile, mappa sotto le email | Arrivo anche su mobile: la camera arriva su Novara prima che salga la scheda |

Il picco ha lo spazio maggiore (330vh, contro 230vh del hero) ed e preceduto dalla scena piu quieta (silenzio, 55vh).
