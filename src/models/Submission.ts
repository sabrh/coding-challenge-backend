import mongoose, { Document, Schema } from 'mongoose';

export interface ISubmission extends Document {
  userId: mongoose.Types.ObjectId;
  challengeId: mongoose.Types.ObjectId;
  code: string;
  language: string;
  isCorrect: boolean;
  executionTime: number;
  score: number;
  feedback: string;
}

const submissionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  challengeId: { type: Schema.Types.ObjectId, ref: 'Challenge', required: true },
  code: { type: String, required: true },
  language: { type: String, required: true },
  isCorrect: { type: Boolean, required: true },
  executionTime: Number,
  score: Number,
  feedback: String
}, { timestamps: true });

export default mongoose.model<ISubmission>('Submission', submissionSchema);