import mongoose, { Document, Schema } from 'mongoose';

export interface IChallenge extends Document {
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  initialCode: string;
  solution: string;
  testCases: {
    input: string;
    expectedOutput: string;
    isHidden: boolean;
  }[];
  hints: string[];
  aiGenerated: boolean;
  createdBy: mongoose.Types.ObjectId;
}

const challengeSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
  category: { type: String, required: true },
  initialCode: { type: String, required: true },
  solution: { type: String, required: true },
  testCases: [{
    input: String,
    expectedOutput: String,
    isHidden: Boolean
  }],
  hints: [{ type: String }],
  aiGenerated: { type: Boolean, default: false },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model<IChallenge>('Challenge', challengeSchema);