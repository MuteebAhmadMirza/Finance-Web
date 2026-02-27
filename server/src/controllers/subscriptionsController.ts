import { Request, Response } from 'express';
import { Subscription } from '../models/Subscription';

export const getSubscriptions = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const subscriptions = await Subscription.find({ userId }).sort({ nextBillingDate: 1 });
        res.json(subscriptions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching subscriptions', error });
    }
};

export const addSubscription = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { name, amount, billingCycle, nextBillingDate, category, status } = req.body;

        const newSubscription = new Subscription({
            userId,
            name,
            amount: Number(amount),
            billingCycle,
            nextBillingDate: new Date(nextBillingDate),
            category,
            status: status || 'Active'
        });

        await newSubscription.save();
        res.status(201).json(newSubscription);
    } catch (error) {
        res.status(500).json({ message: 'Error adding subscription', error });
    }
};

export const updateSubscription = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;
        const updates = req.body;

        const subscription = await Subscription.findOneAndUpdate(
            { _id: id, userId },
            updates,
            { new: true }
        );

        if (!subscription) {
            return res.status(404).json({ message: 'Subscription not found' });
        }

        res.json(subscription);
    } catch (error) {
        res.status(500).json({ message: 'Error updating subscription', error });
    }
};

export const deleteSubscription = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const subscription = await Subscription.findOneAndDelete({ _id: id, userId });

        if (!subscription) {
            return res.status(404).json({ message: 'Subscription not found' });
        }

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting subscription', error });
    }
};
