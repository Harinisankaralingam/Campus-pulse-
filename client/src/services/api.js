import axios from 'axios';
const http = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 8000 });
const data = r => r.data;
export const api = {
  list: params => http.get('/feedback', { params }).then(data),
  stats: () => http.get('/feedback/stats').then(data),
  subjects: () => http.get('/feedback/subjects').then(data),
  create: body => http.post('/feedback', body).then(data),
  remove: id => http.delete(`/feedback/${id}`).then(data)
};
export const message = e => e.response?.data?.message || 'Cannot reach the server. Check that the backend is running.';
