import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { Guard, Empty } from '../components/ui';
import Milo from '../assets/milo/Milo';
import useFetch from '../hooks/useFetch';
import { api } from '../services/api';
const Chart = ({ title, data, x, y, color, max }) => (
  <div className="card"><h3>{title}</h3><ResponsiveContainer height={280}><BarChart data={data} layout={x === 'subject' ? 'vertical' : 'horizontal'}>
    {x === 'subject' ? <><XAxis type="number" allowDecimals={false} domain={[0, max || 'auto']} /><YAxis type="category" dataKey={x} width={120} tick={{ fontSize: 11 }} /></>
      : <><XAxis dataKey={x} /><YAxis allowDecimals={false} /></>}
    <Tooltip /><Bar dataKey={y} fill={color} radius={6} /></BarChart></ResponsiveContainer></div>
);
export default function Analytics({ go }) {
  const q = useFetch(() => Promise.all([api.stats(), api.subjects()]));
  return <Guard query={q}>{([s, subs]) => s.total === 0 ? <Empty go={go} /> : <>
    <div className="head"><div><h2>Analytics</h2><p><b>{s.total}</b> responses, average rating <b>{s.average} / 5</b></p></div><Milo pose="analytics" size={170} /></div>
    <div className="grid wide">
      <Chart title="Rating distribution" data={s.distribution} x="rating" y="count" color="#2448d8" />
      <Chart title="Feedback per subject" data={subs} x="subject" y="count" color="#35c99a" />
      <Chart title="Average rating by subject" data={subs} x="subject" y="average" color="#ff6f61" max={5} />
    </div></>}
  </Guard>;
}
