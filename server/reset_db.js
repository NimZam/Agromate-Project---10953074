import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Prediction from './models/Prediction.js';

dotenv.config();

const resetDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // 1. Clear Collections
        await User.deleteMany();
        await Prediction.deleteMany();
        console.log('Cleared Users and Predictions');

        // 2. Create Admin
        await User.create({
            name: 'AgroMate Admin',
            email: 'admin@agromate.com',
            password: 'admin123',
            isAdmin: true
        });
        console.log('Created Admin: admin@agromate.com / admin123');

        // 3. Create Normal User
        await User.create({
            name: 'AgroMate Farmer',
            email: 'user@agromate.com',
            password: 'user123',
            isAdmin: false
        });
        console.log('Created User: user@agromate.com / user123');

        console.log('Database Reset Complete Successfully');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

resetDB();
