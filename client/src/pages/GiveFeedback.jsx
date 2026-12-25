import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Stars, State } from '../components/ui';
import Milo from '../assets/milo/Milo';
import { api, message } from '../services/api';
import { SUBJECTS, RATING_TEXT } from '../utils/constants';
const blank = { studentName: '', subject: '', rating: 0, comments: '' };
export default function GiveFeedback({ go }) {
  const [f, setF] = useState(blank), [errors, setErrors] = useState({}), [busy, setBusy] = useState(false), [done, setDone] = useState(false);
  const lock = useRef(false);
  const set = (k, v) => { setF(x => ({ ...x, [k]: v })); setErrors(x => ({ ...x, [k]: '' })); };
  async function submit(e) {
    e.preventDefault();
    if (lock.current) return;
    const bad = {};
    if (!f.studentName.trim()) bad.studentName = 'Enter your name';
    if (!f.subject) bad.subject = 'Choose a subject';
    if (!f.rating) bad.rating = 'Pick a star rating';
    if (!f.comments.trim()) bad.comments = 'Write a comment';
    setErrors(bad);
    if (Object.keys(bad).length) return;
    lock.current = true; setBusy(true);
    try { await api.create(f); toast.success('Feedback submitted'); setDone(true); }
    catch (err) { toast.error(message(err)); }
    finally { lock.current = false; setBusy(false); }
  }
  if (done) return <State pose="happy" title="Thank you! Your voice makes a difference."><button className="btn" onClick={() => go('home')}>Back to dashboard</button></State>;
  const err = k => errors[k] && <small role="alert">{errors[k]}</small>;
  return <div className="split">
    <form className="card" onSubmit={submit} noValidate>
      <h2>Give feedback</h2>
      <label>Student name<input value={f.studentName} maxLength={60} placeholder="Your full name" onChange={e => set('studentName', e.target.value)} />{err('studentName')}</label>
      <label>Subject<select value={f.subject} onChange={e => set('subject', e.target.value)}><option value="">Choose a subject</option>{SUBJECTS.map(s => <option key={s}>{s}</option>)}</select>{err('subject')}</label>
      <fieldset><legend>Rating</legend><Stars value={f.rating} onChange={n => set('rating', n)} />
        <p aria-live="polite">{f.rating ? `${f.rating} of 5: ${RATING_TEXT[f.rating]}` : 'Select a star'}</p>{err('rating')}</fieldset>
      <label>Comments<textarea rows="5" maxLength={500} value={f.comments} placeholder="What helped you learn, and what could be better?" onChange={e => set('comments', e.target.value)} /><span>{f.comments.length}/500</span>{err('comments')}</label>
      <button className="btn" disabled={busy}>{busy ? 'Submitting...' : 'Submit Feedback'}</button>
      <button type="button" className="btn ghost" disabled={busy} onClick={() => { setF(blank); setErrors({}); }}>Reset Form</button>
    </form>
    <Milo pose={f.rating ? 'thanks' : 'feedback'} />
  </div>;
}
