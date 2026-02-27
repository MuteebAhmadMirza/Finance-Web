import { Request, Response } from 'express';
import { Expense } from '../models/Expense';
import { Income } from '../models/Income';
import { Asset } from '../models/Asset';
import { Liability } from '../models/Liability';
import { Subscription } from '../models/Subscription';

export const chatWithAi = async (req: Request, res: Response) => {
    try {
        const { message } = req.body;
        const userId = (req as any).user.id;

        const lowerMessage = message.toLowerCase();
        let response = "I'm not sure how to answer that yet. Try asking about your expenses, savings, or net worth.";

        // Simple intent matching with MongoDB queries
        if (lowerMessage.includes('spend') || lowerMessage.includes('expense')) {
            const expenses = await Expense.find({ userId });
            const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
            response = `You have recorded a total of PKR ${totalExpenses.toLocaleString()} in expenses.`;

            if (lowerMessage.includes('food')) {
                const foodExpenses = expenses
                    .filter(e => e.category.toLowerCase() === 'food')
                    .reduce((sum, e) => sum + e.amount, 0);
                response = `You have spent PKR ${foodExpenses.toLocaleString()} on Food.`;
            }
        } else if (lowerMessage.includes('income') || lowerMessage.includes('earn')) {
            const incomes = await Income.find({ userId });
            const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
            response = `Your total recorded income is PKR ${totalIncome.toLocaleString()}.`;
        } else if (lowerMessage.includes('net worth') || lowerMessage.includes('wealth')) {
            const assets = await Asset.find({ userId });
            const liabilities = await Liability.find({ userId });
            const totalAssets = assets.reduce((sum, a) => sum + a.value, 0);
            const totalLiabilities = liabilities.reduce((sum, l) => sum + l.amount, 0);
            const netWorth = totalAssets - totalLiabilities;
            response = `Your current net worth is PKR ${netWorth.toLocaleString()} (Assets: ${totalAssets.toLocaleString()} - Liabilities: ${totalLiabilities.toLocaleString()}).`;
        } else if (lowerMessage.includes('subscription')) {
            const subscriptions = await Subscription.find({ userId, status: 'Active' });
            const monthlyCost = subscriptions.reduce((sum, s) =>
                sum + (s.billingCycle === 'Monthly' ? s.amount : s.amount / 12), 0
            );
            response = `You have ${subscriptions.length} active subscriptions costing approximately PKR ${monthlyCost.toLocaleString(undefined, { maximumFractionDigits: 0 })} per month.`;
        } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            response = "Hello! I'm FinBot, your personal financial assistant. Ask me about your spending, savings, or net worth!";
        }

        // Simulate AI thinking delay
        setTimeout(() => {
            res.json({ response });
        }, 500);

    } catch (error) {
        res.status(500).json({ message: 'Error processing AI request', error });
    }
};
