# Structure du dépôt Party Fowl

Ce dépôt héberge deux versions complémentaires du site `party-fowl` :

- `party-fowl/` regroupe le site statique complet (HTML + partials + assets) tel qu’il est déployé aujourd’hui.
- `party-fowl-next/` contient la refonte Next.js (React 19, Tailwind 4) avec un backend Payload CMS et les dossiers de documentation associés.

## Arborescence du dépôt

```
.
├── README.md
├── party-fowl/
│   ├── _headers
│   ├── _redirects
│   ├── assets/
│   │   ├── favicon/
│   │   └── logo/
│   ├── favicon/
│   ├── index.html
│   ├── robots.txt
│   ├── security.txt
│   ├── site.webmanifest
│   ├── sitemap.xml
│   └── src/
│       ├── app/
│       │   ├── api/
│       │   ├── catering/
│       │   ├── locations/
│       │   ├── menu/
│       │   ├── news/
│       │   ├── order-now/
│       │   └── rewards/
│       ├── assets/
│       │   ├── favicon/
│       │   ├── fonts/
│       │   ├── icons/
│       │   └── img/
│       ├── components/
│       │   ├── catering/
│       │   ├── home/
│       │   ├── layout/
│       │   ├── locations/
│       │   ├── menu/
│       │   ├── news/
│       │   ├── order/
│       │   ├── rewards/
│       │   └── ui/
│       ├── content/
│       │   ├── catering.mock.ts
│       │   ├── home.mock.ts
│       │   ├── locations.mock.ts
│       │   ├── menu.mock.ts
│       │   ├── news.mock.ts
│       │   └── rewards.mock.ts
│       ├── pages/
│       │   ├── about.html
│       │   ├── carrers.html
│       │   ├── catering.html
│       │   ├── events-deals.html
│       │   ├── home.html
│       │   ├── location-template.html
│       │   ├── locations.html
│       │   ├── menu.html
│       │   ├── ordersnow.html
│       │   └── rewards.html
│       ├── partials/
│       │   ├── about/
│       │   ├── careers/
│       │   ├── catering/
│       │   ├── events-deals/
│       │   ├── home/
│       │   ├── layout/
│       │   ├── location-detail/
│       │   ├── locations/
│       │   ├── menu/
│       │   ├── order-now/
│       │   └── rewards/
│       ├── scripts/
│       │   ├── debug-scroll.js
│       │   ├── layout.js
│       │   └── slides.js
│       └── styles/
│           └── tokens.css
└── party-fowl-next/
    ├── README.md
    ├── docs/
    │   ├── handoff/
    │   │   └── will-handoff.md
    │   └── notes/
    │       ├── decisions.md
    │       └── open-questions.md
    ├── eslint.config.mjs
    ├── next-env.d.ts
    ├── next.config.ts
    ├── package.json
    ├── payload/
    │   ├── collections/
    │   │   ├── Global.ts
    │   │   ├── Homepage.ts
    │   │   ├── Location.ts
    │   │   ├── Menu.ts
    │   │   └── Post.ts
    │   ├── field-map/
    │   │   ├── homepage-template-1.md
    │   │   ├── template-4-about-rewards-news.md
    │   │   ├── template-5-locations.md
    │   │   └── template-6-location-details.md
    │   └── payload.config.ts
    ├── pnpm-lock.yaml
    ├── pnpm-workspace.yaml
    ├── postcss.config.mjs
    ├── public/
    │   ├── file.svg
    │   ├── globe.svg
    │   ├── legacy-reference/
    │   ├── next.svg
    │   ├── vercel.svg
    │   └── window.svg
    ├── src/
    │   ├── app/
    │   │   ├── api/
    │   │   │   └── health/
    │   │   ├── catering/
    │   │   ├── locations/
    │   │   ├── menu/
    │   │   ├── news/
    │   │   ├── order-now/
    │   │   ├── page.tsx
    │   │   ├── rewards/
    │   │   ├── favicon.ico
    │   │   ├── globals.css
    │   │   └── layout.tsx
    │   ├── components/
    │   │   ├── catering/
    │   │   ├── home/
    │   │   ├── layout/
    │   │   ├── locations/
    │   │   ├── menu/
    │   │   ├── news/
    │   │   ├── order/
    │   │   ├── rewards/
    │   │   └── ui/
    │   ├── content/
    │   │   ├── catering.mock.ts
    │   │   ├── home.mock.ts
    │   │   ├── locations.mock.ts
    │   │   ├── menu.mock.ts
    │   │   ├── news.mock.ts
    │   │   └── rewards.mock.ts
    │   ├── lib/
    │   │   ├── cn.ts
    │   │   ├── media.ts
    │   │   ├── routes.ts
    │   │   └── seo.ts
    │   ├── styles/
    │   └── types/
    │       ├── cms.ts
    │       ├── cta.ts
    │       └── media.ts
    ├── tsconfig.json
    └── node_modules/
```

## Détails des dossiers

- **Racine** : `README.md` (ce fichier) documente les deux sous-projets. Tout le reste est regroupé dans `party-fowl/` (site classique) et `party-fowl-next/` (refonte React + CMS). La présence de `pnpm-lock.yaml` + `pnpm-workspace.yaml` à l’intérieur du dossier Next.js cascade les commandes `pnpm install`/`pnpm dev`, etc.
- **`party-fowl/`** : on y retrouve la version statique actuellement déployée. Les fichiers `_headers` et `_redirects` sont consommés par Netlify, `assets/` et `favicon/` doublent les ressources pour répondre aux attentes des outils et `index.html` assemble les partials destinés à la version client. Le dossier `src/` est organisé en :
  - `app/` : dossiers de contenu (catering, locations, menu, news, order-now, rewards) plus l’espace `api/` prêt à accueillir de futurs endpoints.
  - `assets/` : favicons, fonts (Adrenaline, Ashwood, Bartender, Buttergone, Latinotype, Woodblock), icônes, et `img/` qui regroupe toutes les images/vidéos (fond home, menu, rewards, etc.).
  - `components/` : modules partagés par section (`home`, `layout`, `menu`, etc.) et un sous-dossier `ui` pour les petits composants transverses.
  - `content/` : fichiers de mock (catering, home, locations, menu, news, rewards) qui nourrissent les partials.
  - `pages/` : 10 pages statiques (`home`, `about`, `catering`, `menu`, `events-deals`, `locations`, `location-template`, `ordersnow`, `rewards`, `carrers`).
  - `partials/` : fragments HTML (sections home desktop/mobile, headers/footers, emplacements réservés pour d'autres sections).
  - `scripts/` : `debug-scroll.js`, `layout.js`, `slides.js`.
  - `styles/tokens.css` : tokens CSS partagés.
- **`party-fowl-next/`** : refonte Next.js/Tailwind 4, React 19, TypeScript 5, avec Payload CMS. Points clés :
  - `docs/` : `handoff/will-handoff.md` centralise les consignes de passation, `notes/decisions.md` et `notes/open-questions.md` conservent les décisions et sujets encore ouverts.
  - Config : `eslint.config.mjs`, `next-env.d.ts`, `next.config.ts`, `package.json` (scripts `dev`, `build`, `start`, `lint`), `tsconfig.json`, `postcss.config.mjs`.
  - `payload/` : `payload.config.ts` définit les collections `Homepage`, `Menu`, `Location`, `Post`, `Global` et pointe vers un champ `serverURL` local ainsi qu’un admin par défaut. `field-map/` contient les templates de type (homepage, about/rewards/news, locations, location-details).
  - `public/` : logos et icônes (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`, plus le dossier `legacy-reference/`).
  - `src/` : 
    * `app/` : page principale (`page.tsx`), layout/global (`layout.tsx`, `globals.css`, `favicon.ico`), routes (`catering`, `locations`, `menu`, `news`, `order-now`, `rewards`) et un `api/health` minimal.
    * `components/` : dossiers identiques à l’ancienne version (`catering`, `home`, `layout`, `locations`, `menu`, `news`, `order`, `rewards`, `ui`) pour faciliter la transition.
    * `content/` : mêmes mocks que dans `party-fowl/src/content`.
    * `lib/` : utilitaires `cn.ts`, `media.ts`, `routes.ts`, `seo.ts`.
    * `styles/` : (actuellement vide) prêt pour les tokens/transitions supplémentaires.
    * `types/` : typages `cms.ts`, `cta.ts`, `media.ts`.
  - `node_modules/` contient les dépendances installées par `pnpm`.
