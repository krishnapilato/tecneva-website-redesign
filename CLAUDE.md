# Tecneva — nuovo sito web

@AGENTS.md

Redesign del sito di **TECNEVA S.r.l.**, società di consulenza informatica di Novara (dal 2007), fondata da Matteo Cardano e Sergio Spanio. Il sito attuale è www.tecneva.it (statico, datato, da sostituire).

## Brief

Il brief completo (storia, servizi, posizionamento, sitemap, dati societari, domande aperte) è qui:
https://claude.ai/artifact/MKS15RBykFhKBSUGY2nafS

Leggilo prima di scrivere testi o creare pagine. Non inventare clienti, numeri, casi studio o biografie: dove manca un dato usa un segnaposto evidente (`[DA CONFERMARE: ...]`).

## Stack

| Strumento | Versione | Uso |
| --- | --- | --- |
| [Astro](https://astro.build) | 7.x | Framework, output statico |
| [Tailwind CSS](https://tailwindcss.com) | 4.x | Stile, via `@tailwindcss/vite` (niente `tailwind.config.js`: i token stanno in CSS con `@theme`) |
| [GSAP](https://gsap.com) | 3.x | Animazioni; ScrollTrigger e gli altri plugin sono inclusi nel pacchetto `gsap` |
| [Lenis](https://lenis.darkroom.engineering) | 1.x | Smooth scroll, pacchetto `lenis` (non il vecchio `@studio-freight/lenis`) |

Niente React/Vue finché non serve un componente davvero interattivo: componenti `.astro` + `<script>` lato client.

## Comandi

Richiede Node **≥ 22.23.4** (vincolo di Astro 7.5; consigliato Node 24 LTS).

```sh
npm install
npm run dev      # sviluppo
npm run build    # build statica in dist/
npm run preview  # anteprima della build
```

Deploy: ogni push su `main` pubblica su GitHub Pages (`.github/workflows/deploy.yml`). Lì il sito sta sotto `/<repo>/`, quindi i link interni usano sempre `import.meta.env.BASE_URL`, mai `/` fisso. Con un dominio proprio (`public/CNAME`) si tolgono `PAGES_SITE`/`PAGES_BASE` dal workflow.

## Struttura

```
src/
  pages/        # index, chi-siamo, servizi/*, casi-studio, lavora-con-noi, contatti
  layouts/      # Base.astro: head, SEO, header, footer
  components/   # componenti .astro riutilizzabili
  scripts/      # motion.ts: setup unico di Lenis + GSAP
  styles/       # global.css con @import "tailwindcss" e @theme
  content/      # collezioni: posizioni aperte, casi studio, servizi (Markdown)
public/         # immagini, favicon, robots.txt
```

## Regole per le animazioni

- Un solo setup di Lenis + GSAP in `src/scripts/motion.ts`, importato dal layout. Collegamento standard:
  ```ts
  const lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  ```
- Rispetta `prefers-reduced-motion`: con riduzione attiva niente Lenis e niente animazioni di scroll (usa `gsap.matchMedia()`).
- Anima solo `transform` e `opacity`. I contenuti devono essere leggibili anche senza JavaScript.
- Se si attivano le View Transitions di Astro, re-inizializza le animazioni su `astro:page-load` e fai `kill()` di ScrollTrigger/Lenis prima del cambio pagina.
- Motion sobrio: è un sito B2B di consulenza, il movimento accompagna i contenuti, non li sostituisce.

## Contenuti e SEO

- Lingua: italiano (inglese da decidere con il cliente).
- Ogni pagina: `title` e `meta description` propri, Open Graph, dati strutturati `Organization` nel layout.
- Redirect 301 dalle vecchie URL (`/missione/missione.html`, `/servizi/servizi.html`, `/prodotti/prodotti.html`, `/partners/partners.html`, `/lavoro/lavoro.html`, `/lavoro/carriere.html`).
- Footer con dati societari completi (ragione sociale, sede, P.IVA, REA, PEC, capitale sociale): valori nel brief.
- Posizioni aperte e casi studio come content collection, così i soci li aggiornano senza toccare il codice.
- Accessibilità: HTML semantico, contrasto AA, focus visibile, `alt` su tutte le immagini.
