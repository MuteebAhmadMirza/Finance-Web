import mongoose, { Schema, Document } from 'mongoose';

export interface IAsset extends Document {
    userId: string;
    name: string;
    value: number;
    category: 'Cash' | 'Real Estate' | 'Stocks' | 'Crypto' | 'Vehicle' | 'Other';
    notes?: string;
}

const AssetSchema = new Schema<IAsset>({
    userId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    value: { type: Number, required: true },
    category: { type: String, enum: ['Cash', 'Real Estate', 'Stocks', 'Crypto', 'Vehicle', 'Other'], required: true },
    notes: { type: String }
}, { timestamps: true });

export const Asset = mongoose.model<IAsset>('Asset', AssetSchema);
