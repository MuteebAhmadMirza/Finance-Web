"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const expensesRoutes_1 = __importDefault(require("./routes/expensesRoutes"));
const budgetRoutes_1 = __importDefault(require("./routes/budgetRoutes"));
const incomeRoutes_1 = __importDefault(require("./routes/incomeRoutes"));
const goalsRoutes_1 = __importDefault(require("./routes/goalsRoutes"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const authMiddleware_1 = require("./middleware/authMiddleware");
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 5000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/api/auth', authRoutes_1.default);
app.use('/api/expenses', authMiddleware_1.authenticate, expensesRoutes_1.default);
app.use('/api/budgets', authMiddleware_1.authenticate, budgetRoutes_1.default);
app.use('/api/incomes', authMiddleware_1.authenticate, incomeRoutes_1.default);
app.use('/api/goals', authMiddleware_1.authenticate, goalsRoutes_1.default);
app.get('/', (req, res) => {
    res.send('Finance API is running');
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
