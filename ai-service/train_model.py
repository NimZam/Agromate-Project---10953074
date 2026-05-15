import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.preprocessing.image import ImageDataGenerator
import matplotlib.pyplot as plt
import os

"""
AgroMate: Rice Disease Model Training Script (Transfer Learning)
---------------------------------------------------------------
This script uses MobileNetV2 as a base model to train a custom 
classifier for 4 categories: Healthy, Brown Spot, Rice Blast, Blight.

Requirements:
- pip install tensorflow matplotlib
- A dataset organized into folders: dataset/train/Healthy, dataset/train/BrownSpot, etc.
"""

def build_model(num_classes):
    # Load MobileNetV2 with pre-trained ImageNet weights
    base_model = tf.keras.applications.MobileNetV2(
        input_shape=(224, 224, 3),
        include_top=False,
        weights='imagenet'
    )
    
    # Freeze the base model
    base_model.trainable = False
    
    # Create the custom head
    model = models.Sequential([
        base_model,
        layers.GlobalAveragePooling2D(),
        layers.Dense(128, activation='relu'),
        layers.Dropout(0.2),
        layers.Dense(num_classes, activation='softmax')
    ])
    
    model.compile(
        optimizer='adam',
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    
    return model

def train(data_dir, epochs=10):
    # Data Augmentation to improve generalization
    train_datagen = ImageDataGenerator(
        rescale=1./255,
        rotation_range=20,
        width_shift_range=0.2,
        height_shift_range=0.2,
        horizontal_flip=True,
        validation_split=0.2
    )

    train_generator = train_datagen.flow_from_directory(
        data_dir,
        target_size=(224, 224),
        batch_size=32,
        class_mode='categorical',
        subset='training'
    )

    validation_generator = train_datagen.flow_from_directory(
        data_dir,
        target_size=(224, 224),
        batch_size=32,
        class_mode='categorical',
        subset='validation'
    )

    model = build_model(num_classes=train_generator.num_classes)
    
    print("Starting training...")
    history = model.fit(
        train_generator,
        epochs=epochs,
        validation_data=validation_generator
    )
    
    # Save the model
    model.save('rice_disease_model.h5')
    print("Model saved as rice_disease_model.h5")
    
    return history

if __name__ == "__main__":
    # Ensure you have a 'dataset' folder with training images
    dataset_path = 'dataset'
    if os.path.exists(dataset_path):
        train(dataset_path)
    else:
        print("Error: 'dataset' folder not found. Please create one with disease subfolders.")
