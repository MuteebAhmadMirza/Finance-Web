import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import { connectDB } from './config/database';
import expensesRoutes from './routes/expensesRoutes';
import budgetRoutes from './routes/budgetRoutes';
import incomeRoutes from './routes/incomeRoutes';
import goalsRoutes from './routes/goalsRoutes';
import authRoutes from './routes/authRoutes';
import subscriptionsRoutes from './routes/subscriptionsRoutes';
import assetsRoutes from './routes/assetsRoutes';
import aiRoutes from './routes/aiRoutes';
import debugRoutes from './routes/debugRoutes';
import { authenticate } from './middleware/authMiddleware';

// Connect to MongoDB
connectDB();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Debug route (no auth required)
app.use('/api/debug', debugRoutes);

// Auth routes (no auth required)
app.use('/api/auth', authRoutes);
app.use('/api/expenses', authenticate, expensesRoutes);
app.use('/api/budgets', authenticate, budgetRoutes);
app.use('/api/incomes', authenticate, incomeRoutes);
app.use('/api/goals', authenticate, goalsRoutes);
app.use('/api/subscriptions', authenticate, subscriptionsRoutes);
app.use('/api/wealth', authenticate, assetsRoutes);
app.use('/api/ai', authenticate, aiRoutes);

app.get('/', (req, res) => {
    res.send('Finance API is running');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
