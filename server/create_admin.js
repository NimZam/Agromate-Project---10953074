import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/agromate');
        console.log('Connected to MongoDB');

        const adminEmail = 'admin@agromate.ai';
        const existingAdmin = await User.findOne({ email: adminEmail });

        if (existingAdmin) {
            existingAdmin.isAdmin = true;
            await existingAdmin.save();
            console.log(`Updated existing user ${adminEmail} to Admin.`);
        } else {
            const adminUser = new User({
                name: 'System Admin',
                email: adminEmail,
                password: 'AdminPassword123!',
                isAdmin: true
            });
            await adminUser.save();
            console.log(`Created new Admin user: ${adminEmail}`);
        }

        process.exit(0);
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
