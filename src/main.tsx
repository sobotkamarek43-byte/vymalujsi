import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

const root = document.getElementById('root');
if (!root) throw new Error('Missing application root');
const current = window.location.pathname.replace(/index\.html$/, '');
const path = current === '/' ? '/' : `${current.replace(/\/$/, '')}/`;
if (root.querySelector('header')) hydrateRoot(root, <App path={path} />);
else createRoot(root).render(<App path={path} />);
