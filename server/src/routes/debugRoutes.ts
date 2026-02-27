import express from 'express';
import { Expense } from '../models/Expense';
import { User } from '../models/User';

const router = express.Router();

// Debug endpoint to check data
router.get('/check-data', async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const expenseCount = await Expense.countDocuments();

        const users = await User.find().limit(1);
        const expenses = await Expense.find().limit(3);

        res.json({
            userCount,
            expenseCount,
            sampleUser: users[0],
            sampleExpenses: expenses,
            message: 'Data check complete'
        });
    } catch (error) {
        res.status(500).json({ error: 'Error checking data', details: error });
    }
});

export default router;
