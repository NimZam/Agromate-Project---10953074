import os
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
from PIL import Image

class RiceDiseaseClassifier:
    """
    AgroMate AI System (Version 4.0 - Local Neural Network)
    Implements a two-stage deep learning pipeline using MobileNetV2.
    Stage 1: Validation (Rice vs Other)
    Stage 2: Classification (Specific Disease)
    """
    def __init__(self):
        self.model_dir = os.path.join(os.path.dirname(__file__), 'models')
        self.validator_path = os.path.join(self.model_dir, 'rice_validator.h5')
        self.classifier_path = os.path.join(self.model_dir, 'rice_classifier.h5')
        
        # Load models
        print("DEBUG: Loading Neural Network models...")
        try:
            self.validator = load_model(self.validator_path)
            self.classifier = load_model(self.classifier_path)
            print("DEBUG: All models loaded successfully.")
        except Exception as e:
            print(f"ERROR: Could not load models. Ensure .h5 files are in {self.model_dir}. Error: {e}")
            raise e

        # Class Mapping (Must match folder alphabetical order during training)
        # Validator: 0: other, 1: rice_leaf
        # Classifier: 0: bacterial_leaf_blight, 1: brown_spot, 2: healthy, 3: rice_blast
        self.disease_classes = [
            "Bacterial Leaf Blight", 
            "Brown Spot", 
            "Healthy", 
            "Rice Blast"
        ]

    def _preprocess_image(self, image_path):
        """Standardizes image for MobileNetV2 (224x224, normalized)"""
        img = image.load_img(image_path, target_size=(224, 224))
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array /= 255.0  # Must match the rescaling used in training
        return img_array

    def analyze(self, image_path):
        """
        Runs the 2-stage prediction pipeline.
        Returns: predicted_name, confidence, model_used, debug_info
        """
        try:
            # Preprocess the image once
            processed_img = self._preprocess_image(image_path)

            # --- STAGE 1: Validation ---
            val_prediction = self.validator.predict(processed_img, verbose=0)
            # Index 1 is rice_leaf
            is_rice_prob = val_prediction[0][1]
            
            print(f"DEBUG: Validator Confidence (Rice): {is_rice_prob:.4f}")

            if is_rice_prob < 0.70: # Threshold for "is this a rice leaf?"
                return "Invalid", 1.0, "MobileNetV2 Validator", {"is_rice": False, "score": float(is_rice_prob)}

            # --- STAGE 2: Disease Classification ---
            class_prediction = self.classifier.predict(processed_img, verbose=0)
            predicted_index = np.argmax(class_prediction[0])
            confidence = float(class_prediction[0][predicted_index])
            predicted_name = self.disease_classes[predicted_index]

            print(f"DEBUG: Classifier Result: {predicted_name} ({confidence:.4f})")

            # Final check: If confidence is very low, mark as uncertain
            if confidence < 0.60:
                return "Healthy", 0.50, "MobileNetV2 Classifier", {"status": "low_confidence", "orig_pred": predicted_name}

            return predicted_name, confidence, "Local MobileNetV2 Pipeline", {"is_rice": True}

        except Exception as e:
            print(f"ERROR during analysis: {e}")
            return "Invalid", 0.0, "Error", {"error": str(e)}
