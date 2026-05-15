import express from 'express';
import { predictDisease, getDiseaseInfo, getPredictions, getDashboardStats } from '../controllers/diseaseController.js';
import upload from '../middlewares/uploadMiddleware.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/info').get(getDiseaseInfo);
router.route('/history').get(protect, getPredictions);
router.route('/stats').get(protect, getDashboardStats);
router.route('/predict').post(protect, upload.single('image'), predictDisease);



export default router;
