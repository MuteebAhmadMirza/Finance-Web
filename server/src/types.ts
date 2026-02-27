export interface Expense {
    id: string;
    title: string;
    amount: number;
    category: string;
    date: string;
}

export interface Income {
    id: string;
    source: string;
    amount: number;
    category: string;
    date: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    avatar?: string;
}

export interface Budget {
    id: string;
    category: string;
    limit: number;
    spent: number;
}

export interface SavingsGoal {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    deadline: string;
    category: string;
}

export interface Subscription {
    id: string;
    name: string;
    amount: number;
    billingCycle: 'Monthly' | 'Yearly';
    nextBillingDate: string;
    category: string;
    status: 'Active' | 'Cancelled';
}

export interface Asset {
    id: string;
    name: string;
    value: number;
    category: 'Cash' | 'Real Estate' | 'Stocks' | 'Crypto' | 'Vehicle' | 'Other';
    notes?: string;
}

export interface Liability {
    id: string;
    name: string;
    amount: number;
    category: 'Credit Card' | 'Loan' | 'Mortgage' | 'Other';
    interestRate?: number;
}

export interface DataStore {
    expenses: Expense[];
    incomes: Income[];
    budgets: Budget[];
    savingsGoals: SavingsGoal[];
    subscriptions: Subscription[];
    assets: Asset[];
    liabilities: Liability[];
    users: User[];
}
