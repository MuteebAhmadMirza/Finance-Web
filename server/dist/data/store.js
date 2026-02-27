"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveStore = exports.getStore = void 0;
const promises_1 = __importDefault(require("fs/promises"));
const path_1 = __importDefault(require("path"));
const DATA_FILE = path_1.default.join(__dirname, 'data.json');
const defaultData = {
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
const ensureStoreShape = (rawData) => {
    let needsSync = false;
    const ensureArray = (value, fallback) => {
        if (Array.isArray(value)) {
            return value;
        }
        needsSync = true;
        return fallback;
    };
    const expenses = ensureArray(rawData === null || rawData === void 0 ? void 0 : rawData.expenses, defaultData.expenses);
    const budgets = ensureArray(rawData === null || rawData === void 0 ? void 0 : rawData.budgets, defaultData.budgets);
    const savingsGoals = ensureArray(rawData === null || rawData === void 0 ? void 0 : rawData.savingsGoals, defaultData.savingsGoals);
    const users = ensureArray(rawData === null || rawData === void 0 ? void 0 : rawData.users, defaultData.users);
    const incomeSource = ensureArray(rawData === null || rawData === void 0 ? void 0 : rawData.incomes, defaultData.incomes);
    const incomes = incomeSource.map((income) => {
        if (!income.category) {
            needsSync = true;
            return Object.assign(Object.assign({}, income), { category: 'Uncategorized' });
        }
        return income;
    });
    const sanitizedStore = {
        expenses,
        incomes,
        budgets,
        savingsGoals,
        users,
    };
    return { sanitizedStore, needsSync };
};
const getStore = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield promises_1.default.readFile(DATA_FILE, 'utf-8');
        const parsed = JSON.parse(data);
        const { sanitizedStore, needsSync } = ensureStoreShape(parsed);
        if (needsSync) {
            yield (0, exports.saveStore)(sanitizedStore);
        }
        return sanitizedStore;
    }
    catch (error) {
        // If file doesn't exist, create it
        yield (0, exports.saveStore)(defaultData);
        return defaultData;
    }
});
exports.getStore = getStore;
const saveStore = (data) => __awaiter(void 0, void 0, void 0, function* () {
    yield promises_1.default.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
});
exports.saveStore = saveStore;
