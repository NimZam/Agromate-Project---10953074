import mongoose from 'mongoose';
import DiseaseInfo from './models/DiseaseInfo.js';
import dotenv from 'dotenv';

dotenv.config();

const diseaseData = [
    {
        name: "Bacterial Leaf Blight",
        scientificName: "Xanthomonas oryzae pv. oryzae",
        description: "Bacterial leaf blight causes wilting of seedlings and yellowing and drying of leaves.",
        symptoms: [
            "Water-soaked to yellowish stripes on leaf blades",
            "Milky opaque bacterial ooze on young lesions",
            "Lesions with wavy margins",
            "Leaves turn grayish-white and dry up"
        ],
        treatment: {
            chemical: "Spray Streptocycline (0.05g/L) mixed with Copper Oxychloride (2.5g/L).",
            organic: "Use balanced nitrogen application. Apply potash at the booting stage."
        },
        prevention: ["Use resistant varieties", "Ensure proper drainage", "Avoid excessive nitrogen"],
        image: "/images/diseases/blight.jpg"
    },
    {
        name: "Brown Spot",
        scientificName: "Cochliobolus miyabeanus",
        description: "A fungal disease causing circular to oval dark brown lesions on the leaves.",
        symptoms: [
            "Small, circular, dark brown spots",
            "Oval spots with light brown/gray center",
            "Reddish brown margins",
            "Spots can cover the entire leaf blade"
        ],
        treatment: {
            chemical: "Spray Mancozeb (2g/L) or Carbendazim (1g/L).",
            organic: "Improve soil fertility, especially silica and potassium."
        },
        prevention: ["Use certified seeds", "Practice crop rotation", "Avoid nutrient stress"],
        image: "/images/diseases/brown_spot.jpg"
    },
    {
        name: "Rice Blast",
        scientificName: "Magnaporthe oryzae",
        description: "Destructive fungal disease attacking all above-ground parts of the rice plant.",
        symptoms: [
            "Diamond-shaped lesions on leaves",
            "Gray or white centers in spots",
            "Brown or reddish-brown borders",
            "Lesions coalescing to kill whole leaves"
        ],
        treatment: {
            chemical: "Spray Tricyclazole 75 WP (0.6g/L) or Isoprothiolane 40 EC (1.5ml/L).",
            organic: "Spray Pseudomonas fluorescens @ 10g/liter of water."
        },
        prevention: ["Keep fields flooded", "Remove weed hosts", "Avoid excessive nitrogen"],
        image: "/images/diseases/blast.jpg"
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/agromate');
        console.log('Connected to MongoDB');

        await DiseaseInfo.deleteMany({});
        await DiseaseInfo.insertMany(diseaseData);

        console.log('Disease Information seeded successfully');
        process.exit(0);
    } catch (err) {
        console.error('Error seeding database:', err);
        process.exit(1);
    }
};

seedDB();
