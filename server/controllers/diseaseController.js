import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';
import Prediction from '../models/Prediction.js';

// @desc    Upload image and get prediction from AI service
// @route   POST /api/diseases/predict
// @access  Public (Will be protected in Phase 6)
const predictDisease = async (req, res) => {
    try {
        if (!req.file) {
            res.status(400);
            throw new Error('Please upload an image.');
        }

        const imagePath = req.file.path;

        // Prepare form data for FastAPI
        const formData = new FormData();
        formData.append('file', fs.createReadStream(imagePath));

        // Call FastAPI AI Service (running on port 8000)
        const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000/predict';
        
        console.log(`DEBUG: Sending request to AI Service: ${aiServiceUrl}`);
        const response = await axios.post(aiServiceUrl, formData, {
            headers: {
                ...formData.getHeaders(),
            },
        });

        const aiData = response.data;

        if (aiData.status !== 'success') {
            throw new Error('AI Service failed to process image.');
        }

        const { prediction } = aiData;
        const enData = prediction.translations.en;

        // Implementation of Threshold Logic
        const isInvalid = prediction.disease === 'Invalid';
        const isLowConfidence = !isInvalid && prediction.confidence < 0.65;

        // Save to MongoDB
        const newPrediction = await Prediction.create({
            user: req.user ? req.user._id : null, // Set if authenticated
            imageTitle: req.file.originalname,
            imageUrl: `/uploads/${req.file.filename}`,
            diseaseName: isInvalid ? 'Out of Scope' : (isLowConfidence ? 'Uncertain Result' : prediction.disease),
            confidence: prediction.confidence,
            scientificName: prediction.scientific_name || 'N/A', 
            description: enData.description,
            symptoms: enData.symptoms,
            treatment: enData.treatment,
            prevention: enData.prevention,
            translations: prediction.translations,
            status: isInvalid ? 'Invalid' : (isLowConfidence ? 'Warning' : (prediction.disease === 'Healthy' ? 'Healthy' : 'Action Needed'))
        });

        // Emit real-time update via socket.io
        const io = req.app.get('io');
        if (io) {
            io.emit('new_prediction', {
                ...newPrediction._doc,
                user: req.user ? { name: req.user.name, email: req.user.email } : null
            });
        }

        res.status(200).json({
            success: true,
            data: newPrediction,
            warning: isLowConfidence ? 'Low AI confidence. Please consult an expert for manual verification.' : null
        });

    } catch (error) {
        // Error logged by errorHandler middleware
        res.status(500).json({
            success: false,
            message: error.message || 'Internal Server Error during prediction.'
        });
    }
};

// @desc    Get all predictions (History)
// @route   GET /api/diseases/history
// @access  Public (Will be protected for specific user in Phase 6)
const getPredictions = async (req, res) => {
    try {
        const predictions = await Prediction.find({}).sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: predictions.length,
            data: predictions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve history'
        });
    }
};

// @desc    Get dashboard statistics
// @route   GET /api/diseases/stats
// @access  Private
const getDashboardStats = async (req, res) => {
    try {
        const totalUploads = await Prediction.countDocuments({});

        // Calculate Average Confidence
        const allPredictions = await Prediction.find({}, 'confidence');
        const avgConfidence = allPredictions.length > 0
            ? (allPredictions.reduce((acc, p) => acc + p.confidence, 0) / allPredictions.length)
            : 0;

        // Find Most Detected Disease (excluding Healthy and Out of Scope)
        const modeResult = await Prediction.aggregate([
            { $match: { diseaseName: { $nin: ['Healthy', 'Out of Scope', 'Uncertain Result'] } } },
            { $group: { _id: "$diseaseName", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 1 }
        ]);

        const mostDetected = modeResult.length > 0 ? modeResult[0]._id : 'No Diseases Detected';

        res.status(200).json({
            success: true,
            data: {
                totalUploads,
                avgConfidence: Math.round(avgConfidence * 100),
                mostDetected
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve statistics'
        });
    }
};

// @desc    Get all disease info
// @route   GET /api/diseases/info
// @access  Public
const getDiseaseInfo = async (req, res) => {
    try {
        const info = await DiseaseInfo.find({});
        res.status(200).json({ success: true, data: info });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to fetch disease information' });
    }
};

export { predictDisease, getDiseaseInfo, getPredictions, getDashboardStats };

