# Progetto di redesign tecneva.it

**Documento di progetto: UX, copywriting, sviluppo, SEO e consegna chiavi in mano**

| | |
|---|---|
| Committente | TECNEVA S.r.l. |
| Autori della proposta | Krishna Pilato e Filippo Manzini |
| Stato | Proposta di progetto |
| Data | 16 dicembre 2026 |
| Stack previsto | Astro, GSAP, Lenis |
| Riferimento visivo | https://wlt.design |

---

## 1. Sintesi

Il sito tecneva.it oggi presenta l'azienda, i suoi servizi e le sue posizioni aperte, ma lo fa con un impianto fermo a un'epoca precedente al mobile: layout a larghezza fissa, nessuna versione responsive, nessun percorso chiaro verso un contatto commerciale. Il redesign propone un sito nuovo, costruito con Astro, che:

- spiega in pochi secondi cosa fa Tecneva, per chi e come contattarla;
- separa in modo netto i due pubblici del sito, cioè aziende clienti e candidati;
- porta un'esperienza visiva e di movimento di livello premium, ispirata a wlt.design senza copiarla;
- punta a 100/100 in tutte e quattro le categorie Lighthouse e a Core Web Vitals nella soglia "buono";
- cura il posizionamento sui motori di ricerca in modo completo: tecnico, on-page, dati strutturati, contenuti e presenza locale;
- viene consegnato funzionante, pubblicato e documentato.

Il compenso è una **proposta** da discutere con l'azienda: 500 euro a testa, 1.000 euro totali. Non è un accordo già preso.

---

## 2. Contesto e problema

### 2.1 Chi usa il sito

Dal contenuto pubblicato oggi si ricavano due pubblici principali:

1. **Aziende e società di consulenza** che cercano un partner per progetti software chiavi in mano o per consulenza Time & Material. Il sito cita gli ambiti TLC, bancario ed enterprise, piattaforme Java/J2EE, .NET ed embedded, una Business Unit SAP attiva dal 2008, soluzioni di monitoring di rete basate su Isarflow e soluzioni CMS/DMS.
2. **Candidati** interessati a lavorare in Tecneva. La home dedica a loro un riquadro in evidenza e la pagina "lavora con noi" elenca posizioni aperte.

Un sito aziendale di questo tipo serve soprattutto a dare fiducia prima di un primo contatto: chi arriva deve capire subito se Tecneva è il partner giusto e come raggiungerla.

### 2.2 Il problema dal punto di vista dell'utente

- **Da smartphone il sito non si legge.** Manca il tag viewport e i CSS non contengono media query: su uno schermo da 390 px il testo viene tagliato a destra e il menu non è visibile (verificato con screenshot a 390x844).
- **La home non dice subito cosa offre l'azienda.** Il testo principale racconta la storia dei soci; i servizi sono solo nella pagina "servizi". Il riquadro più evidente della home è rivolto ai candidati, non ai clienti.
- **Non c'è un invito all'azione commerciale.** Nella home non esiste un pulsante o un link "Contatti". Gli indirizzi email nel footer sono scritti come testo; i link mailto di info@ e sales@ hanno un attributo href malformato (href="mailto:") e non funzionano. Solo jobs@ è collegato correttamente.
- **L'aspetto comunica poco aggiornamento.** Layout a colonne fisse da 960 px, banner fotografici con testo incorporato nell'immagine, grafica tipica dei siti di inizio anni 2010. L'header HTTP indica come ultima modifica dei file il 17 gennaio 2023.
- **Alcune informazioni sembrano datate.** La pagina "lavora con noi" rimanda agli annunci su Monster e propone un modello di candidatura via email con oggetto precompilato. Va verificato con l'azienda se posizioni e canali sono ancora validi.

### 2.3 Il problema dal punto di vista del business

Il sito è il primo contatto per clienti e candidati che cercano l'azienda online. Se da mobile è illeggibile, se non porta a un contatto e se i motori di ricerca trovano pagine senza titolo descrittivo né descrizione, l'azienda perde occasioni. Oggi queste perdite non sono misurabili, perché nel codice è presente solo il vecchio script di Google Analytics Universal, che non raccoglie più dati (vedi 3.4).

---

## 3. Analisi del sito attuale

Rilievo effettuato il 16 dicembre 2026 su https://tecneva.it e sulle pagine collegate dal menu. Sono riportati solo fatti osservati.

### 3.1 Struttura e contenuti

| Pagina | URL | Contenuto osservato |
|---|---|---|
| Home | /index.html | Presentazione della società (esperienza dei soci in Silicon Valley e in Italia, citati Cisco, Oracle, Vodafone), consulenze Time & Material e progetti chiavi in mano, riquadro "Cogliete l'opportunità!" per candidati |
| Missione | /missione/missione.html | Valori: trasparenza e integrità, entusiasmo e competenza; missione verso clienti e dipendenti |
| Servizi | /servizi/servizi.html | Soluzioni software chiavi in mano (TLC, bancario, enterprise; Java/J2EE, .NET, embedded), Business Unit SAP dal 2008 (PM, PS, MM, ABAP), monitoring di rete con Isarflow, CMS/DMS con Alfresco, SharePoint e Q-DM; consulenza T&M |
| Prodotti | /prodotti/prodotti.html | Tecneva come distributore esclusivo per l'Italia di Isarflow (analisi dei flussi NetFlow), link alla brochure PDF e a isarflow.com |
| Partners | /partners/partners.html | IsarNet, Quintetto, Jusan Network, Ectera Sistemi |
| Lavora con noi | /lavoro/lavoro.html | Cultura aziendale, requisiti, posizioni aperte a Milano e Torino, link a Monster, pagina "carriere" |

Footer comune: TECNEVA S.r.l., sede legale e operativa in Via Monte San Gabriele 14/E, 28100 Novara; sede amministrativa in Via dei Mille 5/b, 28070 Garbagna Novarese; telefono, fax, email info@, sales@ e jobs@, P.IVA e codice destinatario.

### 3.2 UX e design

- Layout a larghezza fissa di 960 px, non responsive (nessun meta viewport, nessuna media query nei tre fogli CSS).
- Nessuna pagina Contatti nel menu.
- Testo dei contenuti in grigio #959595 su bianco: il rapporto di contrasto calcolato è circa 3:1, sotto il minimo WCAG AA di 4,5:1 per il testo normale. Anche le voci di menu inattive (#ADACAC) sono sotto soglia.
- Banner di pagina con il messaggio scritto dentro l'immagine JPG (per esempio "La nostra passione al vostro servizio"), quindi non leggibile dai motori di ricerca come testo e non selezionabile.
- Il logo ha l'attributo alt vuoto.
- Nella pagina servizi compaiono refusi nel testo ("System Testing,," e "Admnistration").

### 3.3 Tecnica

- Markup XHTML 1.0 Transitional generato da ASP.NET Web Forms (è presente il campo nascosto __VIEWSTATE), con un form che racchiude l'intera pagina.
- Nessun attributo lang sull'elemento html.
- Nessuna dichiarazione di charset nel documento e nell'header Content-Type (i file sono comunque in UTF-8).
- /favicon.ico risponde 404, con errore in console.
- Le risorse statiche non hanno una durata di cache impostata (segnalato da Lighthouse).
- Il banner della home pesa circa 131 KB in JPEG; Lighthouse stima un risparmio possibile di circa 83 KB con formati e compressione moderni.
- https://tecneva.it e https://www.tecneva.it rispondono entrambi 200 con lo stesso contenuto, senza redirect da uno all'altro.
- Le richieste in HTTP semplice (http://tecneva.it, http://www.tecneva.it) non hanno ricevuto risposta dal server durante il rilievo.

### 3.4 SEO

- Titoli di pagina generici: "Tecneva.it", "Missione", "Servizi" e così via, senza descrizione dell'attività.
- Nessuna meta description, nessun canonical, nessun tag Open Graph.
- /robots.txt e /sitemap.xml rispondono 404.
- Nessun dato strutturato.
- Nel codice è presente lo script di Google Analytics classico (ga.js, account UA-7280372-7). Universal Analytics non raccoglie più dati dal 1 luglio 2023, quindi oggi questo codice non produce statistiche utili.

### 3.5 Punteggi Lighthouse misurati

Misurati il 16 dicembre 2026 sulla home, con Lighthouse 12.8.2 eseguito in locale (Chrome headless), una sola esecuzione per profilo. L'API PageSpeed Insights non era utilizzabile (risposta 429, quota giornaliera esaurita).

| Profilo | Performance | Accessibilità | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Mobile | 99 | 90 | 79 | 91 | 2,3 s | 0 | 40 ms |
| Desktop | 100 | 90 | 85 | 91 | 0,6 s | 0 | 0 ms |

Lettura: la performance è già alta perché la pagina è molto leggera (circa 215 KiB totali, quasi nessun JavaScript). Il redesign non parte quindi da un sito lento, ma da un sito poco usabile, poco accessibile e poco visibile sui motori di ricerca. Il rischio principale del nuovo progetto è **peggiorare** la performance aggiungendo animazioni e font: per questo il budget di performance va fissato fin dall'inizio (vedi 11).

---

## 4. Obiettivi e criteri di successo

### 4.1 Obiettivi di prodotto

1. Far capire in pochi secondi cosa fa Tecneva, in quali ambiti e con quali modalità di collaborazione.
2. Portare aziende clienti e candidati al contatto giusto con il minimo numero di passaggi.
3. Dare un'immagine coerente con la competenza tecnica dell'azienda, curata e contemporanea.
4. Rendere il sito leggibile e utilizzabile su ogni dispositivo.
5. Costruire una base SEO solida e misurabile.

### 4.2 Criteri misurabili di accettazione

| Area | Criterio | Come si verifica |
|---|---|---|
| Lighthouse | 100 in Performance, Accessibilità, Best Practices e SEO, su mobile e desktop, per ogni pagina indicizzabile | Lighthouse in locale e PageSpeed Insights, mediana di 3 esecuzioni |
| Core Web Vitals (laboratorio) | LCP sotto 2,5 s, CLS sotto 0,1, TBT basso e compatibile con INP sotto 200 ms | Lighthouse |
| Core Web Vitals (dati reali) | Valutabili solo dopo la pubblicazione, con dati di campo sufficienti in Search Console | Search Console, rapporto Core Web Vitals |
| Responsive | Nessuno scorrimento orizzontale da 320 px in su; menu e contenuti utilizzabili su mobile, tablet e desktop | Test manuale e strumenti di sviluppo |
| Accessibilità | Conformità WCAG 2.2 livello AA | axe, Lighthouse, controllo manuale con tastiera e screen reader |
| SEO tecnico | robots.txt e sitemap presenti, canonical coerenti, redirect unico verso il dominio canonico, dati strutturati validi | Search Console, Rich Results Test, Schema Markup Validator |
| Funzionamento | Tutti i link, i contatti e gli eventuali moduli funzionanti; pagina 404 personalizzata | Checklist di consegna (vedi 14) |

Nota: 100/100 in Lighthouse è un obiettivo realistico per un sito di contenuti statico, ma va verificato pagina per pagina e dipende anche da hosting e risorse di terze parti (per esempio eventuali mappe o strumenti di statistica). Se una pagina non raggiunge 100, la consegna include il motivo documentato e la proposta per risolverlo.

---

## 5. Riferimento visivo e direzione creativa

### 5.1 Cosa si osserva su wlt.design

- Hero a tutto schermo con scena 3D (WebGL/Three.js), palette scura con toni caldi arancio e rosso, tipografia grande.
- Narrazione guidata dallo scroll: i testi dell'introduzione cambiano mentre si scorre, poi seguono servizi e portfolio.
- Menu compatto in alto a destra con apertura a tendina.
- Uso di GSAP con ScrollTrigger e di Lenis per lo scroll morbido, caricati da CDN.
- Schermata di caricamento con percentuale.
- Su mobile esiste una versione dei contenuti dedicata.

### 5.2 Cosa riprendere e cosa no

**Da riprendere come principi:**

- gerarchia tipografica forte, con titoli grandi e poco testo per schermata;
- ritmo dato dallo scroll, con sezioni che entrano in modo progressivo e ordinato;
- molto spazio vuoto e pochi elementi per volta;
- transizioni coerenti tra le sezioni;
- cura dei dettagli di interazione (stati hover, focus, menu).

**Da non riprendere:**

- la scena 3D e WebGL, pesanti da caricare e poco adatti a un sito aziendale B2B che deve restare a 100 in performance;
- la schermata di caricamento, che ritarda la lettura del contenuto;
- il cursore personalizzato e il blocco del menu contestuale (oncontextmenu="return false;"), che peggiorano l'esperienza;
- testi e grafiche del riferimento.

### 5.3 Direzione proposta

- **Identità:** partire dal logo e dall'arancio Tecneva già esistenti, così il sito resta riconoscibile. La palette viene definita in fase di design: base chiara o scura, neutri e un solo colore d'accento.
- **Tono visivo:** sobrio, tecnico, preciso. Premium significa cura di spaziature, tipografia e movimento, non effetti in più.
- **Tipografia:** un carattere sans serif di qualità, ospitato sul sito, con al massimo due pesi principali.
- **Immagini:** le foto attuali, con persone in posa e testo incorporato, non sono adatte al nuovo impianto. Alternative: fotografie reali dell'azienda, illustrazioni astratte o composizioni grafiche basate su griglie e linee, coerenti con il mondo software e reti.
- **Processo di design:** schema su carta, poi Figma, poi sviluppo con revisione visiva pagina per pagina.

---

## 6. Architettura informativa e sitemap proposta

### 6.1 Principio

Due percorsi distinti, entrambi raggiungibili dalla home: **per le aziende** (servizi e contatto commerciale) e **per i candidati** (lavora con noi). La home presenta prima l'offerta ai clienti e poi, in una sezione dedicata, le opportunità di lavoro.

### 6.2 Sitemap proposta

| Nuova pagina | URL proposto | Contenuto | Deriva da |
|---|---|---|---|
| Home | / | Proposta di valore, servizi in sintesi, ambiti, modalità di collaborazione, perché Tecneva, partner, invito al contatto, sezione lavora con noi | Home attuale |
| Servizi | /servizi/ | Soluzioni chiavi in mano e consulenza T&M, con dettaglio per ambito e tecnologia | Servizi |
| Isarflow | /servizi/isarflow/ oppure /prodotti/isarflow/ | Presentazione del prodotto, brochure, contatto commerciale | Prodotti |
| Chi siamo | /chi-siamo/ | Storia, missione e valori, partner | Missione, Partners |
| Lavora con noi | /lavora-con-noi/ | Cultura, percorsi, posizioni aperte, candidatura | Lavora con noi |
| Contatti | /contatti/ | Sedi, telefono, email per area, eventuale modulo | Footer attuale |
| Privacy e cookie | /privacy/, /cookie/ | Informative | Non presenti oggi |
| 404 | /404 | Pagina di errore con link alle sezioni principali | Non presente in forma personalizzata |

Valutare con l'azienda se i servizi meritano una pagina ciascuno (per esempio /servizi/consulenza-time-material/ e /servizi/progetti-chiavi-in-mano/), utile per il posizionamento su ricerche specifiche. La decisione dipende da quanti contenuti reali l'azienda può fornire.

### 6.3 Redirect

Le vecchie URL in .html vanno reindirizzate con redirect 301 verso le nuove, per non perdere eventuali link e posizionamenti esistenti:

| Vecchia URL | Nuova URL |
|---|---|
| /index.html | / |
| /missione/missione.html | /chi-siamo/ |
| /servizi/servizi.html | /servizi/ |
| /prodotti/prodotti.html | /servizi/isarflow/ (o /prodotti/isarflow/) |
| /partners/partners.html | /chi-siamo/ (sezione partner) |
| /lavoro/lavoro.html | /lavora-con-noi/ |
| /lavoro/carriere.html | /lavora-con-noi/ |

---

## 7. UX e motion

### 7.1 Principi di esperienza

- Il contenuto è leggibile subito, anche prima che partano le animazioni e anche senza JavaScript.
- Ogni pagina ha un'azione principale chiara (contatto commerciale o candidatura).
- Navigazione semplice, con menu visibile su desktop e menu accessibile su mobile.
- Movimento al servizio della lettura: guida l'occhio, non lo distrae.

### 7.2 Ruolo di Lenis

- Lenis (pacchetto lenis, licenza MIT, versione attuale 1.3.30) rende lo scroll più fluido e lo sincronizza con le animazioni legate allo scroll.
- Viene attivato solo se l'utente non ha richiesto movimento ridotto.
- Non deve interferire con lo scroll da tastiera, con i link interni (ancore) né con lo scroll su touch se questo risulta meno naturale: il comportamento va controllato su dispositivi reali.
- Integrato con il ticker di GSAP e con ScrollTrigger, così animazioni e scroll restano allineati.

### 7.3 Ruolo di GSAP

- GSAP (versione attuale 3.15.1) gestisce le animazioni: entrate delle sezioni, rivelazione dei titoli, transizioni del menu, eventuali effetti legati allo scroll con ScrollTrigger.
- GSAP è gratuito, anche per uso commerciale, dopo l'acquisizione da parte di Webflow, plugin prima a pagamento compresi (per esempio SplitText). La licenza standard vieta solo l'uso in strumenti visuali di creazione di animazioni in concorrenza con Webflow, caso che non riguarda questo progetto.
- Si caricano solo i moduli usati, per contenere il peso del JavaScript.
- Le animazioni usano proprietà che non causano ricalcolo del layout (transform e opacity), per non peggiorare CLS e fluidità.

### 7.4 Movimento ridotto e accessibilità del motion

- Con prefers-reduced-motion: reduce le animazioni vengono disattivate o ridotte a semplici dissolvenze, e Lenis non viene attivato.
- Nessun contenuto resta nascosto se il JavaScript non si carica o fallisce.
- Nessuna animazione lampeggiante e nessun movimento automatico prolungato senza controllo.
- Il focus da tastiera resta sempre visibile, anche durante le animazioni.

---

## 8. Copywriting e tono

### 8.1 Tono

Professionale, chiaro, concreto. Frasi brevi, niente superlativi non dimostrabili. Il sito attuale usa espressioni come "risultati eccellenti" o "qualità assoluta": nel nuovo testo si preferiscono fatti verificabili forniti dall'azienda.

### 8.2 Messaggi chiave da costruire con l'azienda

- Cosa fa Tecneva, in una frase comprensibile a chi non la conosce.
- Per chi: ambiti e tipologie di clienti, solo se l'azienda autorizza a citarli.
- Come lavora: progetti chiavi in mano e consulenza Time & Material.
- Perché sceglierla: valori già dichiarati (trasparenza, integrità, competenza) raccontati con esempi concreti.
- Come contattarla.

### 8.3 Regole

- Ogni dato (anni di attività, tecnologie, partner, clienti, numeri) viene confermato dall'azienda prima della pubblicazione.
- Titoli scritti per le persone e utili anche alla SEO, con le parole che un cliente userebbe per cercare il servizio.
- Testi alternativi descrittivi per le immagini informative.
- Nessun testo dentro le immagini.

### 8.4 Struttura della hero

- Titolo: basato sull'offerta reale dell'azienda (soluzioni software e consulenza).
- Sottotitolo: una frase su ambiti e modalità di collaborazione.
- Azioni: "Parla con noi" verso i contatti, "Lavora con noi" come azione secondaria.

---

## 9. SEO e posizionamento a 360 gradi

### 9.1 SEO tecnico

- Sito statico generato da Astro, con HTML completo già pronto per i crawler.
- Dominio canonico unico, con redirect 301 dall'altra variante (www o senza www) e da HTTP a HTTPS.
- Redirect 301 dalle vecchie URL (vedi 6.3).
- robots.txt e sitemap.xml generati automaticamente (integrazione ufficiale @astrojs/sitemap).
- canonical su ogni pagina.
- lang="it" e charset dichiarati.
- Pagina 404 corretta con stato HTTP 404.
- Header di sicurezza di base dove l'hosting lo consente.

### 9.2 SEO on-page

- Un solo h1 per pagina e gerarchia dei titoli coerente.
- Title e meta description unici e descrittivi per ogni pagina.
- URL brevi e leggibili.
- Link interni tra servizi, chi siamo, lavora con noi e contatti.
- Ricerca delle parole chiave di partenza sui servizi reali dell'azienda (per esempio sviluppo software chiavi in mano, consulenza IT Time & Material, SAP, analisi NetFlow), da affinare con i dati reali dopo il collegamento a Search Console.

### 9.3 Dati strutturati

- Organization con nome, logo, sedi, contatti e P.IVA.
- LocalBusiness o sottotipo adeguato per le sedi, se pertinente.
- BreadcrumbList per le pagine interne.
- JobPosting per le posizioni aperte, solo se le posizioni sono reali e aggiornate.
- Verifica con Rich Results Test e Schema Markup Validator.

### 9.4 Condivisione social

- Open Graph e Twitter Card con immagine dedicata per il sito.

### 9.5 Performance come fattore SEO

- Core Web Vitals nella soglia "buono" (vedi 4.2 e 11).

### 9.6 Contenuti

- Testi riscritti e orientati ai servizi.
- Eventuale sezione approfondimenti o casi, solo se l'azienda fornisce contenuti reali e autorizzati.

### 9.7 SEO locale

- Dati di sede coerenti tra sito, footer e dati strutturati.
- Proposta di creare o aggiornare il profilo Google Business dell'azienda, se l'azienda lo desidera e ne ha accesso.

### 9.8 Misurazione

- Configurazione di Google Search Console e invio della sitemap.
- Sostituzione del vecchio codice Universal Analytics con una soluzione di statistica attuale, scelta dall'azienda, valutando anche soluzioni senza cookie per ridurre gli obblighi di consenso.
- Definizione di poche conversioni da misurare: click su email e telefono, eventuale invio del modulo.

---

## 10. Stack e architettura tecnica

### 10.1 Scelte

| Componente | Scelta | Motivo |
|---|---|---|
| Framework | Astro (versione attuale 7.5.2, licenza MIT), output statico | HTML statico, nessun JavaScript inviato di default, ottima base per performance e SEO |
| Stili | CSS moderno con variabili | Nessuna dipendenza pesante, controllo totale |
| Animazioni | GSAP con ScrollTrigger (e SplitText se serve) | Controllo preciso delle timeline, gratuito anche per uso commerciale |
| Scroll | Lenis | Scroll fluido sincronizzato con ScrollTrigger |
| Immagini | Componente immagini di Astro, formati AVIF/WebP, dimensioni esplicite, srcset | Peso ridotto e nessun layout shift |
| Font | Ospitati sul sito, font-display: swap o optional, preload del solo font principale | Niente richieste a terze parti, meno layout shift |
| Contenuti | File locali (Markdown o content collections) | Posizioni aperte e servizi modificabili senza toccare il layout |
| Sitemap | @astrojs/sitemap | Generazione automatica |

### 10.2 JavaScript

- Nessuna isola di framework se non necessaria: per menu, animazioni e scroll bastano script piccoli in TypeScript.
- Un eventuale modulo di contatto può essere un semplice link mailto ben costruito oppure un servizio di form per siti statici.

### 10.3 Hosting e deploy

- In fase di pubblicazione si verificano hosting attuale, accesso al dominio e al server e possibilità di configurare redirect e header.
- Il sito statico può essere pubblicato su hosting tradizionale o su servizi di hosting statico. La scelta incide su redirect, cache e header.
- Deploy automatico da repository, se l'infrastruttura lo permette.

### 10.4 Trade-off principali

- **Animazioni contro performance:** più movimento significa più JavaScript e più lavoro del processore. Si limita il numero di animazioni e si misurano i punteggi a ogni fase.
- **Scroll morbido contro naturalezza:** Lenis cambia la percezione dello scroll. Va testato e disattivato dove peggiora l'esperienza.
- **Sito statico contro aggiornamenti autonomi:** senza CMS l'azienda dipende da chi mantiene il codice per modificare i contenuti. Si può attenuare con contenuti in file semplici e istruzioni, oppure valutare un CMS leggero come evoluzione fuori perimetro.

---

## 11. Performance e qualità

- Budget indicativo: JavaScript iniziale minimo, immagini della prima schermata leggere, font ridotti ai pesi necessari.
- CSS critico inline generato in build dove utile.
- Immagini sotto la piega con caricamento lazy; immagine principale della hero caricata con priorità.
- Nessuna risorsa di terze parti non necessaria.
- Controlli automatici: Lighthouse prima di ogni consegna, controllo dei link rotti, validazione HTML.
- Test su Chrome, Firefox, Safari, Edge e su mobile reale iOS e Android.

---

## 12. Accessibilità (WCAG 2.2 AA)

- Contrasto minimo 4,5:1 per il testo normale e 3:1 per il testo grande e i componenti grafici.
- Navigazione completa da tastiera, con focus visibile e ordine logico.
- Link "Salta al contenuto".
- Struttura semantica con landmark (header, nav, main, footer).
- Menu mobile gestibile da tastiera e screen reader, con stato aperto/chiuso comunicato.
- Testi alternativi adeguati; immagini decorative ignorate dagli screen reader.
- Target di tocco di dimensione adeguata.
- Rispetto di prefers-reduced-motion.
- Zoom fino al 200% senza perdita di contenuto.

---

## 13. Fasi di lavoro e deliverable

| Fase | Attività | Deliverable |
|---|---|---|
| 1. Analisi e raccolta | Conferma di servizi, contenuti, pubblici, accessi e vincoli con l'azienda; raccolta materiali (logo vettoriale, foto, testi) | Requisiti confermati |
| 2. Architettura e copy | Sitemap definitiva, struttura delle pagine, testi | Sitemap e copy approvati |
| 3. Design | Direzione visiva, wireframe, mockup desktop e mobile in Figma | Mockup approvati |
| 4. Sviluppo | Astro, componenti, responsive, motion con GSAP e Lenis | Sito su ambiente di anteprima |
| 5. SEO e accessibilità | Metadati, dati strutturati, sitemap, redirect, verifiche WCAG | Report di verifica |
| 6. Collaudo | Lighthouse, browser, dispositivi, link, contenuti | Checklist compilata |
| 7. Pubblicazione e consegna | Messa online, Search Console, documentazione, passaggio di consegne | Sito online e documentazione |

### 13.1 Divisione possibile tra i due

Da concordare tra Krishna e Filippo. Una divisione possibile:

- **Persona A:** architettura informativa, copywriting, SEO on-page e dati strutturati, contenuti.
- **Persona B:** design in Figma, sviluppo Astro, motion, performance e accessibilità tecnica.

Le revisioni di design e qualità si fanno insieme, pagina per pagina.

---

## 14. Consegna chiavi in mano e checklist di accettazione

La consegna comprende il sito pubblicato, il codice nel repository, la documentazione per aggiornare i contenuti e il passaggio degli accessi.

- [ ] Tutte le pagine della sitemap approvata sono pubblicate e complete.
- [ ] Lighthouse 100/100/100/100 su mobile e desktop per ogni pagina indicizzabile, oppure scostamenti documentati.
- [ ] Sito responsive da 320 px in su, verificato su dispositivi reali.
- [ ] Verifiche WCAG 2.2 AA completate, con esito documentato.
- [ ] prefers-reduced-motion rispettato.
- [ ] Title, meta description, canonical, Open Graph presenti e unici.
- [ ] Dati strutturati validi.
- [ ] robots.txt e sitemap.xml presenti.
- [ ] Redirect 301 dalle vecchie URL e verso il dominio canonico attivi.
- [ ] Pagina 404 personalizzata.
- [ ] Tutti i link, email e numeri di telefono funzionanti.
- [ ] Favicon e icone presenti.
- [ ] Privacy e cookie policy presenti, se richieste dagli strumenti usati.
- [ ] Search Console configurata e sitemap inviata (se l'azienda fornisce l'accesso).
- [ ] Repository con README tecnico: installazione, build, deploy, aggiornamento contenuti.
- [ ] Eventuale periodo di assistenza post-consegna concordato.

---

## 15. Budget (proposta)

La proposta che si vorrebbe presentare è di **500 euro a testa per due persone, cioè 1.000 euro totali**, per UX, copywriting, sviluppo, SEO e consegna chiavi in mano.

È una proposta, non un accordo: importo, regime fiscale (per esempio prestazione occasionale o partita IVA), tempi di pagamento e numero di revisioni incluse vanno concordati con l'azienda. Conviene anche chiarire se hosting, dominio, eventuali font o immagini a pagamento e servizi esterni sono a carico dell'azienda.

---

## 16. Fuori perimetro

- Creazione di un nuovo logo o di una nuova identità visiva.
- Servizio fotografico.
- Traduzione in altre lingue.
- CMS o area riservata.
- Gestione continuativa di SEO, contenuti o campagne pubblicitarie dopo la consegna.
- Redazione delle informative privacy dal punto di vista legale.
