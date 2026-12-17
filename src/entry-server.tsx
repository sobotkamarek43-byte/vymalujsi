import { renderToString } from 'react-dom/server';
import { App } from './App';
import { infoPages } from './content';

export const routes = ['/', ...Object.keys(infoPages)];
export function render(path: string) {
  return {
    html: renderToString(<App path={path} />),
    title: path === '/' ? 'Vymalujsi – Omalovánky podle čísel Hachette a fixy POSCA' : `${infoPages[path]?.title ?? 'Stránka nebyla nalezena'} | Vymalujsi`,
    description: path === '/' ? 'Objev omalovánky podle čísel Hachette a fixy POSCA. Vyzkoušej si vybarvování a najdi svůj další barevný příběh. Ukázka připravovaného obchodu Vymalujsi.' : infoPages[path]?.description ?? 'Požadovaná stránka není dostupná.',
  };
}
