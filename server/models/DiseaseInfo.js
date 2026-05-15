import mongoose from 'mongoose';

const diseaseInfoSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    scientificName: {
        type: String
    },
    description: {
        type: String,
        required: true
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
    image: {
        type: String // URL to a representative image
    }
}, {
    timestamps: true
});

const DiseaseInfo = mongoose.model('DiseaseInfo', diseaseInfoSchema);

export default DiseaseInfo;
