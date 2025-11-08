# Advance Health AI Prediction System

A modern, full-stack health prediction system built with **React** frontend and **FastAPI** backend, featuring AI-powered disease prediction, synthetic data generation, and comprehensive health analytics.

## 🚀 Features

- **AI Disease Prediction**: Random Forest ML model for accurate health predictions
- **Interactive Dashboard**: Modern React UI with real-time visualizations
- **Synthetic Data Generation**: Create balanced health datasets for training
- **Model Performance Analytics**: Comprehensive ML model evaluation
- **Health Input Forms**: User-friendly health data collection
- **RESTful API**: FastAPI backend with automatic documentation
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS

## 🏗️ Architecture

```
react_fastapi/
├── backend/                 # FastAPI Server
│   ├── main.py             # API endpoints & ML models
│   └── requirements.txt    # Python dependencies
└── frontend/               # React Application
    ├── src/
    │   ├── components/     # Reusable UI components
    │   ├── pages/         # Main application pages
    │   ├── services/      # API service layer
    │   └── App.js         # Main React app
    ├── public/            # Static assets
    └── package.json       # Node.js dependencies
```

## 🛠️ Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### 1. Backend Setup (FastAPI)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at: `http://localhost:8000`
API Documentation: `http://localhost:8000/docs`

### 2. Frontend Setup (React)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

The React app will be available at: `http://localhost:3000`

## 📱 Application Pages

1. **Home** - Landing page with system overview
2. **Health Input** - Form for entering health parameters
3. **Prediction** - AI prediction results with confidence scores
4. **Model Performance** - ML model analytics and metrics
5. **Data Generator** - Synthetic health data creation

## 🔧 API Endpoints

- `GET /` - Health check
- `POST /predict` - Health prediction
- `POST /generate-data` - Generate synthetic data
- `GET /model-performance` - Model metrics
- `GET /health-data-sample` - Sample data

## 🧪 Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **scikit-learn** - Machine learning library
- **pandas** - Data manipulation
- **numpy** - Numerical computing
- **plotly** - Data visualization

### Frontend
- **React 18** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Plotly.js** - Interactive charts

## 🚀 Production Deployment

### Backend (FastAPI)
```bash
# Install production server
pip install gunicorn

# Run with Gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

### Frontend (React)
```bash
# Build for production
npm run build

# Serve static files (example with serve)
npx serve -s build -l 3000
```

## 🔒 Environment Variables

Create `.env` files for configuration:

**Backend (.env)**
```
CORS_ORIGINS=http://localhost:3000,https://yourdomain.com
MODEL_PATH=./models/
DATA_PATH=./data/
```

**Frontend (.env)**
```
REACT_APP_API_URL=http://localhost:8000
REACT_APP_VERSION=2.0.0
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
python -m pytest tests/
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📊 Model Information

- **Algorithm**: Random Forest Classifier
- **Features**: Age, Gender, Blood Pressure, Cholesterol, Glucose, BMI, Smoking Status, Symptoms
- **Diseases Predicted**: Diabetes, Hypertension, Heart Disease, Obesity, Respiratory Issues
- **Accuracy**: Cross-validated performance metrics available in Model Performance page

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@advancehealth.ai or create an issue in the repository.

## 🔄 Migration from Streamlit

This project was migrated from a Streamlit application to provide:
- Better scalability and performance
- Modern, responsive UI/UX
- Production-ready architecture
- Enhanced customization capabilities
- Real-time features and better user experience

---

**Built with ❤️ for better healthcare through AI**
