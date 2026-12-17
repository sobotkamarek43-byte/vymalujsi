import { useEffect, useRef, useState } from 'react';
import paths from './owl.json';

const regions = paths.filter((p) => p.rank !== null);
const allIds = regions.map((p) => p.id);
const legend = ['Modrá', 'Tyrkysová', 'Korálová', 'Žlutá', 'Zelená', 'Světle modrá'];
const labels = [[6, 62, 70], [6, 555, 70], [6, 320, 36], [2, 320, 86], [1, 232, 240], [1, 402, 240], [3, 320, 229], [3, 286, 278], [3, 327, 320], [4, 91, 359], [4, 450, 393], [4, 450, 449], [5, 129, 216], [5, 511, 216], [5, 487, 457], [5, 228, 468], [2, 320, 411], [3, 162, 405]];

export function Painting() {
  const [painted, setPainted] = useState<Set<string>>(() => new Set(allIds));
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const [visible, setVisible] = useState(true);
  const elapsed = useRef(0);
  const figure = useRef<HTMLElement>(null);
  const tap = useRef<{ id: string; pointer: number; x: number; y: number } | null>(null);

  useEffect(() => {
    setReady(true);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!preference.matches) { setPainted(new Set()); setPlaying(true); }
    const onChange = () => { if (preference.matches) { setPlaying(false); setPainted(new Set(allIds)); } };
    const onHidden = () => { if (document.hidden) setPlaying(false); };
    preference.addEventListener('change', onChange);
    document.addEventListener('visibilitychange', onHidden);
    return () => { preference.removeEventListener('change', onChange); document.removeEventListener('visibilitychange', onHidden); };
  }, []);

  useEffect(() => {
    if (!figure.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px 0px' });
    observer.observe(figure.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setInterval(() => {
      elapsed.current += 100;
      if (elapsed.current >= 14000) { elapsed.current = 0; setPainted(new Set()); return; }
      if (elapsed.current < 2000) return;
      const count = Math.min(allIds.length, Math.floor(((elapsed.current - 2000) / 8000) * allIds.length));
      setPainted((previous) => {
        const next = new Set(previous);
        allIds.slice(0, count).forEach((id) => next.add(id));
        return next.size === previous.size ? previous : next;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing, visible]);

  function paint(id: string) {
    setPlaying(false);
    setPainted((previous) => previous.has(id) ? previous : new Set(previous).add(id));
  }
  function paintNext() {
    const next = allIds.find((id) => !painted.has(id));
    if (next) { paint(next); setAnnouncement(`Vybarveno ${painted.size + 1} z ${allIds.length} políček.`); }
    else setAnnouncement('Celý obrázek je vybarvený. Tlačítkem Znovu můžeš začít od začátku.');
  }
  function toggle() {
    if (!playing) {
      if (painted.size === allIds.length) { setPainted(new Set()); elapsed.current = 0; }
      else elapsed.current = 2000 + (painted.size / allIds.length) * 8000;
    }
    setPlaying(!playing);
  }

  return <figure ref={figure} id="omalovanka" className="min-w-0 bg-white p-2 text-ink sm:p-5" aria-labelledby="painting-title">
    <figcaption id="painting-title" className="sr-only">Interaktivní omalovánka sovy podle čísel</figcaption>
    <svg viewBox="0 0 640 540" className="block h-auto w-full [touch-action:pan-y_pinch-zoom]" role="img" aria-labelledby="owl-title owl-description"
      onPointerCancel={() => { tap.current = null; }}
      onPointerUp={(event) => {
        const start = tap.current;
        tap.current = null;
        if (start && event.isPrimary && start.pointer === event.pointerId && Math.hypot(event.clientX - start.x, event.clientY - start.y) <= 10) paint(start.id);
      }}>
      <title id="owl-title">Sova mezi květinami</title>
      <desc id="owl-description">Omalovánka se šesti barvami. Jednotlivá pole můžeš vybarvit dotykem, kurzorem nebo tlačítkem Další políčko pod obrázkem.</desc>
      {paths.map((path) => <g key={path.id} transform={`translate(${path.x} ${path.y})`} aria-hidden="true">
        <path d={path.d} fill={path.rank === null || painted.has(path.id) ? path.color : '#ffffff'}
          className={path.rank !== null ? 'coloring-region cursor-crosshair' : ''}
          onPointerEnter={path.rank !== null ? (event) => { if (event.pointerType === 'mouse') paint(path.id); } : undefined}
          onPointerDown={path.rank !== null ? (event) => {
            if (!event.isPrimary) { tap.current = null; return; }
            tap.current = { id: path.id, pointer: event.pointerId, x: event.clientX, y: event.clientY };
          } : undefined} />
      </g>)}
      {labels.map(([number, x, y]) => <g key={`${x}-${y}`} className="pointer-events-none" aria-hidden="true">
        <rect x={x - 11} y={y - 12} width="22" height="25" rx="8" fill="white" />
        <text x={x} y={y + 6} fontSize="16" fontWeight="600" fill="#182c43" textAnchor="middle">{number}</text>
      </g>)}
    </svg>
    <ol className="mt-3 flex flex-wrap justify-center gap-2 sm:gap-3" aria-label="Barevná legenda">
      {legend.map((name, i) => <li key={name} className="flex items-center gap-1.5"><span className={`palette-swatch swatch-${i + 1}`} aria-hidden="true" /><span>{i + 1}<span className="sr-only"> {name}</span></span></li>)}
    </ol>
    <p id="painting-help" className="mt-3 text-center text-muted"><span className="sm:hidden">Klepni na políčko a přidej mu barvu.</span><span className="hidden sm:inline">Přejeď přes políčko nebo na něj klepni.</span></p>
    <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" aria-label="Ovládání omalovánky">
      <button className="button-secondary flex-1" type="button" disabled={!ready} onClick={toggle} aria-pressed={playing} aria-label={playing ? 'Pozastavit animaci' : 'Spustit animaci'}><span className="sm:hidden">{playing ? 'Pozastavit' : 'Spustit'}</span><span className="hidden sm:inline">{playing ? 'Pozastavit animaci' : 'Spustit animaci'}</span></button>
      <button className="button-secondary flex-1" type="button" disabled={!ready} onClick={paintNext} aria-describedby="painting-help">Další políčko</button>
      <button className="button-secondary flex-1" type="button" disabled={!ready} onClick={() => { setPlaying(false); setPainted(new Set(allIds)); setAnnouncement('Celý obrázek je vybarvený.'); }}>Vybarvit vše</button>
      <button className="button-secondary flex-1" type="button" disabled={!ready} onClick={() => { setPlaying(false); elapsed.current = 0; setPainted(new Set()); setAnnouncement('Obrázek je připravený pro nové vybarvování.'); }}>Znovu</button>
    </div>
    <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
    <noscript><p className="mt-3">Pro interaktivní vybarvování zapni JavaScript. Hotový obrázek si můžeš prohlédnout i bez něj.</p></noscript>
  </figure>;
}
