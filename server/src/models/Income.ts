import mongoose, { Schema, Document } from 'mongoose';

export interface IIncome extends Document {
    userId: string;
    source: string;
    amount: number;
    category: string;
    date: Date;
}

const IncomeSchema = new Schema<IIncome>({
    userId: { type: String, required: true, index: true },
    source: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    date: { type: Date, required: true }
}, { timestamps: true });

export const Income = mongoose.model<IIncome>('Income', IncomeSchema);
