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
exports.deleteGoal = exports.updateGoal = exports.addGoal = exports.getGoals = void 0;
const store_1 = require("../data/store");
const getGoals = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const store = yield (0, store_1.getStore)();
        res.json(store.savingsGoals);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch savings goals' });
    }
});
exports.getGoals = getGoals;
const addGoal = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const store = yield (0, store_1.getStore)();
        const newGoal = Object.assign({ id: Date.now().toString() }, req.body);
        store.savingsGoals.push(newGoal);
        yield (0, store_1.saveStore)(store);
        res.status(201).json(newGoal);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to add savings goal' });
    }
});
exports.addGoal = addGoal;
const updateGoal = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const store = yield (0, store_1.getStore)();
        const index = store.savingsGoals.findIndex(g => g.id === req.params.id);
        if (index === -1) {
            return res.status(404).json({ error: 'Savings goal not found' });
        }
        store.savingsGoals[index] = Object.assign(Object.assign({}, store.savingsGoals[index]), req.body);
        yield (0, store_1.saveStore)(store);
        res.json(store.savingsGoals[index]);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update savings goal' });
    }
});
exports.updateGoal = updateGoal;
const deleteGoal = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const store = yield (0, store_1.getStore)();
        store.savingsGoals = store.savingsGoals.filter(g => g.id !== req.params.id);
        yield (0, store_1.saveStore)(store);
        res.status(204).send();
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete savings goal' });
    }
});
exports.deleteGoal = deleteGoal;
