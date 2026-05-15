# AgroMate – AI-Powered Rice Crop Disease Detection System

AgroMate is a comprehensive, full-stack solution designed to assist farmers and agricultural professionals in identifying rice crop diseases using state-of-the-art Deep Learning. The system provides immediate diagnostic reports, treatment recommendations, and preventative measures in both English and Sinhala.

---

## 1. Project Overview
AgroMate leverages computer vision to bridge the gap between agricultural expertise and field-level diagnosis. By uploading a photo of a rice leaf, users receive an instant classification of the disease along with actionable advice to mitigate crop loss.

## 2. Problem Statement
Rice is a staple crop for millions, yet yields are frequently threatened by diseases that are often difficult for non-experts to diagnose accurately. Late or incorrect diagnosis leads to:
- Excessive or improper use of chemical pesticides.
- Reduced crop yields and economic loss for farmers.
- Food security risks at a national level.

## 3. Current Features Implemented
- **AI-Driven Diagnosis**: Real-time identification of three major rice diseases plus a "Healthy" state.
- **Two-Stage Validation**: An AI-based validator ensures that only rice leaf images are processed, preventing false positives from irrelevant photos.
- **Bilingual Support**: Full localization in English and Sinhala (සිංහල) to ensure accessibility for local farmers.
- **Comprehensive Analysis History**: A robust historical record system that allows farmers to track disease trends over time, monitor the effectiveness of treatments, and maintain a longitudinal health log for their fields.
- **Diagnostic Export & Print**: Generate physical or PDF reports of diagnostic results directly from the analysis page for offline reference.
- **Detailed Diagnostic Reports**: Includes scientific names, symptoms, chemical treatments, organic alternatives, and prevention strategies.
- **Personalized User Dashboard**: Centrally manage all past predictions with status tracking, filtering, and history export options.
- **Admin Infrastructure**: Secure panel for managing users, monitoring system statistics, and viewing global prediction trends.
- **Real-time Updates**: Socket.io integration for seamless communication.
- **Interactive Analytics**: Visual data representations using Recharts.

## 4. Final System Architecture
The system follows a microservices-inspired architecture:
1.  **Frontend**: A modern React SPA for user interaction.
2.  **API Gateway (Backend)**: Node.js/Express server handling authentication, database management, and orchestration.
3.  **AI Service**: A high-performance Python FastAPI service dedicated to model inference.

```mermaid
graph TD
    User((User)) -->|Upload Image| Client[React Frontend]
    Client -->|REST API| Server[Node.js Express Server]
    Server -->|JWT Auth| DB[(MongoDB)]
    Server -->|Internal Request| AIService[Python FastAPI Service]
    AIService -->|Model Inference| MobileNet[MobileNetV2 Models]
    AIService -->|JSON Result| Server
    Server -->|Formatted Report| Client
    Client -->|Socket.io| User
```

## 5. Frontend Technologies
- **Framework**: React 18 (Vite-based)
- **Styling**: Tailwind CSS (Modern, responsive UI)
- **Animations**: Framer Motion (Glassmorphism & micro-interactions)
- **State Management**: React Context API
- **Routing**: React Router Dom v6
- **Icons**: Lucide React
- **Charts**: Recharts
- **Internationalization**: i18next & react-i18next

## 6. Backend Technologies
- **Runtime**: Node.js
- **Framework**: Express.js
- **Real-time**: Socket.io
- **File Handling**: Multer (for image uploads)
- **Utilities**: express-async-handler, dotenv

## 7. AI/ML Technologies
- **Language**: Python 3.9+
- **Deep Learning Framework**: TensorFlow 2.x / Keras
- **Web Framework**: FastAPI
- **Image Processing**: OpenCV (OpenCV-python), PIL, NumPy
- **Model Architecture**: MobileNetV2 (Transfer Learning)

## 8. Database Structure
**MongoDB Collections**:
- **Users**: Stores credentials, profile info, and roles (Admin/User).
- **Predictions**: Stores historical data including image URLs, AI confidence scores, disease details, and timestamps.
- **DiseaseInfo**: (Static/Seeded) Reference data for treatments and symptoms.

## 9. Authentication Flow
1.  **Registration**: User details stored with password hashing via **bcryptjs**.
2.  **Login**: On successful authentication, the server issues a **JSON Web Token (JWT)**.
3.  **Session Management**: JWT is stored in `localStorage` and sent in the `Authorization` header for protected routes.
4.  **Authorization**: Middleware (`protect`, `admin`) validates the token and user roles before granting access to specific endpoints.

## 10. API Structure
### Express API (Port 5000)
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/diseases/history` - Fetch user's prediction history
- `POST /api/diseases/predict` - Upload image for AI analysis
- `GET /api/admin/stats` - Global system statistics (Admin only)

### AI Service API (Port 4000)
- `POST /predict` - Accepts multipart/form-data image and returns classification JSON.

## 11. Folder Structure
```text
AgroMate/
├── client/             # React Frontend
│   ├── src/
│   │   ├── components/ # Reusable UI elements
│   │   ├── pages/      # Dashboard, Login, Landing
│   │   ├── services/   # API call definitions
│   │   └── locales/    # i18n translation files
├── server/             # Node.js Backend
│   ├── config/         # DB Connection
│   ├── controllers/    # Business Logic
│   ├── models/         # Mongoose Schemas
│   ├── routes/         # API Endpoints
│   └── uploads/        # Static image storage
└── ai-service/         # Python AI Service
    ├── models/         # Pre-trained .h5 files
    ├── classifier.py   # Prediction logic
    └── main.py         # FastAPI Entry point
```

## 12. Installation Guide
### Prerequisites
- Node.js (v16+)
- Python (v3.9+)
- MongoDB (Running locally or Atlas)

### Step 1: Backend Setup
```bash
cd server
npm install
# Create .env based on the environment variables section
npm run dev
```

### Step 2: AI Service Setup
```bash
cd ai-service
pip install -r requirements.txt
# Ensure models/rice_validator.h5 and models/rice_classifier.h5 exist
python main.py
```

### Step 3: Frontend Setup
```bash
cd client
npm install
npm run dev
```

## 13. Environment Variables
### Server (.env)
- `PORT`: 5000
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for token signing
- `AI_SERVICE_URL`: `http://127.0.0.1:4000/predict`

### AI Service (.env)
- `GEMINI_API_KEY`: (Optional) Reserved for future multi-modal features.

## 14. Running the Frontend
The frontend runs on `http://localhost:5173` by default via Vite. It communicates with the backend via the `VITE_API_URL` environment variable or defaults to `localhost:5000`.

## 15. Running the Backend
The backend runs on `http://localhost:5000`. It serves static files from the `/uploads` directory and provides the RESTful interface for the client.

## 16. Running the AI Service
The AI service should be started using Uvicorn:
```bash
uvicorn main:app --port 4000 --reload
```

## 17. Model Workflow
1.  **Image Receipt**: FastAPI receives the image via `/predict`.
2.  **Preprocessing**: Resized to 224x224 and normalized (0-1).
3.  **Stage 1 (Validator)**: MobileNetV2 checks if the image is a "Rice Leaf".
    - If `confidence < 0.70`, returns "Invalid".
4.  **Stage 2 (Classifier)**: If valid, the second MobileNetV2 model identifies the specific condition.
5.  **Output**: Returns the predicted class and confidence score.

## 18. Prediction Pipeline
The pipeline is designed for robustness:
- **Rescaling**: Matches the training normalization exactly.
- **Thresholding**: If the disease classifier confidence is below 60%, the system defaults to a "Healthy" status with a warning or suggests re-uploading for accuracy.
- **Export Functionality**: Post-analysis, the system provides a specialized print-optimized view allowing users to save the full diagnostic report as a PDF or print a hard copy for field use.

## 19. Dataset Information
The models were trained on a curated dataset of rice leaf images, categorized into:
- Bacterial Leaf Blight
- Brown Spot
- Rice Blast
- Healthy
- Non-Rice (for validation)

## 20. Current AI Model Details
- **Base Model**: MobileNetV2 (Pre-trained on ImageNet).
- **Custom Layers**: GlobalAveragePooling2D, Dense (Dropout 0.2), Softmax output.
- **Input Size**: (224, 224, 3).
- **Validation Stage**: 1-vs-All Binary Classifier.
- **Classification Stage**: 4-class Categorical Classifier.

## 21. Deployment Information
Currently configured for local development. The architecture is prepared for:
- **Docker**: Can be easily containerized into 3 separate images.
- **Cloud**: Backend and Client can be hosted on platforms like Render/Vercel, while the AI service requires a GPU-enabled or high-RAM instance (e.g., AWS EC2, GCP AI Platform).

## 22. Libraries and Dependencies
- **Core JS**: React, Express, Mongoose, Axios, Socket.io.
- **Core Python**: FastAPI, TensorFlow, Keras, NumPy.
- **UI**: Tailwind, Framer Motion, Lucide.

## 23. Security Features
- **JWT Protection**: All sensitive API endpoints require a valid token.
- **Password Encryption**: No plain-text passwords stored.
- **CORS Configuration**: Restricts access to authorized origins.
- **Validation Logic**: Prevents processing of non-agricultural images to save compute resources.

## 24. Limitations
- **Disease Coverage**: Currently limited to three specific rice diseases.
- **Environmental Factors**: Accuracy may vary with lighting conditions or low-resolution images.
- **Internet Connectivity**: Requires a stable connection to the central server for processing.

## 25. Future Improvements
- **Mobile Application**: Flutter or React Native port for field-offline capabilities.
- **Expanded Disease Library**: Integration of more crop types and diseases.
- **Gemini Pro Vision Integration**: Leveraging LLMs for more conversational and nuanced diagnostic feedback.
- **IoT Integration**: Real-time field monitoring via sensors.
