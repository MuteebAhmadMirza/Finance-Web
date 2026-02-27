import { Request, Response } from 'express';
import { SavingsGoal } from '../models/SavingsGoal';

export const getGoals = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const goals = await SavingsGoal.find({ userId }).sort({ deadline: 1 });
        res.json(goals);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching goals', error });
    }
};

export const addGoal = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { name, targetAmount, currentAmount, deadline, category } = req.body;

        const newGoal = new SavingsGoal({
            userId,
            name,
            targetAmount: Number(targetAmount),
            currentAmount: Number(currentAmount) || 0,
            deadline: new Date(deadline),
            category
        });

        await newGoal.save();
        res.status(201).json(newGoal);
    } catch (error) {
        res.status(500).json({ message: 'Error adding goal', error });
    }
};

export const updateGoal = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;
        const updates = req.body;

        const goal = await SavingsGoal.findOneAndUpdate(
            { _id: id, userId },
            updates,
            { new: true }
        );

        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }

        res.json(goal);
    } catch (error) {
        res.status(500).json({ message: 'Error updating goal', error });
    }
};

export const deleteGoal = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const goal = await SavingsGoal.findOneAndDelete({ _id: id, userId });

        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting goal', error });
    }
};
