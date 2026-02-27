import { Router } from 'express';
import { getIncomes, addIncome, updateIncome, deleteIncome } from '../controllers/incomeController';

const router = Router();

router.get('/', getIncomes);
router.post('/', addIncome);
router.put('/:id', updateIncome);
router.delete('/:id', deleteIncome);

export default router;
