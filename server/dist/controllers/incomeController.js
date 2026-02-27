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
exports.deleteIncome = exports.updateIncome = exports.addIncome = exports.getIncomes = void 0;
const store_1 = require("../data/store");
const getIncomes = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const store = yield (0, store_1.getStore)();
        res.json(store.incomes);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch incomes' });
    }
});
exports.getIncomes = getIncomes;
const addIncome = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const store = yield (0, store_1.getStore)();
        const newIncome = Object.assign({ id: Date.now().toString() }, req.body);
        store.incomes.push(newIncome);
        yield (0, store_1.saveStore)(store);
        res.status(201).json(newIncome);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to add income' });
    }
});
exports.addIncome = addIncome;
const updateIncome = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const store = yield (0, store_1.getStore)();
        const index = store.incomes.findIndex(i => i.id === req.params.id);
        if (index === -1) {
            return res.status(404).json({ error: 'Income not found' });
        }
        store.incomes[index] = Object.assign(Object.assign({}, store.incomes[index]), req.body);
        yield (0, store_1.saveStore)(store);
        res.json(store.incomes[index]);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update income' });
    }
});
exports.updateIncome = updateIncome;
const deleteIncome = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const store = yield (0, store_1.getStore)();
        store.incomes = store.incomes.filter(i => i.id !== req.params.id);
        yield (0, store_1.saveStore)(store);
        res.status(204).send();
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete income' });
    }
});
exports.deleteIncome = deleteIncome;
