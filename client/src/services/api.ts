import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add request interceptor to attach token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('fs_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Convert MongoDB _id to id for frontend compatibility
api.interceptors.response.use((response) => {
    if (response.data) {
        // Handle arrays
        if (Array.isArray(response.data)) {
            response.data = response.data.map((item: any) => {
                if (item._id) {
                    return { ...item, id: item._id };
                }
                return item;
            });
        }
        // Handle single objects
        else if (response.data._id) {
            response.data = { ...response.data, id: response.data._id };
        }
        // Handle nested user object in login response
        else if (response.data.user && response.data.user._id) {
            response.data.user = { ...response.data.user, id: response.data.user._id };
        }
    }
    return response;
}, (error) => {
    if (error.response && error.response.status === 401) {
        console.log('🔒 401 Unauthorized detected - Logging out...');
        localStorage.removeItem('fs_token');
        localStorage.removeItem('fs_user');
        window.location.href = '/login';
    }
    return Promise.reject(error);
});

interface Income {
    id: string;
    source: string;
    amount: number;
    category: string;
    date: string;
}

interface SavingsGoal {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    deadline: string;
    category: string;
}

interface LoginResponse {
    token: string;
    user: {
        id: string;
        name: string;
        email: string;
        avatar?: string;
    };
}

export const loginRequest = async (credentials: { email: string; password: string }): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
};

export const registerRequest = async (credentials: { name: string; email: string; password: string }): Promise<LoginResponse> => {
    // Deprecated, but kept for type compatibility if needed
    const response = await api.post('/auth/register', credentials);
    return response.data;
};

export const initSignupRequest = async (email: string): Promise<{ message: string }> => {
    const response = await api.post('/auth/signup-init', { email });
    return response.data;
};

export const completeSignupRequest = async (data: { name: string; email: string; password: string; otp: string }): Promise<LoginResponse> => {
    const response = await api.post('/auth/signup-complete', data);
    return response.data;
};

export const updateProfileRequest = async (data: { name?: string; email?: string; currentPassword?: string; newPassword?: string }): Promise<{ user: any; message: string }> => {
    const response = await api.put('/auth/profile', data);
    return response.data;
};

export const forgotPasswordRequest = async (email: string): Promise<{ message: string }> => {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
};

export const resetPasswordRequest = async (data: { email: string; otp: string; newPassword: string }): Promise<{ message: string }> => {
    const response = await api.post('/auth/reset-password', data);
    return response.data;
};

// Expenses
export const getExpenses = async () => {
    const response = await api.get('/expenses');
    return response.data;
};

export const addExpense = async (expense: { title: string; amount: number; category: string; date: string }) => {
    const response = await api.post('/expenses', expense);
    return response.data;
};

export const deleteExpense = async (id: string) => {
    const response = await api.delete(`/expenses/${id}`);
    return response.data;
};

// Budgets
export const getBudgets = async () => {
    const response = await api.get('/budgets');
    return response.data;
};

export const addBudget = async (budget: { category: string; limit: number }) => {
    const response = await api.post('/budgets', budget);
    return response.data;
};

export const deleteBudget = async (id: string) => {
    const response = await api.delete(`/budgets/${id}`);
    return response.data;
};

// Incomes
export const getIncomes = async () => {
    const response = await api.get('/incomes');
    return response.data;
};

export const addIncome = async (income: Omit<Income, 'id'>) => {
    const response = await api.post('/incomes', income);
    return response.data;
};

export const updateIncome = async (id: string, updates: Partial<Omit<Income, 'id'>>) => {
    const response = await api.put(`/incomes/${id}`, updates);
    return response.data;
};

export const deleteIncome = async (id: string) => {
    await api.delete(`/incomes/${id}`);
};

// Savings Goals
export const getGoals = async () => {
    const response = await api.get('/goals');
    return response.data;
};

export const addGoal = async (goal: Omit<SavingsGoal, 'id'>) => {
    const response = await api.post('/goals', goal);
    return response.data;
};

export const updateGoal = async (id: string, updates: Partial<Omit<SavingsGoal, 'id'>>) => {
    const response = await api.put(`/goals/${id}`, updates);
    return response.data;
};

export const deleteGoal = async (id: string) => {
    await api.delete(`/goals/${id}`);
};

// Subscriptions
export interface Subscription {
    id: string;
    name: string;
    amount: number;
    billingCycle: 'Monthly' | 'Yearly';
    nextBillingDate: string;
    category: string;
    status: 'Active' | 'Cancelled';
}

export const getSubscriptions = async () => {
    const response = await api.get('/subscriptions');
    return response.data;
};

export const addSubscription = async (subscription: Omit<Subscription, 'id'>) => {
    const response = await api.post('/subscriptions', subscription);
    return response.data;
};

export const updateSubscription = async (id: string, updates: Partial<Omit<Subscription, 'id'>>) => {
    const response = await api.put(`/subscriptions/${id}`, updates);
    return response.data;
};

export const deleteSubscription = async (id: string) => {
    await api.delete(`/subscriptions/${id}`);
};

// Assets & Liabilities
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

export const getAssets = async () => {
    const response = await api.get('/wealth/assets');
    return response.data;
};

export const addAsset = async (asset: Omit<Asset, 'id'>) => {
    const response = await api.post('/wealth/assets', asset);
    return response.data;
};

export const deleteAsset = async (id: string) => {
    await api.delete(`/wealth/assets/${id}`);
};

export const getLiabilities = async () => {
    const response = await api.get('/wealth/liabilities');
    return response.data;
};

export const addLiability = async (liability: Omit<Liability, 'id'>) => {
    const response = await api.post('/wealth/liabilities', liability);
    return response.data;
};

export const deleteLiability = async (id: string) => {
    await api.delete(`/wealth/liabilities/${id}`);
};

// AI Chat
export const chatWithAi = async (message: string) => {
    const response = await api.post('/ai/chat', { message });
    return response.data;
};
