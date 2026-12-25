import { Star } from 'lucide-react';
import Milo from '../assets/milo/Milo';
export const Stars = ({ value, onChange }) => (
  <span className="stars">{[1,2,3,4,5].map(n => {
    const icon = <Star size={onChange ? 38 : 18} fill={n <= value ? '#ffcc33' : 'none'} color={n <= value ? '#e0a800' : '#9aa7d0'} />;
    return onChange
      ? <button type="button" key={n} aria-label={`${n} star${n > 1 ? 's' : ''}`} aria-pressed={value === n} onClick={() => onChange(n)}>{icon}</button>
      : <span key={n}>{icon}</span>;
  })}</span>
);
export const State = ({ pose, title, children }) => (
  <div className="card state" role="status"><Milo pose={pose} size={190} /><h2>{title}</h2>{children}</div>
);
export function Guard({ query, children }) {
  if (query.loading) return <State pose="thinking" title="Loading..." />;
  if (query.error) return <State pose="error" title="Something went wrong"><p>{query.error}</p><button className="btn" onClick={query.retry}>Retry</button></State>;
  return children(query.data);
}
export const Empty = ({ go }) => <State pose="empty" title="No feedback yet!"><button className="btn" onClick={() => go('give')}>Submit the first feedback</button></State>;
