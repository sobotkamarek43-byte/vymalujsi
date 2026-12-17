import { useEffect, useRef, useState, type ReactNode } from 'react';
import { infoPages, links, products } from './content';
import { Painting } from './Painting';

function Icon({ name }: { name: 'search' | 'bag' | 'menu' | 'close' }) {
  const strokes = { search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>, bag: <><path d="M5 7h14l1 14H4L5 7Z" /><path d="M8 8V6a4 4 0 0 1 8 0v2" /></>, menu: <path d="M4 6h16M4 12h16M4 18h16" />, close: <path d="m6 6 12 12M18 6 6 18" /> };
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{strokes[name]}</svg>;
}

function Dialog({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return <dialog ref={ref} onClose={onClose} aria-labelledby="dialog-title" className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto border border-line bg-white p-6 text-ink sm:p-8">
    <div className="mb-6 flex items-start justify-between gap-6"><h2 id="dialog-title" className="text-2xl font-bold">{title}</h2><button type="button" autoFocus className="button-secondary shrink-0" onClick={() => ref.current?.close()} aria-label="Zavřít dialog"><Icon name="close" /></button></div>
    {children}
  </dialog>;
}

function Header({ onCart }: { onCart: () => void }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menuToggle.current?.focus(); }
    };
    const onOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 80rem)');
    const onResize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);
  return <>
    <a className="fixed left-4 top-4 z-50 -translate-y-24 bg-white px-5 py-3 font-bold shadow-lg focus:translate-y-0" href="#hlavni-obsah">Přejít na hlavní obsah</a>
    <div className="demo-notice bg-mist px-4 py-2 text-center text-base"><span className="sm:hidden">Ukázka obchodu • bez objednávek</span><span className="hidden sm:inline">Ukázka připravovaného obchodu. Objednávky zatím nepřijímáme.</span></div>
    <header ref={header} className="sticky top-0 z-30 bg-surface shadow-sm md:static md:shadow-none">
      <div className="container-page flex min-h-18 flex-wrap items-center justify-between gap-2 border-b border-line py-2 sm:min-h-24 sm:gap-3 sm:py-4">
        <a href="/" className="inline-flex min-h-11 items-center text-2xl font-extrabold tracking-tight sm:text-3xl" aria-label="Vymalujsi — úvodní stránka">Vymalujsi</a>
        <nav aria-label="Hlavní navigace" className="hidden items-center gap-8 xl:flex"><a className="text-link no-underline" href="/#katalog">Omalovánky Hachette</a><a className="text-link no-underline" href="/#posca">Fixy POSCA</a><a className="text-link no-underline" href="/jak-zacit/">Jak začít</a><a className="text-link no-underline" href="/kontakt/">Kontakt</a></nav>
        <div className="flex shrink-0 items-center sm:gap-3">
          <a className="inline-flex size-11 items-center justify-center hover:bg-mist sm:size-12" href="/#hledani" onClick={() => setOpen(false)} aria-label="Přejít na vyhledávání"><Icon name="search" /></a>
          <button type="button" className="inline-flex size-11 items-center justify-center hover:bg-mist sm:size-12" onClick={() => { setOpen(false); onCart(); }} aria-label="Košík — informace o připravovaném prodeji"><Icon name="bag" /></button>
          <button ref={menuToggle} type="button" className="inline-flex size-11 items-center justify-center hover:bg-mist sm:size-12 xl:hidden" aria-expanded={open} aria-controls="mobilni-menu" aria-label={open ? 'Zavřít menu' : 'Otevřít menu'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
        <nav id="mobilni-menu" aria-label="Mobilní navigace" className="max-h-[calc(100dvh-6rem)] w-full overflow-y-auto overscroll-contain border-t border-line pt-3 xl:hidden" hidden={!open}><ul className="grid gap-1 sm:grid-cols-2">{[['/#katalog', 'Omalovánky Hachette'], ['/#posca', 'Fixy POSCA'], ['/jak-zacit/', 'Jak začít'], ['/kontakt/', 'Kontakt']].map(([href, label]) => <li key={href}><a className="text-link w-full" href={href} onClick={() => setOpen(false)}>{label}</a></li>)}</ul></nav>
      </div>
      <div className="container-page hidden flex-wrap justify-between gap-2 py-3 text-muted md:flex"><p>COLORIAGES MYSTÈRES • HACHETTE</p><p>Omalovánky a fixy pro tvůj tvůrčí rituál.</p></div>
    </header>
    <noscript><nav className="container-page flex flex-wrap gap-5 py-3" aria-label="Navigace bez JavaScriptu"><a href="/#katalog">Omalovánky Hachette</a><a href="/#posca">Fixy POSCA</a><a href="/kontakt/">Kontakt</a></nav></noscript>
  </>;
}

function Footer() {
  return <footer className="mt-16 bg-ink text-white">
    <div className="container-page py-12 pb-[max(3rem,env(safe-area-inset-bottom))]">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr]">
        <div><a href="/" className="text-3xl font-extrabold">Vymalujsi</a><p className="mt-4 max-w-xs text-white/90">Omalovánky Hachette a fixy POSCA. Pro chvíle, které patří jen tobě.</p><p className="mt-4 max-w-xs text-white/90">Provozovatel a kontaktní údaje budou doplněny před spuštěním prodeje.</p><a className="text-link mt-2" href="/kontakt/">Kontakt a provozovatel →</a></div>
        <nav aria-label="Informace k nákupu"><h2 className="mb-4 text-xl font-bold">Všechno k nákupu</h2><ul className="space-y-1">{[['/o-nas/', 'O nás'], ['/jak-zacit/', 'Jak začít'], ['/doprava-a-platba/', 'Doprava a platba'], ['/reklamace/', 'Reklamace'], ['/odstoupeni-od-smlouvy/', 'Odstoupit od smlouvy online']].map(([href, label]) => <li key={href}><a href={href} className="text-link font-normal">{label}</a></li>)}</ul></nav>
        <nav aria-label="Právní informace"><h2 className="mb-4 text-xl font-bold">Podmínky a soukromí</h2><ul className="space-y-1">{links.filter((l) => !['/reklamace/', '/odstoupeni-od-smlouvy/'].includes(l.href)).map((l) => <li key={l.href}><a className="text-link font-normal" href={l.href}>{l.label}</a></li>)}</ul></nav>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-6"><p>© Vymalujsi</p><p className="max-w-2xl text-white/90">Demonstrační verze. Obálky a ceny jsou ilustrační.</p></div>
    </div>
  </footer>;
}

function Home({ onProduct }: { onProduct: (id: string) => void }) {
  const [query, setQuery] = useState('');
  const [beginner, setBeginner] = useState(false);
  const shown = products.filter((p) => (!beginner || p.beginner) && `${p.name} ${p.brand} ${p.note}`.toLocaleLowerCase('cs').includes(query.toLocaleLowerCase('cs').trim()));
  return <main id="hlavni-obsah" tabIndex={-1}>
    <section className="bg-ink text-white" aria-labelledby="hero-title">
      <div className="container-page grid items-center gap-6 py-7 md:grid-cols-[1fr_1.04fr] md:gap-8 lg:gap-16 lg:py-12">
        <div><p className="mb-4 font-semibold text-white/90 lg:mb-7">HACHETTE & POSCA</p><h1 id="hero-title" className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.14] font-semibold tracking-tight">Malý rituál.<br />Velký příběh.</h1><p className="mt-5 max-w-lg text-white/95 lg:mt-8">Omalovánky Hachette podle čísel a fixy POSCA.<br className="hidden sm:block" /> Všechno pro tvůj další barevný příběh.</p><a className="button-inverse mt-6 w-full sm:w-auto lg:mt-9" href="#katalog">Objevit kolekci <span aria-hidden="true">→</span></a><p className="mt-8 hidden text-white/90 lg:block">Z čísel vzniká obraz. Z chvíle pro sebe rituál.</p></div>
        <Painting />
      </div>
      <nav className="border-t border-white/20" aria-label="Rychlý výběr"><ul className="container-page grid grid-cols-2 gap-x-6 gap-y-2 py-5 lg:grid-cols-4">{[['#katalog', 'Disney & Pixar'], ['#hledani', 'Pro první obrázek'], ['#posca', 'Fixy POSCA'], ['/jak-zacit/', 'Jak začít']].map(([href, label], i) => <li key={label}><a href={href} className="flex min-h-12 items-center gap-2 py-2 underline-offset-4 hover:underline sm:gap-3"><span className="hidden text-white/75 sm:inline" aria-hidden="true">0{i + 1}</span><span className="sm:hidden">{i === 1 ? 'Začátečníci' : label}</span><span className="hidden sm:inline">{label}</span><span aria-hidden="true">→</span></a></li>)}</ul></nav>
    </section>
    <section id="katalog" className="container-page pt-14 lg:pt-20" aria-labelledby="catalog-title">
      <p className="font-semibold text-muted">HACHETTE • COLORIAGES MYSTÈRES</p><h2 id="catalog-title" className="mt-4 text-3xl leading-tight font-semibold lg:text-4xl">Příběhy, ke kterým se budeš vracet.</h2>
      <div id="hledani" tabIndex={-1} className="mt-7 flex flex-wrap items-end gap-4"><div className="w-full sm:max-w-md"><label className="mb-2 block font-semibold" htmlFor="catalog-search">Najít omalovánky</label><input id="catalog-search" type="search" className="field" placeholder="Název knihy nebo značka" value={query} onChange={(e) => setQuery(e.target.value)} /></div><label className="flex min-h-12 items-center gap-3 py-3"><input type="checkbox" className="size-5 accent-ink" checked={beginner} onChange={(e) => setBeginner(e.target.checked)} />Pro začátečníky</label></div>
      <p className="mt-4 text-muted" role="status" aria-live="polite">{query || beginner ? `Nalezeno knih: ${shown.length}.` : 'Ukázkový výběr. Obálky i uvedené ceny jsou ilustrační.'}</p>
      <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-8 xl:grid-cols-3">
        {shown.map((p) => <article key={p.id} className="flex min-w-0 flex-col"><div className="relative flex aspect-[0.86] items-center justify-center bg-mist p-3 pb-9 sm:aspect-[1.14] sm:p-6"><img src={p.image} srcSet={`${p.image.replace('.webp', '-250.webp')} 250w, ${p.image} 500w`} sizes="(max-width: 639px) 150px, (max-width: 1279px) 300px, 320px" width={p.width} height={p.height} loading="lazy" decoding="async" className="h-full max-h-80 w-auto max-w-full object-contain" alt={`Ilustrační maketa obálky pro ${p.name}, nikoli skutečná obálka knihy`} /><span className="absolute inset-x-0 bottom-0 bg-white/95 py-1 text-center">Ilustrační obálka</span></div><p className="mt-4 text-muted sm:mt-5">{p.brand}<span className="hidden sm:inline"> • {p.note}</span></p><h3 className="mt-2 text-lg font-semibold sm:text-xl">{p.name}</h3><div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-4"><p className="w-full font-bold sm:w-auto">{p.price}<span className="sr-only"> — ukázková cena</span></p><button className="text-link text-muted" type="button" onClick={() => onProduct(p.id)}><span className="sm:hidden">Detail</span><span className="hidden sm:inline">Prohlédnout</span><span className="sr-only">{' '}{p.name}</span><span aria-hidden="true">→</span></button></div></article>)}
        {shown.length === 0 && <p className="col-span-2 bg-mist p-6">Žádná kniha neodpovídá zadanému hledání. Zkus kratší název nebo zruš filtr.</p>}
        <aside id="posca" className="col-span-2 flex min-h-0 flex-col bg-ink p-6 text-white sm:min-h-[440px] sm:p-7 xl:col-span-1"><h3 className="text-5xl font-semibold">POSCA</h3><p className="mt-6 text-2xl font-semibold">Vyber si svoje barvy.</p><p className="mt-5 max-w-sm">Fixy a příslušenství pro tvůj další barevný příběh.</p><div className="my-7 flex flex-wrap gap-3 sm:my-9 sm:gap-4" aria-hidden="true">{[1, 2, 3, 4, 5, 6].map((n) => <span key={n} className={`palette-swatch size-7 border-white/20 sm:size-9 swatch-${n}`} />)}</div><button className="button-inverse mt-auto" type="button" onClick={() => onProduct('posca')}><span className="sm:hidden">Objevit fixy POSCA</span><span className="hidden sm:inline">Prohlédnout fixy POSCA</span><span aria-hidden="true">→</span></button></aside>
      </div>
    </section>
    <section className="container-page mt-12 sm:mt-16" aria-labelledby="start-title"><div className="grid bg-mist md:grid-cols-[0.8fr_1.5fr]"><img src="/assets/images/chvile-pro-sebe.webp" srcSet="/assets/images/chvile-pro-sebe-480.webp 480w, /assets/images/chvile-pro-sebe.webp 900w" sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1439px) 35vw, 450px" width="900" height="700" loading="lazy" decoding="async" className="h-52 w-full object-cover sm:h-64 md:h-full" alt="Ilustrační fotografie ruky při vybarvování květin a ptáků" /><div className="p-6 lg:p-10"><p className="font-semibold text-muted">CHVÍLE, KTERÁ PATŘÍ TOBĚ</p><h2 id="start-title" className="mt-5 text-3xl leading-tight font-semibold">Nemusíš umět kreslit.<br />Stačí mít chuť objevovat.</h2><a href="/jak-zacit/" className="text-link mt-6 text-muted">Jak fungují omalovánky podle čísel →</a></div></div></section>
    <section className="container-page mt-16" aria-labelledby="faq-title"><h2 id="faq-title" className="text-3xl font-semibold">Než vezmeš do ruky první barvu</h2><div className="mt-6 divide-y divide-line border-y border-line">{[
      ['Co jsou omalovánky podle čísel?', 'Každému číslu v obrázku odpovídá barva z legendy. Postupným vybarvováním se odhalí výsledný motiv.'],
      ['Můžu už objednávat?', 'Zatím ne. Toto je ukázka připravovaného obchodu Vymalujsi. Ceny i obálky jsou ilustrační.'],
      ['Kde najdu dopravu, reklamace a podmínky?', 'Odkazy najdeš v patičce každé stránky. Konkrétní údaje o provozovateli a finální podmínky se doplní před otevřením obchodu.'],
    ].map(([question, answer]) => <details key={question} className="py-3"><summary className="min-h-12 py-3 font-bold">{question}</summary><p className="max-w-3xl pb-4 text-muted">{answer}</p></details>)}</div></section>
  </main>;
}

function WithdrawalDraft() {
  const [review, setReview] = useState('');
  return <section className="mt-10 border border-line bg-white p-5 sm:p-8" aria-labelledby="withdrawal-form-title"><h2 id="withdrawal-form-title" className="text-2xl font-bold">Ukázka formuláře bez odeslání</h2><p className="mt-3 text-muted">Údaje zůstávají pouze v této stránce. Text není doručen prodávajícímu.</p><form className="mt-6 grid gap-5" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); setReview(`UKÁZKA PROHLÁŠENÍ — NEODESLÁNO\n\nPříjemce: [doplnit provozovatele a adresu]\n\nOznamuji, že odstupuji od kupní smlouvy k objednávce ${String(data.get('order')).trim()}.\nJméno: ${String(data.get('name')).trim()}\nE-mail: ${String(data.get('email')).trim()}\n\nPřed skutečným podáním doplňte datum objednávky nebo převzetí, identifikaci zboží a další údaje podle finálního vzorového formuláře.`); }}><label className="block">Jméno a příjmení<input className="field mt-2" name="name" autoComplete="name" maxLength={150} required /></label><label className="block">E-mail<input className="field mt-2" name="email" type="email" autoComplete="email" maxLength={200} required /></label><label className="block">Číslo objednávky<input className="field mt-2" name="order" maxLength={100} required /></label><button className="button-primary justify-self-start" type="submit">Připravit ukázku prohlášení</button></form>{review && <div className="mt-7" role="status"><h3 className="text-xl font-bold">Zkontroluj ukázku</h3><pre className="mt-4 whitespace-pre-wrap break-words bg-mist p-4 font-sans">{review}</pre><p className="mt-3 font-bold">Prohlášení nebylo odesláno.</p></div>}</section>;
}

export function App({ path }: { path: string }) {
  const [dialog, setDialog] = useState<string | null>(null);
  const page = infoPages[path];
  const product = products.find((p) => p.id === dialog);
  return <><Header onCart={() => setDialog('cart')} />{path === '/' ? <Home onProduct={setDialog} /> : <main id="hlavni-obsah" tabIndex={-1} className="container-page py-10 lg:py-16"><a className="text-link text-muted" href="/">← Zpět na hlavní stránku</a><div className="max-w-3xl"><h1 className="mt-6 text-4xl leading-tight font-semibold sm:text-5xl">{page?.title ?? 'Stránka nebyla nalezena'}</h1>{page?.draft && <p className="mt-6 border-l-4 border-coral bg-mist p-5 font-semibold">Dokument se připravuje. Tato ukázka nenahrazuje finální podmínky skutečného obchodu.</p>}{page ? page.sections.map((s) => <section key={s.title} className="mt-9"><h2 className="text-2xl font-bold">{s.title}</h2><p className="mt-3 leading-7 text-muted">{s.text}</p>{s.items && <ul className="mt-4 list-disc space-y-3 pl-6">{s.items.map((item) => <li key={item}>{item}</li>)}</ul>}{s.link && <a className="text-link mt-3 text-muted" href={s.link.href}>{s.link.label} →</a>}</section>) : <p className="mt-8">Zkontroluj adresu nebo se vrať na úvodní stránku.</p>}{path === '/odstoupeni-od-smlouvy/' && <WithdrawalDraft />}</div></main>}<Footer />{dialog && <Dialog title={product?.name ?? (dialog === 'posca' ? 'Fixy POSCA' : 'Vymalujsi se připravuje')} onClose={() => setDialog(null)}><p className="leading-7">{product ? `Ukázka knihy ${product.name} značky Hachette. Cena ${product.price} je ilustrační. Konkrétní vydání, jazyk, dostupnost a údaje výrobce doplníme před otevřením obchodu.` : dialog === 'posca' ? 'V obchodě počítáme s fixy POSCA. Konkrétní řady, šířky hrotů, barvy, ceny a informace k bezpečnému použití doplníme před otevřením.' : 'Objednávky ani platby zatím nepřijímáme. Prohlížíš si statickou ukázku obchodu.'}</p><a className="text-link mt-5 text-muted" href="/kontakt/">Kontakt a provozovatel →</a></Dialog>}</>;
}


