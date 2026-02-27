import { Request, Response } from 'express';
import { Income } from '../models/Income';

export const getIncomes = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const incomes = await Income.find({ userId }).sort({ date: -1 });
        res.json(incomes);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching incomes', error });
    }
};

export const addIncome = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { source, amount, category, date } = req.body;

        const newIncome = new Income({
            userId,
            source,
            amount: Number(amount),
            category,
            date: new Date(date)
        });

        await newIncome.save();
        res.status(201).json(newIncome);
    } catch (error) {
        res.status(500).json({ message: 'Error adding income', error });
    }
};

export const updateIncome = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;
        const updates = req.body;

        const income = await Income.findOneAndUpdate(
            { _id: id, userId },
            updates,
            { new: true }
        );

        if (!income) {
            return res.status(404).json({ message: 'Income not found' });
        }

        res.json(income);
    } catch (error) {
        res.status(500).json({ message: 'Error updating income', error });
    }
};

export const deleteIncome = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const income = await Income.findOneAndDelete({ _id: id, userId });

        if (!income) {
            return res.status(404).json({ message: 'Income not found' });
        }

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting income', error });
    }
};
