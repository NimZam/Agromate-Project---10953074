import express from 'express';
const router = express.Router();
import {
    getAdminStats,
    getAllUsers,
    updateUserRole,
    getAllPredictions,
    deleteUser,
    clearAllPredictions
} from '../controllers/adminController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

router.route('/stats').get(protect, admin, getAdminStats);
router.route('/users').get(protect, admin, getAllUsers);
router.route('/users/:id').delete(protect, admin, deleteUser);
router.route('/users/:id/role').put(protect, admin, updateUserRole);
router.route('/predictions').get(protect, admin, getAllPredictions).delete(protect, admin, clearAllPredictions);

export default router;
