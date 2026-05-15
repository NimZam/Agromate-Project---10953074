import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import Prediction from '../models/Prediction.js';
import DiseaseInfo from '../models/DiseaseInfo.js';

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = asyncHandler(async (req, res) => {
    const totalUsers = await User.countDocuments();
    const totalPredictions = await Prediction.countDocuments();
    
    // Calculate Healthy Ratio
    const healthyCount = await Prediction.countDocuments({ diseaseName: 'Healthy' });
    const healthyRatio = totalPredictions > 0 
        ? Math.round((healthyCount / totalPredictions) * 100) 
        : 0;

    // System Alerts (Diseases with Confidence > 0.8 in last 24h)
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const systemAlerts = await Prediction.countDocuments({
        diseaseName: { $ne: 'Healthy' },
        confidence: { $gt: 0.8 },
        createdAt: { $gt: twentyFourHoursAgo }
    });

    // Aggregation for disease distribution (Pie Chart)
    const diseaseDistribution = await Prediction.aggregate([
        {
            $group: {
                _id: '$diseaseName',
                count: { $sum: 1 }
            }
        },
        {
            $project: {
                name: '$_id',
                value: '$count',
                _id: 0
            }
        }
    ]);

    // Trend Data for Bar Chart (Last 7 days)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const trends = await Prediction.aggregate([
        { $match: { createdAt: { $gt: sevenDaysAgo } } },
        {
            $group: {
                _id: { $dayOfWeek: "$createdAt" },
                count: { $sum: 1 }
            }
        },
        { $project: { dayNum: '$_id', value: '$count', _id: 0 } }
    ]);

    // Map numeric day (1=Sun, 7=Sat) to short names
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const sortedTrends = days.map((d, index) => {
        const dayNum = index + 1; // MongoDB $dayOfWeek is 1-indexed
        const found = trends.find(t => t.dayNum === dayNum);
        return { day: d, value: found ? found.value : 0 };
    });

    // Recent activity (last 10 predictions with user info)
    const recentPredictions = await Prediction.find()
        .sort({ createdAt: -1 })
        .limit(10)
        .populate('user', 'name email');

    res.json({
        stats: {
            totalUsers,
            totalPredictions,
            healthyRatio,
            systemAlerts
        },
        diseaseDistribution,
        trends: sortedTrends,
        recentPredictions
    });
});

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = asyncHandler(async (req, res) => {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json(users);
});

// @desc    Update user admin status
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
const updateUserRole = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (user) {
        user.isAdmin = req.body.isAdmin;
        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            isAdmin: updatedUser.isAdmin,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Get all predictions
// @route   GET /api/admin/predictions
// @access  Private/Admin
const getAllPredictions = asyncHandler(async (req, res) => {
    const predictions = await Prediction.find({})
        .populate('user', 'name email')
        .sort({ createdAt: -1 });
    res.json(predictions);
});

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (user) {
        if (user.isAdmin && (await User.countDocuments({ isAdmin: true })) <= 1) {
            res.status(400);
            throw new Error('Cannot delete the last administrator');
        }
        await User.deleteOne({ _id: user._id });
        res.json({ message: 'User removed' });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Clear all predictions
// @route   DELETE /api/admin/predictions
// @access  Private/Admin
const clearAllPredictions = asyncHandler(async (req, res) => {
    await Prediction.deleteMany({});
    res.json({ message: 'All scan history cleared' });
});

export {
    getAdminStats,
    getAllUsers,
    updateUserRole,
    getAllPredictions,
    deleteUser,
    clearAllPredictions
};
