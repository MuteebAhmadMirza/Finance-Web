"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const budgetController_1 = require("../controllers/budgetController");
const router = (0, express_1.Router)();
router.get('/', budgetController_1.getBudgets);
router.post('/', budgetController_1.addBudget);
router.delete('/:id', budgetController_1.deleteBudget);
exports.default = router;
