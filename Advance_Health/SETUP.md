# Advance Health System - Setup Guide

This guide will help you set up and run the complete Advance Health AI prediction system with both Streamlit and React+FastAPI implementations.

## Prerequisites

- Python 3.8+ installed
- Node.js 16+ and npm installed
- Git (optional, for version control)

## Project Structure

```
Advance_health/
├── README.md                          # Main project documentation
├── SETUP.md                          # This setup guide
├── streamlit_app/                    # Original Streamlit implementation
│   ├── app.py                       # Main Streamlit application
│   └── requirements.txt             # Python dependencies
└── react_fastapi/                   # Modern React + FastAPI implementation
    ├── backend/                     # FastAPI backend
    │   ├── main.py                 # FastAPI server with ML models
    │   └── requirements.txt        # Backend dependencies
    └── frontend/                    # React frontend
        ├── src/                    # Source code
        │   ├── components/         # React components
        │   ├── pages/             # Page components
        │   ├── services/          # API service layer
        │   ├── App.js             # Main React app
        │   ├── index.js           # Entry point
        │   └── index.css          # Styles
        ├── public/                # Public assets
        ├── package.json           # Frontend dependencies
        └── tailwind.config.js     # Tailwind CSS config
```

## Quick Start

### Option 1: Run Streamlit App (Simple)

1. **Navigate to the Streamlit directory:**
   ```bash
   cd /home/labuser/Downloads/Advance_health/streamlit_app
   ```

2. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the Streamlit app:**
   ```bash
   streamlit run app.py
   ```

4. **Access the application:**
   - Open your browser and go to `http://localhost:8501`
   - The Streamlit app will be ready to use immediately

### Option 2: Run React + FastAPI System (Advanced)

#### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd /home/labuser/Downloads/Advance_health/react_fastapi/backend
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install backend dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the FastAPI server:**
   ```bash
   python main.py
   ```
   
   Or alternatively:
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```

5. **Verify backend is running:**
   - API will be available at `http://localhost:8000`
   - API documentation at `http://localhost:8000/docs`

#### Frontend Setup

1. **Open a new terminal and navigate to frontend directory:**
   ```bash
   cd /home/labuser/Downloads/Advance_health/react_fastapi/frontend
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Start the React development server:**
   ```bash
   npm start
   ```

4. **Access the application:**
   - Frontend will be available at `http://localhost:3000`
   - The React app will automatically connect to the FastAPI backend

## Usage Instructions

### For Streamlit App:

1. **Generate Data:** Use the "Data Generator" page to create synthetic health data
2. **Train Models:** Train the AI models using the generated data
3. **Health Input:** Enter your health information in the "Health Input" page
4. **Get Predictions:** View AI predictions and recommendations
5. **Explore Features:** Check model performance, doctor consultation, and AI chatbot

### For React + FastAPI System:

1. **Generate Data:** Go to "Data Generator" page and create synthetic health records
2. **Train Model:** Click "Train Model" to prepare the AI system
3. **Health Input:** Fill out the comprehensive health form
4. **AI Prediction:** Get real-time predictions with interactive visualizations
5. **Model Performance:** View detailed analytics and model metrics

## System Features

### Core Functionality
- **AI Disease Prediction:** Random Forest model predicting 5 health conditions
- **Synthetic Data Generation:** Balanced datasets for model training
- **Health Recommendations:** Personalized advice based on predictions
- **Model Performance Analytics:** Cross-validation scores and feature importance
- **Interactive Visualizations:** Charts and graphs for data insights

### Supported Health Conditions
- Heart Disease
- Diabetes
- Hypertension
- Asthma
- Flu

### Health Parameters
- Age, Gender, BMI
- Blood Pressure, Cholesterol, Glucose Level
- Smoking Status, Symptoms
- And more comprehensive health indicators

## API Endpoints (FastAPI)

- `GET /` - Health check
- `GET /health` - System status
- `POST /generate-data` - Generate synthetic health data
- `POST /train-model` - Train the ML model
- `POST /predict` - Make health predictions
- `GET /model-performance` - Get model analytics

## Troubleshooting

### Common Issues

1. **Backend not starting:**
   - Check if Python dependencies are installed: `pip list`
   - Ensure you're in the correct directory
   - Check for port conflicts (default: 8000)

2. **Frontend not connecting to backend:**
   - Verify backend is running on `http://localhost:8000`
   - Check browser console for CORS errors
   - Ensure both services are running simultaneously

3. **Model training fails:**
   - Generate synthetic data first before training
   - Check backend logs for detailed error messages
   - Ensure sufficient system memory for model training

4. **Prediction errors:**
   - Train the model before making predictions
   - Verify all required health parameters are provided
   - Check data format matches API expectations

### Performance Tips

1. **For better model performance:**
   - Generate 2000+ synthetic samples
   - Use balanced datasets across all disease classes
   - Regularly retrain with new data

2. **For faster development:**
   - Use `--reload` flag with uvicorn for backend auto-restart
   - Enable React hot reloading for frontend changes
   - Use browser developer tools for debugging

## Development

### Adding New Features

1. **Backend (FastAPI):**
   - Add new endpoints in `main.py`
   - Update Pydantic models for request/response validation
   - Test endpoints using `/docs` interface

2. **Frontend (React):**
   - Create new components in `src/components/`
   - Add new pages in `src/pages/`
   - Update routing in `App.js`
   - Add API calls in `src/services/api.js`

### Code Structure

- **Backend:** Clean FastAPI architecture with separated concerns
- **Frontend:** Component-based React with modern hooks
- **Styling:** Tailwind CSS for responsive design
- **Charts:** Chart.js for interactive visualizations
- **State Management:** React hooks and localStorage

## Security Considerations

- API runs on localhost by default (development mode)
- No authentication implemented (add for production)
- Input validation through Pydantic models
- CORS configured for local development

## Next Steps

1. **Add Authentication:** Implement user login/registration
2. **Database Integration:** Store user data and prediction history
3. **Enhanced ML Models:** Add more sophisticated algorithms
4. **Mobile App:** React Native implementation
5. **Cloud Deployment:** Deploy to AWS/GCP/Azure
6. **Real-time Features:** WebSocket for live updates

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review API documentation at `http://localhost:8000/docs`
3. Check browser console for frontend errors
4. Review backend logs for API issues

---

**Note:** This system is for educational and research purposes. Always consult qualified healthcare professionals for medical advice.
