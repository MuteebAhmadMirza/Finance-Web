import mongoose, { Schema, Document } from 'mongoose';

export interface IBudget extends Document {
    userId: string;
    category: string;
    limit: number;
    spent: number;
}

const BudgetSchema = new Schema<IBudget>({
    userId: { type: String, required: true, index: true },
    category: { type: String, required: true },
    limit: { type: Number, required: true },
    spent: { type: Number, default: 0 }
}, { timestamps: true });

export const Budget = mongoose.model<IBudget>('Budget', BudgetSchema);
