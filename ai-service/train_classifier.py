import tensorflow as tf
from tensorflow.keras import layers, models, optimizers
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications import MobileNetV2
import os

# --- 1. Configuration ---
IMG_SIZE = (224, 224)
BATCH_SIZE = 32
LEARNING_RATE = 0.0001
EPOCHS = 20  # Recommended range 15-25
TRAIN_DIR = 'data/disease_dataset/train'
VAL_DIR = 'data/disease_dataset/val'
MODEL_SAVE_PATH = 'models/rice_classifier.h5'

def train_classifier():
    # Ensure models directory exists
    if not os.path.exists('models'):
        os.makedirs('models')

    # --- 2. Data Preparation (Augmentation) ---
    # Augmentation is vital to prevent the model from memorizing specific images
    train_datagen = ImageDataGenerator(
        rescale=1./255,
        rotation_range=30,
        width_shift_range=0.2,
        height_shift_range=0.2,
        shear_range=0.2,
        zoom_range=0.2,
        horizontal_flip=True,
        fill_mode='nearest'
    )

    val_datagen = ImageDataGenerator(rescale=1./255)

    print("Loading Disease Training Data...")
    train_generator = train_datagen.flow_from_directory(
        TRAIN_DIR,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical'
    )

    print("Loading Disease Validation Data...")
    val_generator = val_datagen.flow_from_directory(
        VAL_DIR,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical'
    )

    # --- 3. Model Architecture (Transfer Learning) ---
    # Load pre-trained MobileNetV2 base
    base_model = MobileNetV2(
        weights='imagenet',
        include_top=False,
        input_shape=(224, 224, 3)
    )

    # Freeze base model layers
    base_model.trainable = False

    # Build custom classifier head
    model = models.Sequential([
        base_model,
        layers.GlobalAveragePooling2D(),
        layers.Dense(128, activation='relu'),
        layers.Dropout(0.3),
        layers.Dense(4, activation='softmax') # 4 classes: healthy, brown_spot, blast, blight
    ])

    # --- 4. Compilation ---
    model.compile(
        optimizer=optimizers.Adam(learning_rate=LEARNING_RATE),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )

    model.summary()

    # --- 5. Training ---
    print("\nStarting Training for Rice Disease Classifier...")
    history = model.fit(
        train_generator,
        epochs=EPOCHS,
        validation_data=val_generator,
        verbose=1
    )

    # --- 6. Save and Results ---
    model.save(MODEL_SAVE_PATH)
    print(f"\nSUCCESS: Disease model saved at: {MODEL_SAVE_PATH}")
    
    final_acc = history.history['accuracy'][-1]
    final_val_acc = history.history['val_accuracy'][-1]
    print(f"Final Training Accuracy: {final_acc * 100:.2f}%")
    print(f"Final Validation Accuracy: {final_val_acc * 100:.2f}%")

if __name__ == "__main__":
    if os.path.exists(TRAIN_DIR) and os.path.exists(VAL_DIR):
        train_classifier()
    else:
        print(f"Error: Dataset not found. Please ensure images are in {TRAIN_DIR}")
