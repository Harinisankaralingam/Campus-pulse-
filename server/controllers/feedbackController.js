import mongoose from 'mongoose';
import Feedback from '../models/Feedback.js';
const fail = (status, message) => Object.assign(new Error(message), { status });
const checkId = id => { if (!mongoose.isValidObjectId(id)) throw fail(400, 'Invalid feedback ID'); };
const round = n => Math.round((n || 0) * 100) / 100;

export async function list(req, res) {
  const { subject, rating, search, sort } = req.query, q = {};
  if (subject) q.subject = String(subject);
  if (rating) { const n = Number(rating); if (![1,2,3,4,5].includes(n)) throw fail(400, 'Rating filter must be 1 to 5'); q.rating = n; }
  if (search) q.studentName = { $regex: String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  res.json(await Feedback.find(q).sort({ createdAt: sort === 'oldest' ? 1 : -1 }));
}
export async function getOne(req, res) {
  checkId(req.params.id);
  const doc = await Feedback.findById(req.params.id);
  if (!doc) throw fail(404, 'Feedback not found');
  res.json(doc);
}
export async function create(req, res) {
  const { studentName, subject, rating, comments } = req.body || {};
  res.status(201).json(await Feedback.create({ studentName, subject, rating, comments }));
}
export async function remove(req, res) {
  checkId(req.params.id);
  if (!await Feedback.findByIdAndDelete(req.params.id)) throw fail(404, 'Feedback not found');
  res.json({ message: 'Feedback deleted' });
}
export async function stats(req, res) {
  const [a] = await Feedback.aggregate([{ $group: { _id: null, total: { $sum: 1 }, avg: { $avg: '$rating' }, subjects: { $addToSet: '$subject' } } }]);
  const dist = await Feedback.aggregate([{ $group: { _id: '$rating', count: { $sum: 1 } } }]);
  res.json({
    total: a?.total || 0, average: round(a?.avg), subjects: a?.subjects.length || 0,
    recent: await Feedback.countDocuments({ createdAt: { $gte: new Date(Date.now() - 7 * 864e5) } }),
    distribution: [1,2,3,4,5].map(r => ({ rating: `${r}★`, count: dist.find(d => d._id === r)?.count || 0 }))
  });
}
export async function subjects(req, res) {
  const rows = await Feedback.aggregate([{ $group: { _id: '$subject', count: { $sum: 1 }, average: { $avg: '$rating' } } }, { $sort: { _id: 1 } }]);
  res.json(rows.map(r => ({ subject: r._id, count: r.count, average: round(r.average) })));
}
