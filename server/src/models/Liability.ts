import mongoose, { Schema, Document } from 'mongoose';

export interface ILiability extends Document {
    userId: string;
    name: string;
    amount: number;
    category: 'Credit Card' | 'Loan' | 'Mortgage' | 'Other';
    interestRate?: number;
}

const LiabilitySchema = new Schema<ILiability>({
    userId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String, enum: ['Credit Card', 'Loan', 'Mortgage', 'Other'], required: true },
    interestRate: { type: Number }
}, { timestamps: true });

export const Liability = mongoose.model<ILiability>('Liability', LiabilitySchema);
