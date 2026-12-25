import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { Stars, Guard, Empty, State } from '../components/ui';
import useFetch from '../hooks/useFetch';
import { api, message } from '../services/api';
import { SUBJECTS } from '../utils/constants';
export default function AllFeedback({ go }) {
  const [f, setF] = useState({ search: '', subject: '', rating: '', sort: 'newest' });
  const q = useFetch(() => api.list(f), [f]);
  const bind = k => ({ 'aria-label': k, value: f[k], onChange: e => setF({ ...f, [k]: e.target.value }) });
  async function remove(id) {
    if (!window.confirm('Delete this feedback?')) return;
    try { await api.remove(id); toast.success('Feedback deleted'); q.retry(); } catch (e) { toast.error(message(e)); }
  }
  return <>
    <h2>All feedback</h2>
    <div className="filters">
      <input {...bind('search')} placeholder="Search by student name" />
      <select {...bind('subject')}><option value="">All subjects</option>{SUBJECTS.map(s => <option key={s}>{s}</option>)}</select>
      <select {...bind('rating')}><option value="">All ratings</option>{[5,4,3,2,1].map(n => <option key={n} value={n}>{n} stars</option>)}</select>
      <select {...bind('sort')}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select>
    </div>
    <Guard query={q}>{rows => rows.length ? <div className="grid">{rows.map(r =>
      <article className="card" key={r._id}><h3>{r.studentName}</h3><p className="tag">{r.subject}</p><Stars value={r.rating} />
        <p>{r.comments}</p><footer>{new Date(r.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}
          <button aria-label={`Delete feedback from ${r.studentName}`} onClick={() => remove(r._id)}><Trash2 size={18} /></button></footer></article>)}</div>
      : f.search || f.subject || f.rating ? <State pose="thinking" title="No feedback matches these filters" /> : <Empty go={go} />}
    </Guard>
  </>;
}
