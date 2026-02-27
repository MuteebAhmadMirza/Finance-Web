import { Request, Response } from 'express';
import { Budget } from '../models/Budget';

export const getBudgets = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const budgets = await Budget.find({ userId });
        res.json(budgets);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching budgets', error });
    }
};

export const addBudget = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { category, limit } = req.body;

        const newBudget = new Budget({
            userId,
            category,
            limit: Number(limit),
            spent: 0
        });

        await newBudget.save();
        res.status(201).json(newBudget);
    } catch (error) {
        res.status(500).json({ message: 'Error adding budget', error });
    }
};

export const deleteBudget = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const budget = await Budget.findOneAndDelete({ _id: id, userId });

        if (!budget) {
            return res.status(404).json({ message: 'Budget not found' });
        }

        res.json({ message: 'Budget deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting budget', error });
    }
};
