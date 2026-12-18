# Decisioni

Le scelte che hanno dato forma al sito, in ordine di peso. Ognuna dice cosa abbiamo deciso, perché, e cosa comporta. Quando una decisione cambia, si aggiorna la voce e si scrive la data, invece di cancellarla.

Stato del prodotto: **beta** (17 dicembre 2026).

---

## 1. Un'esperienza su una pagina, non un sito a pagine

**Deciso il 16/12.** Il sito è una pagina sola per lingua che si scorre come un racconto: apertura, chi siamo, promesse, servizi, Isarflow, lavora con noi, contatti.

**Perché.** Tecneva è un'azienda B2B di consulenza: chi arriva deve capire in pochi secondi cosa fa e come contattarla. Un racconto guidato lo fa meglio di sei pagine statiche, ed è quello che ci distingue dagli altri siti di consulenza IT.

**Cosa comporta.** La proposta iniziale prevedeva pagine separate (`/servizi/`, `/chi-siamo/`, …) anche per la SEO sui singoli servizi: per ora non ci sono. Le vecchie URL andranno reindirizzate alle sezioni della pagina, non a pagine nuove. Se un giorno servono pagine per servizio, si aggiungono accanto a questa senza rifarla.

## 2. Tutto in una viewport, i contenuti lunghi nei pannelli

**Deciso il 17/12.** Le scene si dissolvono una nell'altra nello stesso schermo; le barre di scorrimento sono nascoste. Quello che non ci sta (missione completa, usi di Isarflow, partner, posizioni aperte, carriera, dati societari) si apre in un pannello laterale che scorre al suo interno.

**Perché.** Con gli accordion aperti le scene diventavano più alte dello schermo e la pagina tornava a scorrere come un documento: l'effetto "una sola viewport" si rompeva.

**Cosa comporta.** I pannelli usano il `popover` nativo di HTML: si aprono e si chiudono (anche con Esc o con un clic fuori) senza JavaScript. Mentre un pannello è aperto, la pagina dietro resta ferma. Ogni nuovo contenuto lungo va messo in un pannello (`Sheet.astro`), non nella scena.

## 3. L'apertura parte sempre

**Deciso il 17/12.** A ogni caricamento e a ogni ricarica il logo arancio diventa grigio, si scompone in punti e i punti formano l'Italia. Se l'indirizzo punta a una sezione (`#contatti`), ci si arriva dopo l'apertura.

**Perché.** È il momento che fa ricordare il sito, e lega il marchio alla mappa da cui parte tutto il racconto.

**Cosa comporta.** Circa 4–5 secondi prima del contenuto; se il visitatore prova a scorrere o preme un tasto, l'apertura accelera di quattro volte. Chi ha "riduci movimento" attivo la salta. I link interni non scrivono più l'ancora nell'URL, altrimenti una ricarica avrebbe saltato l'apertura.

## 4. Tema chiaro, arancio come unico accento

**Deciso il 17/12** (le prime versioni del 16/12 erano su fondo scuro). Fondo grigio chiarissimo, testo quasi nero, l'arancio Tecneva solo dove serve: azioni, Novara, il servizio in lettura.

**Perché.** Arancio, nero e grigio, i colori del marchio, rendono meglio su fondo chiaro, e il chiaro è il registro che i clienti si aspettano da un sito di consulenza.

**Cosa comporta.** L'arancio del marchio (`#FF6600`) su fondo chiaro non regge il contrasto per i testi. Per le parole arancioni usiamo due toni più scuri: `#E05A00` per i titoli grandi e le icone, `#B34400` per il testo piccolo. Le regole sono in `global.css`, sezione `@theme`.

## 5. IBM Plex Sans

**Deciso il 17/12.** Un solo carattere, IBM Plex Sans, ospitato sul sito.

**Perché.** È un carattere tecnico ma caldo, adatto a un'azienda di software. Il vecchio sito usava Arial (lo abbiamo verificato); abbiamo provato Archivo e Geist e li abbiamo tolti.

**Cosa comporta.** Nessuna richiesta a servizi esterni per i font. Un carattere a pesi variabili: non servono altri file per il grassetto.

## 6. Niente liquid glass, icone in stile macOS solo dove aiutano

**Deciso il 17/12.** L'header è una barra bianca semplice: logo, selettore IT | EN, Contattaci. Le icone a tessera (stile Impostazioni di macOS) restano solo sulle righe dei contatti.

**Perché.** Il vetro, provato il 16/12, stonava con il tono da consulenza, e il suo effetto lente funzionava solo su Chrome ed Edge. Le icone nell'elenco dei servizi appesantivano la lettura e sono state tolte.

**Cosa comporta.** Le icone sono disegni a linea (dalla libreria Lucide) dentro `Icon.astro`. Per aggiungerne una si copia il tracciato lì.

**Aggiornato il 18/12.** Le tessere restano, ma piatte: niente sfumatura, riflessi o ombra sul simbolo, e non si sollevano più al passaggio del mouse. Grafite per le righe normali, arancio scuro per quella commerciale. Il lucido faceva concorrenza alla mappa, che è l'unico elemento ricco della pagina.

## 7. La mappa disegnata a mano in 2D, niente WebGL

**Deciso il 16/12.** Punti, collegamenti e forme sono disegnati su un `canvas` 2D con una prospettiva calcolata a mano (`world.ts`).

**Perché.** Circa seicento punti non hanno bisogno di Three.js: si risparmiano centinaia di KB e si evitano problemi su telefoni e computer meno recenti.

**Cosa comporta.** Le forme dei servizi e la mappa vanno modificate nel codice, non in un editor 3D. Tre misure della griglia (altezza dell'header, margine laterale, larghezza della colonna di testo) sono copiate in `world.ts` dal CSS: se si cambiano nel CSS, vanno cambiate anche lì.

## 8. Solo luoghi verificati sulla mappa

**Deciso il 16/12.** Sulla mappa ci sono Novara (sede), Milano e Torino (città delle posizioni aperte). Nient'altro.

**Perché.** Il brief chiedeva di comunicare "consulenti in tutta Italia", ma da fonti pubbliche non è verificabile. Il sito non inventa clienti, numeri né sedi.

**Cosa comporta.** Quando il cliente conferma altre città, si aggiungono in `italy.ts` (`PLACES`) e nelle etichette.

## 9. Contatti senza form

**Deciso il 16/12.** Email per area (commerciale, lavoro, informazioni), telefono, e un pulsante per copiare l'indirizzo. Nessun modulo.

**Perché.** È nel brief: un'unica azione, "Contattaci", che funzioni sia per le aziende sia per i candidati, senza far compilare nulla.

**Cosa comporta.** Il sito non raccoglie dati e non usa cookie: oggi non serve un banner. Se si aggiungono statistiche o un form, andranno rivisti privacy e cookie.

## 10. Testi in un file solo

**Deciso il 16/12.** Testi italiani e inglesi, contatti e posizioni aperte stanno in `src/content/site.ts`.

**Perché.** Con una pagina sola è il modo più semplice per avere tutto il testo sott'occhio e tenere allineate le due lingue.

**Cosa comporta.** Il piano iniziale (`CLAUDE.md`) prevedeva le content collections di Astro, così che i soci potessero aggiornare posizioni e casi studio in Markdown. Non le abbiamo ancora introdotte: oggi per cambiare un testo bisogna modificare un file TypeScript. Va rivalutato se il cliente vuole aggiornare i contenuti da solo.

## 11. Movimento ridotto = pagina normale

**Deciso il 16/12.** Con "riduci movimento" attivo non partono Lenis, l'apertura né le scene: la pagina è un documento normale con tutto il contenuto. Lo stesso vale con JavaScript disattivato.

**Perché.** Il contenuto deve arrivare a tutti. Il movimento accompagna il racconto, non lo sostituisce.

**Cosa comporta.** Ogni nuova animazione deve avere il suo stato fermo e leggibile. Si animano solo `transform` e `opacity`.

## 12. GitHub Pages per la beta

**Deciso il 16/12.** Ogni push su `main` pubblica su GitHub Pages.

**Perché.** È gratuito, automatico e basta per far vedere il sito al cliente.

**Cosa comporta.** Il sito vive sotto `/tecneva-website-redesign/`. GitHub Pages non permette redirect 301 né header personalizzati: per il dominio vero e i redirect dalle vecchie URL bisogna decidere l'hosting definitivo.

## 13. La favicon viene dal logo, non è ridisegnata

**Deciso il 17/12.** La favicon è il simbolo arancio ritagliato dal logo ufficiale.

**Perché.** Il logo del cliente non si tocca. Un ridisegno avrebbe rischiato di non essere fedele.

**Cosa comporta.** È nitida a 32 px, che è la dimensione della scheda del browser. Per icone più grandi (schermata Home dei telefoni) serve un logo vettoriale dal cliente.

---

## Ancora da decidere

- **Hosting definitivo e dominio**, che decidono come fare i redirect 301 (vedi 12).
- **Statistiche**: quale strumento, e se senza cookie (vedi 9).
- **Content collections** per gli aggiornamenti in autonomia (vedi 10).
- **Pagine per singolo servizio** per la SEO (vedi 1).
