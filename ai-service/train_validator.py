import tensorflow as tf
from tensorflow.keras import layers, models, optimizers
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications import MobileNetV2
import os

# --- 1. Configuration ---
IMG_SIZE = (224, 224)
BATCH_SIZE = 32
LEARNING_RATE = 0.0001
EPOCHS = 15
TRAIN_DIR = 'data/validator_dataset/train'
VAL_DIR = 'data/validator_dataset/val'
MODEL_SAVE_PATH = 'models/rice_validator.h5'

def train_validator():
    # Ensure models directory exists
    if not os.path.exists('models'):
        os.makedirs('models')

    # --- 2. Data Preparation (Augmentation) ---
    # We use augmentation for training but only rescaling for validation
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

    print("Loading training data...")
    train_generator = train_datagen.flow_from_directory(
        TRAIN_DIR,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical'
    )

    print("Loading validation data...")
    val_generator = val_datagen.flow_from_directory(
        VAL_DIR,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical'
    )

    # --- 3. Model Architecture ---
    # Load pre-trained MobileNetV2
    base_model = MobileNetV2(
        weights='imagenet',
        include_top=False,
        input_shape=(224, 224, 3)
    )

    # Freeze the base model to preserve ImageNet weights
    base_model.trainable = False

    # Create custom head
    model = models.Sequential([
        base_model,
        layers.GlobalAveragePooling2D(),
        layers.Dense(128, activation='relu'),
        layers.Dropout(0.3),
        layers.Dense(2, activation='softmax') # 2 classes: rice_leaf, other
    ])

    # --- 4. Compilation ---
    model.compile(
        optimizer=optimizers.Adam(learning_rate=LEARNING_RATE),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )

    model.summary()

    # --- 5. Training ---
    print("\nStarting Training (Transfer Learning)...")
    history = model.fit(
        train_generator,
        epochs=EPOCHS,
        validation_data=val_generator,
        verbose=1
    )

    # --- 6. Save and Evaluate ---
    model.save(MODEL_SAVE_PATH)
    print(f"\nModel saved successfully at: {MODEL_SAVE_PATH}")
    
    final_val_acc = history.history['val_accuracy'][-1]
    print(f"Final Validation Accuracy: {final_val_acc * 100:.2f}%")

if __name__ == "__main__":
    # Check if data directories exist before starting
    if os.path.exists(TRAIN_DIR) and os.path.exists(VAL_DIR):
        train_validator()
    else:
        print(f"Error: Dataset directories not found at {TRAIN_DIR}. Please set up your data folders first.")
