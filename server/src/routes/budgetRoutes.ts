import { Router } from 'express';
import { getBudgets, addBudget, deleteBudget } from '../controllers/budgetController';

const router = Router();

router.get('/', getBudgets);
router.post('/', addBudget);
router.delete('/:id', deleteBudget);

export default router;
