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
exports.deleteExpense = exports.addExpense = exports.getExpenses = void 0;
const store_1 = require("../data/store");
// Need to install uuid: npm install uuid @types/uuid
const getExpenses = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const store = yield (0, store_1.getStore)();
        res.json(store.expenses);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching expenses' });
    }
});
exports.getExpenses = getExpenses;
const addExpense = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, amount, category, date } = req.body;
        if (!title || !amount || !category || !date) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const store = yield (0, store_1.getStore)();
        const newExpense = {
            id: Date.now().toString(), // Simple ID generation
            title,
            amount: Number(amount),
            category,
            date,
        };
        store.expenses.push(newExpense);
        yield (0, store_1.saveStore)(store);
        res.status(201).json(newExpense);
    }
    catch (error) {
        res.status(500).json({ message: 'Error adding expense' });
    }
});
exports.addExpense = addExpense;
const deleteExpense = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const store = yield (0, store_1.getStore)();
        store.expenses = store.expenses.filter(e => e.id !== id);
        yield (0, store_1.saveStore)(store);
        res.json({ message: 'Expense deleted' });
    }
    catch (error) {
        res.status(500).json({ message: 'Error deleting expense' });
    }
});
exports.deleteExpense = deleteExpense;
