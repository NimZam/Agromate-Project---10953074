from classifier import RiceDiseaseClassifier
import sys

try:
    c = RiceDiseaseClassifier()
    print("Classifier initialized successfully.")
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
