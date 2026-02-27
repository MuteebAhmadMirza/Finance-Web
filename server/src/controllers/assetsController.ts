import { Request, Response } from 'express';
import { Asset } from '../models/Asset';
import { Liability } from '../models/Liability';

// Assets
export const getAssets = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const assets = await Asset.find({ userId });
        res.json(assets);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching assets', error });
    }
};

export const addAsset = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { name, value, category, notes } = req.body;

        const newAsset = new Asset({
            userId,
            name,
            value: Number(value),
            category,
            notes
        });

        await newAsset.save();
        res.status(201).json(newAsset);
    } catch (error) {
        res.status(500).json({ message: 'Error adding asset', error });
    }
};

export const deleteAsset = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const asset = await Asset.findOneAndDelete({ _id: id, userId });

        if (!asset) {
            return res.status(404).json({ message: 'Asset not found' });
        }

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting asset', error });
    }
};

// Liabilities
export const getLiabilities = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const liabilities = await Liability.find({ userId });
        res.json(liabilities);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching liabilities', error });
    }
};

export const addLiability = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { name, amount, category, interestRate } = req.body;

        const newLiability = new Liability({
            userId,
            name,
            amount: Number(amount),
            category,
            interestRate: interestRate ? Number(interestRate) : undefined
        });

        await newLiability.save();
        res.status(201).json(newLiability);
    } catch (error) {
        res.status(500).json({ message: 'Error adding liability', error });
    }
};

export const deleteLiability = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const liability = await Liability.findOneAndDelete({ _id: id, userId });

        if (!liability) {
            return res.status(404).json({ message: 'Liability not found' });
        }

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting liability', error });
    }
};
