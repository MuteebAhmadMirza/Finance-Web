import mongoose, { Schema, Document } from 'mongoose';

export interface ISubscription extends Document {
    userId: string;
    name: string;
    amount: number;
    billingCycle: 'Monthly' | 'Yearly';
    nextBillingDate: Date;
    category: string;
    status: 'Active' | 'Cancelled';
}

const SubscriptionSchema = new Schema<ISubscription>({
    userId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    amount: { type: Number, required: true },
    billingCycle: { type: String, enum: ['Monthly', 'Yearly'], required: true },
    nextBillingDate: { type: Date, required: true },
    category: { type: String, required: true },
    status: { type: String, enum: ['Active', 'Cancelled'], default: 'Active' }
}, { timestamps: true });

export const Subscription = mongoose.model<ISubscription>('Subscription', SubscriptionSchema);
