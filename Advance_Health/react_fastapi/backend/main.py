from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import numpy as np
import random
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score, StratifiedKFold
from typing import Dict, List, Optional
from datetime import datetime

app = FastAPI(
    title="Advance Health API",
    description="AI-powered health prediction system with comprehensive disease detection",
    version="2.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables to store model and data
trained_model = None
synthetic_data = None

# Pydantic models for request/response
class HealthData(BaseModel):
    age: int
    gender: str
    blood_pressure: float
    cholesterol: float
    glucose_level: float
    bmi: float
    smoking_status: str
    symptoms: str

class DataGenerationRequest(BaseModel):
    num_samples: int = 1000

class PredictionResponse(BaseModel):
    prediction: str
    confidence: float
    probabilities: Dict[str, float]
    risk_level: str
    recommendations: List[str]

# Health conditions and their specialists
DISEASE_SPECIALIST_MAP = {
    "Heart Disease": "Cardiologist",
    "Diabetes": "Endocrinologist", 
    "Hypertension": "Cardiologist",
    "Asthma": "Pulmonologist",
    "Flu": "General Physician"
}

@app.get("/")
async def root():
    return {"message": "Advance Health API is running!", "version": "2.0.0"}

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "model_trained": trained_model is not None,
        "data_available": synthetic_data is not None
    }

def generate_synthetic_data(num_samples: int) -> pd.DataFrame:
    """Generate balanced synthetic health data"""
    np.random.seed(42)
    random.seed(42)
    
    diseases = ["Heart Disease", "Diabetes", "Hypertension", "Asthma", "Flu"]
    samples_per_disease = num_samples // len(diseases)
    
    data = []
    
    for disease in diseases:
        for _ in range(samples_per_disease):
            if disease == "Heart Disease":
                age = np.random.normal(55, 12)
                bp = np.random.normal(140, 20)
                cholesterol = np.random.normal(240, 40)
                glucose = np.random.normal(110, 20)
                bmi = np.random.normal(28, 4)
                smoking = np.random.choice(["Smoker", "Non-smoker"], p=[0.4, 0.6])
                symptoms = np.random.choice(["Chest Pain", "Fatigue", "Breathing Difficulty"])
                
            elif disease == "Diabetes":
                age = np.random.normal(50, 15)
                bp = np.random.normal(130, 15)
                cholesterol = np.random.normal(200, 30)
                glucose = np.random.normal(150, 30)
                bmi = np.random.normal(30, 5)
                smoking = np.random.choice(["Smoker", "Non-smoker"], p=[0.3, 0.7])
                symptoms = np.random.choice(["Fatigue", "Dizziness", "Nausea"])
                
            elif disease == "Hypertension":
                age = np.random.normal(45, 12)
                bp = np.random.normal(150, 25)
                cholesterol = np.random.normal(220, 35)
                glucose = np.random.normal(100, 15)
                bmi = np.random.normal(27, 4)
                smoking = np.random.choice(["Smoker", "Non-smoker"], p=[0.35, 0.65])
                symptoms = np.random.choice(["Headache", "Dizziness", "Chest Pain"])
                
            elif disease == "Asthma":
                age = np.random.normal(35, 15)
                bp = np.random.normal(120, 15)
                cholesterol = np.random.normal(180, 25)
                glucose = np.random.normal(95, 10)
                bmi = np.random.normal(24, 3)
                smoking = np.random.choice(["Smoker", "Non-smoker"], p=[0.2, 0.8])
                symptoms = np.random.choice(["Cough", "Breathing Difficulty", "Chest Pain"])
                
            else:  # Flu
                age = np.random.normal(30, 20)
                bp = np.random.normal(115, 10)
                cholesterol = np.random.normal(170, 20)
                glucose = np.random.normal(90, 8)
                bmi = np.random.normal(23, 3)
                smoking = np.random.choice(["Smoker", "Non-smoker"], p=[0.25, 0.75])
                symptoms = np.random.choice(["Fever", "Cough", "Fatigue"])
            
            # Ensure realistic ranges
            age = max(18, min(90, age))
            bp = max(80, min(200, bp))
            cholesterol = max(100, min(400, cholesterol))
            glucose = max(70, min(300, glucose))
            bmi = max(15, min(40, bmi))
            
            gender = np.random.choice(["Male", "Female"])
            
            data.append({
                "Age": int(age),
                "Gender": gender,
                "Blood_Pressure": round(bp, 1),
                "Cholesterol": round(cholesterol, 1),
                "Glucose_Level": round(glucose, 1),
                "BMI": round(bmi, 1),
                "Smoking_Status": smoking,
                "Symptoms": symptoms,
                "Disease": disease
            })
    
    # Add remaining samples to balance exactly
    remaining = num_samples - len(data)
    for i in range(remaining):
        disease = diseases[i % len(diseases)]
        # Generate one more sample for this disease
        # (simplified version of above logic)
        data.append({
            "Age": random.randint(25, 70),
            "Gender": random.choice(["Male", "Female"]),
            "Blood_Pressure": round(random.uniform(100, 160), 1),
            "Cholesterol": round(random.uniform(150, 250), 1),
            "Glucose_Level": round(random.uniform(80, 140), 1),
            "BMI": round(random.uniform(18, 35), 1),
            "Smoking_Status": random.choice(["Smoker", "Non-smoker"]),
            "Symptoms": random.choice(["Cough", "Fatigue", "Headache", "Chest Pain"]),
            "Disease": disease
        })
    
    df = pd.DataFrame(data)
    return df.sample(frac=1).reset_index(drop=True)  # Shuffle the data

@app.post("/generate-data")
async def generate_data(request: DataGenerationRequest):
    """Generate synthetic health data"""
    global synthetic_data
    
    try:
        synthetic_data = generate_synthetic_data(request.num_samples)
        
        # Get basic statistics
        disease_counts = synthetic_data['Disease'].value_counts().to_dict()
        gender_counts = synthetic_data['Gender'].value_counts().to_dict()
        
        return {
            "message": f"Generated {len(synthetic_data)} synthetic health records",
            "total_samples": len(synthetic_data),
            "features": len(synthetic_data.columns) - 1,
            "disease_distribution": disease_counts,
            "gender_distribution": gender_counts,
            "sample_data": synthetic_data.head(5).to_dict('records')
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating data: {str(e)}")

def train_model(df: pd.DataFrame) -> Dict:
    """Train Random Forest model for disease prediction"""
    X = df.drop("Disease", axis=1)
    y = df["Disease"]
    
    # Define preprocessing steps
    categorical_cols = ["Gender", "Smoking_Status", "Symptoms"]
    numeric_cols = ["Age", "Blood_Pressure", "Cholesterol", "Glucose_Level", "BMI"]
    
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_cols),
            ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_cols)
        ]
    )
    
    # Preprocess the data
    X_preprocessed = preprocessor.fit_transform(X)
    
    # Train Random Forest model with optimized parameters
    rf_model = RandomForestClassifier(
        n_estimators=200,
        max_depth=10,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42
    )
    
    rf_model.fit(X_preprocessed, y)
    
    # Perform cross-validation
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    cv_scores = cross_val_score(rf_model, X_preprocessed, y, cv=cv, scoring='accuracy')
    
    # Get feature importance
    feature_names = preprocessor.get_feature_names_out()
    feature_importance = dict(zip(feature_names, rf_model.feature_importances_))
    
    return {
        'model': rf_model,
        'preprocessor': preprocessor,
        'cv_scores': cv_scores,
        'feature_importance': feature_importance,
        'accuracy': cv_scores.mean(),
        'feature_names': list(feature_names)
    }

@app.post("/train-model")
async def train_model_endpoint():
    """Train the machine learning model"""
    global trained_model, synthetic_data
    
    if synthetic_data is None:
        raise HTTPException(status_code=400, detail="No synthetic data available. Generate data first.")
    
    try:
        trained_model = train_model(synthetic_data)
        
        return {
            "message": "Model trained successfully",
            "accuracy": float(trained_model['accuracy']),
            "cv_scores": [float(score) for score in trained_model['cv_scores']],
            "cv_std": float(trained_model['cv_scores'].std()),
            "feature_count": len(trained_model['feature_names']),
            "model_type": "Random Forest"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error training model: {str(e)}")

def get_health_recommendations(prediction: str, health_data: dict) -> List[str]:
    """Generate personalized health recommendations"""
    recommendations = []
    
    # BMI-based recommendations
    bmi = health_data.get('bmi', 25)
    if bmi > 30:
        recommendations.append("🏃‍♂️ Weight Management: Consider consulting a nutritionist and starting a structured exercise program")
    elif bmi > 25:
        recommendations.append("🥗 Healthy Weight: Focus on balanced diet and regular physical activity")
    
    # Blood pressure recommendations
    bp = health_data.get('blood_pressure', 120)
    if bp > 140:
        recommendations.append("🩺 Blood Pressure: Monitor regularly, reduce sodium intake, and consider stress management")
    
    # Cholesterol recommendations
    cholesterol = health_data.get('cholesterol', 200)
    if cholesterol > 240:
        recommendations.append("❤️ Cholesterol: Adopt heart-healthy diet, increase fiber intake, and consider omega-3 supplements")
    
    # Glucose recommendations
    glucose = health_data.get('glucose_level', 100)
    if glucose > 126:
        recommendations.append("🍎 Blood Sugar: Monitor carbohydrate intake, increase physical activity, and regular glucose testing")
    
    # Smoking recommendations
    if health_data.get('smoking_status') == 'Smoker':
        recommendations.append("🚭 Smoking Cessation: Strongly recommended - consult healthcare provider for cessation programs")
    
    # Disease-specific recommendations
    if prediction == "Heart Disease":
        recommendations.extend([
            "❤️ Heart Health: Regular cardio exercise, Mediterranean diet, stress reduction",
            "🩺 Medical Care: Schedule regular cardiology checkups and monitor blood pressure"
        ])
    elif prediction == "Diabetes":
        recommendations.extend([
            "🍽️ Diet Management: Low glycemic index foods, portion control, regular meal timing",
            "📊 Monitoring: Regular blood sugar testing and HbA1c checks"
        ])
    elif prediction == "Hypertension":
        recommendations.extend([
            "🧂 Sodium Reduction: Limit salt intake, increase potassium-rich foods",
            "🧘‍♀️ Stress Management: Regular meditation, yoga, or relaxation techniques"
        ])
    elif prediction == "Asthma":
        recommendations.extend([
            "🌬️ Air Quality: Avoid triggers, use air purifiers, monitor pollen levels",
            "💊 Medication: Keep rescue inhaler handy, follow prescribed treatment plan"
        ])
    elif prediction == "Flu":
        recommendations.extend([
            "💧 Hydration: Increase fluid intake, get adequate rest",
            "🛡️ Prevention: Annual flu vaccination, good hand hygiene"
        ])
    
    # General recommendations
    recommendations.extend([
        "🏋️‍♀️ Exercise: Aim for 150 minutes of moderate exercise per week",
        "😴 Sleep: Maintain 7-9 hours of quality sleep per night",
        "🥬 Nutrition: Focus on whole foods, fruits, vegetables, and limit processed foods"
    ])
    
    return recommendations[:8]  # Limit to top 8 recommendations

@app.post("/predict", response_model=PredictionResponse)
async def predict_disease(health_data: HealthData):
    """Predict disease based on health data"""
    global trained_model
    
    if trained_model is None:
        raise HTTPException(status_code=400, detail="Model not trained. Train the model first.")
    
    try:
        # Prepare input data
        input_data = {
            'Age': health_data.age,
            'Gender': health_data.gender,
            'Blood_Pressure': health_data.blood_pressure,
            'Cholesterol': health_data.cholesterol,
            'Glucose_Level': health_data.glucose_level,
            'BMI': health_data.bmi,
            'Smoking_Status': health_data.smoking_status,
            'Symptoms': health_data.symptoms
        }
        
        # Create DataFrame and preprocess
        input_df = pd.DataFrame([input_data])
        input_preprocessed = trained_model['preprocessor'].transform(input_df)
        
        # Make prediction
        prediction = trained_model['model'].predict(input_preprocessed)[0]
        probabilities = trained_model['model'].predict_proba(input_preprocessed)[0]
        classes = trained_model['model'].classes_
        
        # Calculate confidence and probabilities
        confidence = float(max(probabilities))
        probability_dict = {str(cls): float(prob) for cls, prob in zip(classes, probabilities)}
        
        # Determine risk level
        if confidence > 0.8:
            risk_level = "High"
        elif confidence > 0.6:
            risk_level = "Moderate"
        else:
            risk_level = "Low"
        
        # Generate recommendations
        recommendations = get_health_recommendations(prediction, input_data)
        
        return PredictionResponse(
            prediction=prediction,
            confidence=confidence,
            probabilities=probability_dict,
            risk_level=risk_level,
            recommendations=recommendations
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error making prediction: {str(e)}")

@app.get("/model-performance")
async def get_model_performance():
    """Get model performance metrics"""
    global trained_model
    
    if trained_model is None:
        raise HTTPException(status_code=400, detail="Model not trained. Train the model first.")
    
    try:
        # Sort feature importance
        feature_importance = trained_model['feature_importance']
        sorted_features = sorted(feature_importance.items(), key=lambda x: x[1], reverse=True)
        
        return {
            "model_type": "Random Forest",
            "accuracy": float(trained_model['accuracy']),
            "cv_scores": [float(score) for score in trained_model['cv_scores']],
            "cv_mean": float(trained_model['cv_scores'].mean()),
            "cv_std": float(trained_model['cv_scores'].std()),
            "feature_importance": dict(sorted_features),
            "top_features": dict(sorted_features[:10]),
            "total_features": len(trained_model['feature_names']),
            "model_config": {
                "n_estimators": 200,
                "max_depth": 10,
                "min_samples_split": 5,
                "min_samples_leaf": 2,
                "random_state": 42
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error getting model performance: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
