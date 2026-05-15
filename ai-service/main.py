from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import random
import time
import os
import shutil
from classifier import RiceDiseaseClassifier
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AgroMate AI Service")
classifier = RiceDiseaseClassifier()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Structured disease data for the 3 target diseases
DISEASE_DB = {
    "Bacterial Leaf Blight": {
        "scientific_name": "Xanthomonas oryzae pv. oryzae",
        "en": {
            "name": "Bacterial Leaf Blight",
            "description": "Bacterial leaf blight causes wilting of seedlings and yellowing and drying of leaves.",
            "symptoms": ["Water-soaked to yellowish stripes", "Bacterial ooze (milky drops)", "Wavy margins on lesions", "Grayish-white drying of leaves"],
            "treatment": {"chemical": "Spray Streptocycline (0.05g/L) + Copper Oxychloride (2.5g/L).", "organic": "Balanced nitrogen and potash at booting stage."},
            "prevention": ["Resistant varieties (Bg 300, 352)", "Proper drainage", "Avoid excess nitrogen"]
        },
        "si": {
            "name": "බැක්ටීරියා කොළ අංගමාරය",
            "description": "බැක්ටීරියා කොළ අංගමාරය මගින් පැලෑටි මැලවීම සහ කොළ කහ පැහැයට හැරී වේලීම ඇති කරයි.",
            "symptoms": ["කොළ මත කහ පැහැති ඉරි", "කිරි පැහැති පිනි බිංදු (බැක්ටීරියා ස්‍රාවය)", "රැළි සහිත දාර සහිත තුවාල", "කොළ අළු-සුදු පැහැයට හැරී වියළී යෑම"],
            "treatment": {"chemical": "Streptocycline (ග්‍රෑම් 0.05/ලීටර්) සහ තඹ ඔක්සික්ලෝරයිඩ් (ග්‍රෑම් 2.5/ලීටර්) මිශ්‍ර කර ඉසින්න.", "organic": "සමබර නයිට්‍රජන් භාවිතය සහ බූටින් අවධියේදී පොටෑෂ් යොදන්න."},
            "prevention": ["Bg 300, Bg 352 වැනි ප්‍රතිරෝධී ප්‍රභේද භාවිතා කරන්න", "නිසි ජලාපවහනය සහතික කරන්න", "අධික නයිට්‍රජන් පොහොරෙන් වළකින්න"]
        }
    },
    "Brown Spot": {
        "scientific_name": "Cochliobolus miyabeanus",
        "en": {
            "name": "Brown Spot",
            "description": "Fungal disease causing circular to oval dark brown lesions on the leaves.",
            "symptoms": ["Small dark brown spots", "Gray/white center in mature spots", "Reddish brown margins", "Spots covering entire blade"],
            "treatment": {"chemical": "Spray Mancozeb (2g/L) or Carbendazim (1g/L).", "organic": "Improve soil fertility (Silica & Potassium)."},
            "prevention": ["Clean certified seeds", "Crop rotation", "Avoid nutrient stress"]
        },
        "si": {
            "name": "දුඹුරු පැල්ලම් රෝගය",
            "description": "දිලීර රෝගයක් වන අතර එය කොළ මත වෘත්තාකාර සිට ඕවලාකාර දක්වා වූ තද දුඹුරු පැහැති තුවාල ඇති කරයි.",
            "symptoms": ["කුඩා, තද දුඹුරු පැල්ලම්", "අළු පැහැති මධ්‍යයක් සහිත පැල්ලම්", "රතු දුඹුරු දාර", "මුළු කොළ තලයම ආවරණය වන පැල්ලම්"],
            "treatment": {"chemical": "Mancozeb (ග්‍රෑම් 2/ලීටර්) හෝ Carbendazim (ග්‍රෑම් 1/ලීටර්) ඉසින්න.", "organic": "පසෙහි සාරවත් බව (සිලිකා සහ පොටෑසියම්) වැඩි දියුණු කරන්න."},
            "prevention": ["සහතික කළ පිරිසිදු බීජ භාවිතා කරන්න", "බෝග මාරුව පුහුණු වන්න", "ක්ෂේත්‍රයේ පෝෂක ආතතියෙන් වළකින්න"]
        }
    },
    "Rice Blast": {
        "scientific_name": "Magnaporthe oryzae",
        "en": {
            "name": "Rice Blast",
            "description": "Destructive disease attacking all above-ground parts of the rice plant.",
            "symptoms": ["Diamond-shaped lesions", "Gray or white centers", "Brown/reddish borders", "Killing whole leaves"],
            "treatment": {"chemical": "Spray Tricyclazole 75 WP (0.6g/L) or Isoprothiolane 40 EC (1.5ml/L).", "organic": "Spray Pseudomonas fluorescens (10g/L)."},
            "prevention": ["Keep fields flooded", "Remove weed hosts", "Avoid excess nitrogen"]
        },
        "si": {
            "name": "වී පාලුව",
            "description": "වී වගාවේ ඇති විනාශකාරීම රෝගයකි. එය වී ශාකයේ සියලුම කොටස් වලට පහර දෙයි.",
            "symptoms": ["දියමන්ති හැඩැති තුවාල", "අළු හෝ සුදු මධ්‍යස්ථාන", "දුඹුරු හෝ රතු-දුඹුරු දාර", "මුළු කොළම විනාශ වන පරිදි තුවාල එකතු වීම"],
            "treatment": {"chemical": "Tricyclazole 75 WP (ග්‍රෑම් 0.6/ලීටර්) හෝ Isoprothiolane 40 EC (මිලි ලීටර් 1.5/ලීටර්) ඉසින්න.", "organic": "වතුර ලීටරයකට Pseudomonas fluorescens ග්‍රෑම් 10 ක් මිශ්‍ර කර ඉසින්න."},
            "prevention": ["ජල ආතතියෙන් වළකින්න", "වල් පැලෑටි ඉවත් කරන්න", "අධික නයිට්‍රජන් යෙදීමෙන් වළකින්න"]
        }
    }
}

@app.get("/")
def read_root():
    return {"message": "AgroMate AI Service is running."}

@app.post("/predict")
async def predict_disease(file: UploadFile = File(...)):
    try:
        # Simulating processing delay for AI feel
        time.sleep(1.0)
        
        # Save file temporarily for analysis
        temp_path = f"temp_{file.filename}"
        content = await file.read()
        with open(temp_path, "wb") as buffer:
            buffer.write(content)
        
        # Run the Analysis
        predicted_name, confidence, model_name, debug_info = classifier.analyze(temp_path)
        
        # Clean up
        try:
            if os.path.exists(temp_path):
                os.remove(temp_path)
        except Exception as e:
            print(f"Warning: Could not remove temp file {temp_path}: {e}")
        
        result = {
            "status": "success",
            "model_used": model_name,
            "prediction": {}
        }
        
        if predicted_name == "Invalid":
            result["prediction"] = {
                "disease": "Invalid",
                "scientific_name": "N/A",
                "confidence": 1.0,
                "translations": {
                    "en": {
                        "name": "Invalid Image",
                        "description": "The uploaded image does not appear to be a rice leaf.",
                        "symptoms": [],
                        "treatment": {"chemical": "N/A", "organic": "N/A"},
                        "prevention": ["Upload a clear rice leaf photo."]
                    },
                    "si": {
                        "name": "වලංගු නොවන රූපයකි",
                        "description": "උඩුගත කරන ලද රූපය වී පත්‍රයක් ලෙස නොපෙනේ.",
                        "symptoms": [],
                        "treatment": {"chemical": "අදාළ නොවේ", "organic": "අදාළ නොවේ"},
                        "prevention": ["පැහැදිලි වී පත්‍රයක ඡායාරූපයක් උඩුගත කරන්න."]
                    }
                }
            }
            return result

        if predicted_name != "Healthy":
            details = DISEASE_DB[predicted_name]
            result["prediction"] = {
                "disease": predicted_name,
                "scientific_name": details["scientific_name"],
                "confidence": round(confidence, 2),
                "translations": {
                    "en": details["en"],
                    "si": details["si"]
                }
            }
        else:
            result["prediction"] = {
                "disease": "Healthy",
                "confidence": round(confidence, 2),
                "scientific_name": "N/A",
                "translations": {
                    "en": {
                        "name": "Healthy",
                        "description": "No significant disease symptoms detected.",
                        "symptoms": [],
                        "treatment": {"chemical": "None", "organic": "Maintain health"},
                        "prevention": ["Regular monitoring"]
                    },
                    "si": {
                        "name": "නිරෝගී",
                        "description": "පැහැදිලි රෝග ලක්ෂණ හඳුනාගෙන නොමැත.",
                        "symptoms": [],
                        "treatment": {"chemical": "අවශ්‍ය නොවේ", "organic": "සාරවත් බව පවත්වා ගන්න"},
                        "prevention": ["නිතිපතා නිරීක්ෂණය කරන්න"]
                    }
                }
            }
            
        return result
    except Exception as e:
        print(f"Prediction Route Error: {e}")
        return {
            "status": "error",
            "message": str(e)
        }

