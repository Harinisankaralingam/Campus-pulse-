import Milo from '../assets/milo/Milo';
import { Guard, Empty } from '../components/ui';
import useFetch from '../hooks/useFetch';
import { api } from '../services/api';
export default function Home({ go }) {
  const q = useFetch(api.stats);
  return <>
    <section className="hero">
      <div><h1>Your Voice Matters!</h1><p>Help us make learning better, one feedback at a time.</p>
        <button className="btn coral" onClick={() => go('give')}>Share Your Feedback</button></div>
      <Milo pose="welcome" size={300} />
    </section>
    <Guard query={q}>{s => s.total === 0 ? <Empty go={go} /> :
      <div className="grid">{[['Total feedback', s.total], ['Average rating', `${s.average} / 5`], ['Subjects reviewed', s.subjects], ['New in last 7 days', s.recent]].map(([k, v]) =>
        <div className="card stat" key={k}><strong>{v}</strong>{k}</div>)}</div>}
    </Guard>
  </>;
}
