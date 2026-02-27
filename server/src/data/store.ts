import fs from 'fs/promises';
import path from 'path';
import { DataStore } from '../types';

const DATA_FILE = path.join(__dirname, 'data.json');

const defaultData: DataStore = {
    expenses: [
        { id: '1', title: 'Monthly Groceries', amount: 45000, category: 'Food', date: '2023-10-01' },
        { id: '2', title: 'Fiber Internet Bill', amount: 4500, category: 'Utilities', date: '2023-10-05' },
        { id: '3', title: 'House Rent', amount: 85000, category: 'Housing', date: '2023-10-01' },
        { id: '4', title: 'Electricity Bill', amount: 22000, category: 'Utilities', date: '2023-10-10' },
        { id: '5', title: 'Car Fuel', amount: 15000, category: 'Transportation', date: '2023-10-12' },
        { id: '6', title: 'Netflix Subscription', amount: 1500, category: 'Entertainment', date: '2023-10-15' },
        { id: '7', title: 'Dining Out', amount: 8500, category: 'Food', date: '2023-10-20' },
        { id: '8', title: 'Gym Membership', amount: 5000, category: 'Other', date: '2023-10-02' },
        { id: '9', title: 'Mobile Balance', amount: 2000, category: 'Utilities', date: '2023-10-25' },
        { id: '10', title: 'Movie Night', amount: 3000, category: 'Entertainment', date: '2023-10-28' },
    ],
    incomes: [
        { id: '1', source: 'Monthly Salary', amount: 250000, category: 'Salary', date: '2023-10-01' },
        { id: '2', source: 'Freelance Project', amount: 50000, category: 'Freelance', date: '2023-10-15' },
        { id: '3', source: 'Investment Returns', amount: 15000, category: 'Investments', date: '2023-10-20' },
    ],
    budgets: [
        { id: '1', category: 'Food', limit: 60000, spent: 53500 },
        { id: '2', category: 'Housing', limit: 90000, spent: 85000 },
        { id: '3', category: 'Utilities', limit: 30000, spent: 28500 },
        { id: '4', category: 'Transportation', limit: 20000, spent: 15000 },
        { id: '5', category: 'Entertainment', limit: 10000, spent: 4500 },
    ],
    savingsGoals: [
        { id: '1', name: 'Emergency Fund', targetAmount: 500000, currentAmount: 250000, deadline: '2024-12-31', category: 'Emergency' },
        { id: '2', name: 'New Car', targetAmount: 2000000, currentAmount: 450000, deadline: '2025-06-30', category: 'Vehicle' },
        { id: '3', name: 'Vacation to Turkey', targetAmount: 300000, currentAmount: 180000, deadline: '2024-08-15', category: 'Travel' },
    ],
    subscriptions: [
        { id: '1', name: 'Netflix', amount: 1500, billingCycle: 'Monthly', nextBillingDate: '2023-11-15', category: 'Entertainment', status: 'Active' },
        { id: '2', name: 'Spotify', amount: 500, billingCycle: 'Monthly', nextBillingDate: '2023-11-20', category: 'Entertainment', status: 'Active' },
        { id: '3', name: 'Amazon Prime', amount: 1000, billingCycle: 'Monthly', nextBillingDate: '2023-11-10', category: 'Entertainment', status: 'Active' },
        { id: '4', name: 'Adobe Creative Cloud', amount: 6000, billingCycle: 'Monthly', nextBillingDate: '2023-11-05', category: 'Software', status: 'Active' },
    ],
    assets: [
        { id: '1', name: 'Savings Account', value: 500000, category: 'Cash' },
        { id: '2', name: 'Stock Portfolio', value: 1200000, category: 'Stocks' },
        { id: '3', name: 'Honda Civic', value: 4500000, category: 'Vehicle' },
    ],
    liabilities: [
        { id: '1', name: 'Credit Card Bill', amount: 45000, category: 'Credit Card' },
        { id: '2', name: 'Car Loan', amount: 1500000, category: 'Loan', interestRate: 12 },
    ],
    users: [
        {
            id: 'u1',
            name: 'Muteeb Ahmad',
            email: 'muteeb@example.com',
            passwordHash: '$2b$10$gvju57FAGRZycJgjWrboF.xj0nqA/CpMwo.hn3stUVblIlQ9iIKBi',
            avatar: 'https://i.pravatar.cc/150?img=58',
        },
    ],
};

const ensureStoreShape = (rawData: Partial<DataStore> | undefined) => {
    let needsSync = false;

    const ensureArray = <T>(value: T[] | undefined, fallback: T[]) => {
        if (Array.isArray(value)) {
            return value;
        }
        needsSync = true;
        return fallback;
    };

    const expenses = ensureArray(rawData?.expenses, defaultData.expenses);
    const budgets = ensureArray(rawData?.budgets, defaultData.budgets);
    const savingsGoals = ensureArray(rawData?.savingsGoals, defaultData.savingsGoals);
    const subscriptions = ensureArray(rawData?.subscriptions, defaultData.subscriptions);
    const assets = ensureArray(rawData?.assets, defaultData.assets);
    const liabilities = ensureArray(rawData?.liabilities, defaultData.liabilities);
    const users = ensureArray(rawData?.users, defaultData.users);
    const incomeSource = ensureArray(rawData?.incomes, defaultData.incomes);

    const incomes = incomeSource.map((income) => {
        if (!income.category) {
            needsSync = true;
            return { ...income, category: 'Uncategorized' };
        }
        return income;
    });

    const sanitizedStore: DataStore = {
        expenses,
        incomes,
        budgets,
        savingsGoals,
        subscriptions,
        assets,
        liabilities,
        users,
    };

    return { sanitizedStore, needsSync };
};

export const getStore = async (): Promise<DataStore> => {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf-8');
        const parsed = JSON.parse(data) as Partial<DataStore>;
        const { sanitizedStore, needsSync } = ensureStoreShape(parsed);

        if (needsSync) {
            await saveStore(sanitizedStore);
        }

        return sanitizedStore;
    } catch (error) {
        // If file doesn't exist, create it
        await saveStore(defaultData);
        return defaultData;
    }
};

export const saveStore = async (data: DataStore): Promise<void> => {
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
};
