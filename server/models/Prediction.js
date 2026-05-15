import mongoose from 'mongoose';

const predictionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: false, // Optional for guest/anonymous use initially
        ref: 'User'
    },
    imageTitle: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String,
        required: true
    },
    diseaseName: {
        type: String,
        required: true
    },
    scientificName: {
        type: String
    },
    confidence: {
        type: Number,
        required: true
    },
    description: {
        type: String
    },
    symptoms: {
        type: [String]
    },
    treatment: {
        chemical: String,
        organic: String
    },
    prevention: {
        type: [String]
    },
    translations: {
        en: {
            name: String,
            description: String,
            symptoms: [String],
            treatment: {
                chemical: String,
                organic: String
            },
            prevention: [String]
        },
        si: {
            name: String,
            description: String,
            symptoms: [String],
            treatment: {
                chemical: String,
                organic: String
            },
            prevention: [String]
        }
    },
    status: {
        type: String,
        enum: ['Healthy', 'Action Needed', 'Warning', 'Invalid'],
        default: 'Action Needed'
    }
}, {
    timestamps: true
});

const Prediction = mongoose.model('Prediction', predictionSchema);

export default Prediction;
