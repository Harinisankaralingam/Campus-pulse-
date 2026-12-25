import { useEffect, useState } from 'react';
import { message } from '../services/api';
export default function useFetch(fn, deps = []) {
  const [state, set] = useState({ loading: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    let live = true;
    set({ loading: true });
    fn().then(data => live && set({ data }), e => live && set({ error: message(e) }));
    return () => { live = false; };
  }, [...deps, n]);
  return { ...state, retry: () => setN(x => x + 1) };
}
