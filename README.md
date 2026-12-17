# vymaluj.si

Testovací web s omalovánkami. React, TypeScript a Vite; výsledkem sestavení je statický web.

## Spuštění

Vyžaduje Node.js 22+ a pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Sestavení a náhled

```sh
pnpm build
pnpm preview
```

Náhled běží na http://127.0.0.1:4173/. Pro nahrání na hosting použijte obsah složky `dist/`.

## Kontroly

```sh
pnpm lint
pnpm exec playwright install chromium
pnpm test
```

Repozitář neobsahuje přihlašovací údaje k hostingu.
