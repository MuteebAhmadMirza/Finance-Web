import express from 'express';
import { getSubscriptions, addSubscription, updateSubscription, deleteSubscription } from '../controllers/subscriptionsController';

const router = express.Router();

router.get('/', getSubscriptions);
router.post('/', addSubscription);
router.put('/:id', updateSubscription);
router.delete('/:id', deleteSubscription);

export default router;
