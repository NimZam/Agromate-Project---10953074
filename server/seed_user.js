import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const seedUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/agromate');
        console.log('Connected to MongoDB');

        const userEmail = 'farmer@agromate.ai';
        const existingUser = await User.findOne({ email: userEmail });

        if (existingUser) {
            console.log(`User ${userEmail} already exists.`);
        } else {
            const newUser = new User({
                name: 'Standard Farmer',
                email: userEmail,
                password: 'FarmerPassword123!',
                isAdmin: false
            });
            await newUser.save();
            console.log(`Created new Farmer user: ${userEmail}`);
        }

        process.exit(0);
    } catch (error) {
        console.error('Error seeding user:', error);
        process.exit(1);
    }
};

seedUser();
