import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  profile: {
    skillLevel: 'beginner' | 'intermediate' | 'advanced';
    preferredLanguages: string[];
    totalPoints: number;
    streak: number;
  };
  createdAt: Date;
}

const userSchema = new Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profile: {
    skillLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    preferredLanguages: [{ type: String }],
    totalPoints: { type: Number, default: 0 },
    streak: { type: Number, default: 0 }
  }
}, { timestamps: true });

export default mongoose.model<IUser>('User', userSchema);