import { useEffect, useState } from 'react';
import { HeartPulse } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import GiveFeedback from './pages/GiveFeedback';
import AllFeedback from './pages/AllFeedback';
import Analytics from './pages/Analytics';
import About from './pages/About';
const PAGES = { home: ['Dashboard', Home], give: ['Give Feedback', GiveFeedback], all: ['All Feedback', AllFeedback], analytics: ['Analytics', Analytics], about: ['About', About] };
const read = () => { const h = location.hash.slice(1); return Object.hasOwn(PAGES, h) ? h : 'home'; };
export default function App() {
  const [page, setPage] = useState(read);
  useEffect(() => { const f = () => setPage(read()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  const Page = PAGES[page][1];
  return <>
    <header><a className="logo" href="#home"><HeartPulse color="#ff6f61" /> Campus Pulse</a>
      <nav>{Object.entries(PAGES).map(([k, [label]]) => <a key={k} href={`#${k}`} aria-current={k === page ? 'page' : undefined}>{label}</a>)}</nav></header>
    <main><Page go={p => { location.hash = p; }} /></main>
    <Toaster position="top-right" />
  </>;
}
