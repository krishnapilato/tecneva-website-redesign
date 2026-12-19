# Tecneva, il nuovo sito

Il sito di **TECNEVA S.r.l.**, consulenza informatica e sviluppo software a Novara dal 2007.
Al posto del vecchio tecneva.it c'è una pagina sola che racconta l'azienda come un'esperienza: il logo si scompone in punti, i punti diventano l'Italia, e scorrendo si passa dalle persone ai servizi, a Isarflow, alle posizioni aperte, fino ai contatti.

**Stato: beta.** È online qui: <https://krishnapilato.github.io/tecneva-website-redesign/>
Funziona e si può mostrare al cliente; prima della 1.0 mancano le cose elencate in [Cosa manca per la 1.0](#cosa-manca-per-la-10).

---

## Com'è

**L'apertura.** A ogni caricamento il logo arancio diventa grigio, si scompone in punti e i punti volano a formare l'Italia.

![Il logo Tecneva che si scompone in punti e vola verso la mappa dell'Italia](docs/screenshots/01-apertura.jpg)

**Il primo schermo.** Il claim a sinistra, l'Italia a destra, Novara accesa. La mappa si inclina appena seguendo il mouse.

![Hero: "Ogni progetto trova le sue persone / Ogni persona, il suo progetto" accanto alla mappa a punti dell'Italia](docs/screenshots/02-hero.jpg)

**I servizi.** I punti formano una cassetta degli attrezzi. Scorrendo o cliccando sul nome di un servizio, lo strumento in uso rientra e dalla cassetta esce quello del servizio selezionato.

![Un microchip arancione emerge dalla cassetta degli attrezzi accanto alla voce Java/J2EE, .Net, Embedded](docs/screenshots/03-servizi.jpg)

**Lavora con noi.** Da Novara partono le rotte verso Milano e Torino, le città delle posizioni aperte. Le righe con il “+” si espandono per mostrare i dettagli.

![Lavora con noi: rotte arancio da Novara verso Milano e Torino, con le voci "Posizioni aperte" e "Come si cresce in Tecneva"](docs/screenshots/04-lavora-con-noi.jpg)

---

## Come funziona, in due righe

È **una pagina per lingua** (`/` in italiano, `/en/` in inglese). Le scene si dissolvono una nell'altra mentre scorri. Gli approfondimenti si aprono in una finestra semitrasparente. La pagina sullo sfondo resta ferma mentre scorri il testo. Con Esc, la “×” o un clic sullo sfondo la finestra si richiude sulla riga di partenza.

Non ci sono form: per contattare Tecneva si scrive o si telefona, con un pulsante per copiare l'indirizzo email. Nessun dato raccolto, nessun cookie.

Chi ha attivato "riduci movimento" nel sistema vede una pagina normale, senza animazioni, con tutto il contenuto.

## Avviarlo in locale

Serve **Node 22.23.4 o più recente** (consigliato Node 24).

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # tipi stretti, Knip, ESLint e formattazione
npm run build     # controlli, sito statico e budget bundle
npm run lighthouse # Lighthouse: tutti i punteggi sopra 90
npm run preview   # anteprima della build
```

La build blocca gli unused e ogni warning; i budget compressi Brotli sono 58 KB per JavaScript e 7,5 KB per CSS. Lighthouse verifica entrambe le lingue con soglia 91/100 per performance, accessibilità, best practice e SEO. In VS Code è raccomandata anche l'estensione SonarLint.

## Cambiare i testi

Quasi tutto quello che si legge sta in un file: [`src/content/site.ts`](src/content/site.ts). Dentro ci sono:

- i testi in **italiano** e in **inglese**, sezione per sezione;
- i **contatti** (email, telefono, PEC, P.IVA, sedi);
- le **posizioni aperte**, divise per città.

Per aggiungere o togliere una posizione basta modificare l'elenco `positions`. Per cambiare una frase, si cambia la stringa nella lingua giusta (e nell'altra, se esiste). Non serve toccare il resto.

## Dove sta cosa

| Cosa                             | Dove                                                 |
| -------------------------------- | ---------------------------------------------------- |
| Testi, contatti, posizioni       | `src/content/site.ts`                                |
| La pagina                        | `src/components/Site.astro`                          |
| Modali e animazione di apertura  | `src/components/Sheet.astro`, `src/scripts/genie.ts` |
| Icone                            | `src/components/Icon.astro`                          |
| `<head>`, SEO, dati strutturati  | `src/layouts/Base.astro`                             |
| Stili e colori                   | `src/styles/global.css`                              |
| Scroll, scene, apertura          | `src/scripts/motion.ts`                              |
| La mappa e le animazioni a punti | `src/scripts/world.ts`, `src/scripts/italy.ts`       |
| Cassetta e strumenti dei servizi | `src/scripts/toolbox.ts`                             |
| Logo e favicon                   | `public/brand/`, `public/favicon*`                   |

Stack: [Astro](https://astro.build) 7 con output statico, [Tailwind CSS](https://tailwindcss.com) 4, [GSAP](https://gsap.com) 3 e [Lenis](https://lenis.darkroom.engineering) per lo scroll, font IBM Plex Sans ospitato sul sito. Niente framework JavaScript lato client.

## Pubblicazione

Ogni push su `main` pubblica il sito su GitHub Pages ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)). Il deploy dura circa un minuto.

Su GitHub Pages il sito vive sotto `/tecneva-website-redesign/`, per questo i link interni usano sempre `import.meta.env.BASE_URL`. Quando si passa al dominio vero:

1. si aggiunge `public/CNAME` con `www.tecneva.it`;
2. si tolgono `PAGES_SITE` e `PAGES_BASE` dal workflow.

## Cosa manca per la 1.0

- **Dominio e redirect.** Va puntato `www.tecneva.it` e servono i redirect 301 dalle vecchie pagine (`/missione/missione.html`, `/servizi/servizi.html` e le altre). GitHub Pages non fa redirect 301: o si cambia hosting o si usano pagine di reindirizzamento.
- **robots.txt, sitemap e pagina 404** personalizzata.
- **Misure.** Lighthouse e controllo di accessibilità sulla beta non sono ancora stati fatti, e manca la prova su iPhone e Android reali.
- **Conferme dal cliente:** la frase sul ritorno dell'investimento di Isarflow (viene dal vecchio sito e non è verificabile), le posizioni aperte ancora valide, i testi inglesi, le foto dei soci.
- **Statistiche:** quale strumento usare. Il vecchio Google Analytics non raccoglie più dati dal 2023.

## Chi ci lavora

Krishna Pilato e Filippo Manzini.
