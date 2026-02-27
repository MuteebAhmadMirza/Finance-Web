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
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBudget = exports.addBudget = exports.getBudgets = void 0;
const store_1 = require("../data/store");
const getBudgets = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const store = yield (0, store_1.getStore)();
        // Recalculate spent based on expenses
        const expenses = store.expenses;
        const budgets = store.budgets.map(budget => {
            const spent = expenses
                .filter(e => e.category === budget.category)
                .reduce((sum, e) => sum + e.amount, 0);
            return Object.assign(Object.assign({}, budget), { spent });
        });
        // Update store with recalculated spent (optional, but good for consistency)
        store.budgets = budgets;
        yield (0, store_1.saveStore)(store);
        res.json(budgets);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching budgets' });
    }
});
exports.getBudgets = getBudgets;
const addBudget = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { category, limit } = req.body;
        if (!category || !limit) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const store = yield (0, store_1.getStore)();
        // Check if budget for category already exists
        const existing = store.budgets.find(b => b.category === category);
        if (existing) {
            return res.status(400).json({ message: 'Budget for this category already exists' });
        }
        const newBudget = {
            id: Date.now().toString(),
            category,
            limit: Number(limit),
            spent: 0, // Will be calculated on get
        };
        store.budgets.push(newBudget);
        yield (0, store_1.saveStore)(store);
        res.status(201).json(newBudget);
    }
    catch (error) {
        res.status(500).json({ message: 'Error adding budget' });
    }
});
exports.addBudget = addBudget;
const deleteBudget = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const store = yield (0, store_1.getStore)();
        store.budgets = store.budgets.filter(b => b.id !== id);
        yield (0, store_1.saveStore)(store);
        res.json({ message: 'Budget deleted' });
    }
    catch (error) {
        res.status(500).json({ message: 'Error deleting budget' });
    }
});
exports.deleteBudget = deleteBudget;
