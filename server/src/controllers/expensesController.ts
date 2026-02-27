import { Request, Response } from 'express';
import { Expense } from '../models/Expense';

// GET all expenses for the authenticated user
export const getExpenses = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id; // From JWT middleware
        const expenses = await Expense.find({ userId }).sort({ date: -1 });
        res.json(expenses);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching expenses', error });
    }
};

// POST create new expense
export const addExpense = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { title, amount, category, date } = req.body;

        if (!title || !amount || !category || !date) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const newExpense = new Expense({
            userId,
            title,
            amount: Number(amount),
            category,
            date: new Date(date)
        });

        await newExpense.save();
        res.status(201).json(newExpense);
    } catch (error) {
        res.status(500).json({ message: 'Error adding expense', error });
    }
};

// DELETE expense by ID
export const deleteExpense = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const expense = await Expense.findOneAndDelete({ _id: id, userId });

        if (!expense) {
            return res.status(404).json({ message: 'Expense not found' });
        }

        res.json({ message: 'Expense deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting expense', error });
    }
};
