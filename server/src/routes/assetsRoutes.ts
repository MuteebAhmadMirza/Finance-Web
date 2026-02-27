import express from 'express';
import {
    getAssets, addAsset, deleteAsset,
    getLiabilities, addLiability, deleteLiability
} from '../controllers/assetsController';

const router = express.Router();

// Assets routes
router.get('/assets', getAssets);
router.post('/assets', addAsset);
router.delete('/assets/:id', deleteAsset);

// Liabilities routes
router.get('/liabilities', getLiabilities);
router.post('/liabilities', addLiability);
router.delete('/liabilities/:id', deleteLiability);

export default router;
