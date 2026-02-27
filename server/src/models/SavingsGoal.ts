import mongoose, { Schema, Document } from 'mongoose';

export interface ISavingsGoal extends Document {
    userId: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    deadline: Date;
    category: string;
}

const SavingsGoalSchema = new Schema<ISavingsGoal>({
    userId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    targetAmount: { type: Number, required: true },
    currentAmount: { type: Number, default: 0 },
    deadline: { type: Date, required: true },
    category: { type: String, required: true }
}, { timestamps: true });

export const SavingsGoal = mongoose.model<ISavingsGoal>('SavingsGoal', SavingsGoalSchema);
