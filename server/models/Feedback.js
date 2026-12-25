import mongoose from 'mongoose';
export const SUBJECTS = ['Data Structures','Java Programming','Database Management Systems','Web Technology','Artificial Intelligence','Computer Networks','Other'];
const text = (label, max) => ({ type: String, required: [true, `${label} is required`], trim: true, maxlength: [max, `${label} is too long`] });
export default mongoose.model('Feedback', new mongoose.Schema({
  studentName: text('Student name', 60),
  subject: { type: String, required: [true, 'Subject is required'], enum: SUBJECTS },
  rating: { type: Number, required: [true, 'Rating is required'], min: 1, max: 5, validate: { validator: Number.isInteger, message: 'Rating must be a whole number' } },
  comments: text('Comments', 500)
}, { timestamps: true }));
