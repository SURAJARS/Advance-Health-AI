import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { predictHealth } from '../services/api';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Prediction = () => {
  const navigate = useNavigate();
  const [healthData, setHealthData] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCity, setSelectedCity] = useState('');
  const [showDoctors, setShowDoctors] = useState(false);

  // Sample doctor data organized by city and specialization
  const doctorDatabase = {
    'Mumbai': {
      'Heart Disease': [
        { name: 'Dr. Rajesh Sharma', specialty: 'Cardiologist', experience: '15 years', rating: 4.8, hospital: 'Kokilaben Dhirubhai Ambani Hospital', phone: '+91-9876543210' },
        { name: 'Dr. Priya Patel', specialty: 'Cardiac Surgeon', experience: '20 years', rating: 4.9, hospital: 'Lilavati Hospital', phone: '+91-9876543211' },
        { name: 'Dr. Amit Kumar', specialty: 'Interventional Cardiologist', experience: '12 years', rating: 4.7, hospital: 'Fortis Hospital Mulund', phone: '+91-9876543212' }
      ],
      'Diabetes': [
        { name: 'Dr. Sunita Gupta', specialty: 'Endocrinologist', experience: '18 years', rating: 4.8, hospital: 'Breach Candy Hospital', phone: '+91-9876543213' },
        { name: 'Dr. Vikram Singh', specialty: 'Diabetes Specialist', experience: '14 years', rating: 4.6, hospital: 'Jaslok Hospital', phone: '+91-9876543214' }
      ],
      'Hypertension': [
        { name: 'Dr. Meera Joshi', specialty: 'Cardiologist', experience: '16 years', rating: 4.7, hospital: 'Hinduja Hospital', phone: '+91-9876543215' },
        { name: 'Dr. Ravi Agarwal', specialty: 'Internal Medicine', experience: '13 years', rating: 4.5, hospital: 'Tata Memorial Hospital', phone: '+91-9876543216' }
      ],
      'Asthma': [
        { name: 'Dr. Kavita Malhotra', specialty: 'Pulmonologist', experience: '11 years', rating: 4.6, hospital: 'KEM Hospital', phone: '+91-9876543217' },
        { name: 'Dr. Anand Rao', specialty: 'Allergy & Immunology', experience: '9 years', rating: 4.4, hospital: 'Nanavati Hospital', phone: '+91-9876543218' }
      ],
      'Flu': [
        { name: 'Dr. Neha Verma', specialty: 'Family Medicine', experience: '8 years', rating: 4.3, hospital: 'Wockhardt Hospital', phone: '+91-9876543219' },
        { name: 'Dr. Suresh Reddy', specialty: 'Internal Medicine', experience: '10 years', rating: 4.5, hospital: 'Global Hospital', phone: '+91-9876543220' }
      ]
    },
    'Delhi': {
      'Heart Disease': [
        { name: 'Dr. Ashok Mehta', specialty: 'Cardiologist', experience: '19 years', rating: 4.9, hospital: 'All India Institute of Medical Sciences (AIIMS)', phone: '+91-9876543301' },
        { name: 'Dr. Shalini Kapoor', specialty: 'Cardiac Surgeon', experience: '17 years', rating: 4.8, hospital: 'Fortis Escorts Heart Institute', phone: '+91-9876543302' },
        { name: 'Dr. Rohit Bhatia', specialty: 'Interventional Cardiologist', experience: '14 years', rating: 4.7, hospital: 'Max Super Speciality Hospital', phone: '+91-9876543303' }
      ],
      'Diabetes': [
        { name: 'Dr. Anjali Saxena', specialty: 'Endocrinologist', experience: '15 years', rating: 4.7, hospital: 'Apollo Hospital', phone: '+91-9876543304' },
        { name: 'Dr. Manoj Chawla', specialty: 'Diabetes Specialist', experience: '12 years', rating: 4.6, hospital: 'Sir Ganga Ram Hospital', phone: '+91-9876543305' }
      ],
      'Hypertension': [
        { name: 'Dr. Deepak Chopra', specialty: 'Cardiologist', experience: '14 years', rating: 4.5, hospital: 'Medanta - The Medicity', phone: '+91-9876543306' },
        { name: 'Dr. Pooja Sharma', specialty: 'Internal Medicine', experience: '11 years', rating: 4.4, hospital: 'BLK Super Speciality Hospital', phone: '+91-9876543307' }
      ],
      'Asthma': [
        { name: 'Dr. Rajiv Dang', specialty: 'Pulmonologist', experience: '13 years', rating: 4.7, hospital: 'Indraprastha Apollo Hospital', phone: '+91-9876543308' },
        { name: 'Dr. Smita Jain', specialty: 'Allergy & Immunology', experience: '10 years', rating: 4.5, hospital: 'Fortis Hospital Shalimar Bagh', phone: '+91-9876543309' }
      ],
      'Flu': [
        { name: 'Dr. Vinod Kumar', specialty: 'Family Medicine', experience: '7 years', rating: 4.2, hospital: 'Moolchand Hospital', phone: '+91-9876543310' },
        { name: 'Dr. Ritu Agarwal', specialty: 'Internal Medicine', experience: '9 years', rating: 4.3, hospital: 'Rockland Hospital', phone: '+91-9876543311' }
      ]
    },
    'Bangalore': {
      'Heart Disease': [
        { name: 'Dr. Srinivas Rao', specialty: 'Cardiologist', experience: '21 years', rating: 4.9, hospital: 'Narayana Hrudayalaya', phone: '+91-9876543401' },
        { name: 'Dr. Lakshmi Prasad', specialty: 'Cardiac Surgeon', experience: '18 years', rating: 4.8, hospital: 'Fortis Hospital Bannerghatta Road', phone: '+91-9876543402' },
        { name: 'Dr. Kiran Reddy', specialty: 'Interventional Cardiologist', experience: '15 years', rating: 4.7, hospital: 'Manipal Hospital', phone: '+91-9876543403' }
      ],
      'Diabetes': [
        { name: 'Dr. Ramesh Babu', specialty: 'Endocrinologist', experience: '16 years', rating: 4.8, hospital: 'Apollo Hospital Bannerghatta', phone: '+91-9876543404' },
        { name: 'Dr. Gayatri Devi', specialty: 'Diabetes Specialist', experience: '13 years', rating: 4.6, hospital: 'Columbia Asia Hospital', phone: '+91-9876543405' }
      ],
      'Hypertension': [
        { name: 'Dr. Venkatesh Murthy', specialty: 'Cardiologist', experience: '12 years', rating: 4.6, hospital: 'Sakra World Hospital', phone: '+91-9876543406' },
        { name: 'Dr. Shobha Nair', specialty: 'Internal Medicine', experience: '14 years', rating: 4.5, hospital: 'BGS Gleneagles Global Hospital', phone: '+91-9876543407' }
      ],
      'Asthma': [
        { name: 'Dr. Sunil Gowda', specialty: 'Pulmonologist', experience: '14 years', rating: 4.7, hospital: 'Aster CMI Hospital', phone: '+91-9876543408' },
        { name: 'Dr. Preethi Menon', specialty: 'Allergy & Immunology', experience: '11 years', rating: 4.4, hospital: 'Vikram Hospital', phone: '+91-9876543409' }
      ],
      'Flu': [
        { name: 'Dr. Harish Kumar', specialty: 'Family Medicine', experience: '9 years', rating: 4.4, hospital: 'St. Johns Medical College Hospital', phone: '+91-9876543410' },
        { name: 'Dr. Divya Shetty', specialty: 'Internal Medicine', experience: '8 years', rating: 4.3, hospital: 'Cloudnine Hospital', phone: '+91-9876543411' }
      ]
    },
    'Chennai': {
      'Heart Disease': [
        { name: 'Dr. Murugan Krishnan', specialty: 'Cardiologist', experience: '22 years', rating: 4.9, hospital: 'Apollo Hospital Greams Road', phone: '+91-9876543501' },
        { name: 'Dr. Kamala Selvi', specialty: 'Cardiac Surgeon', experience: '19 years', rating: 4.8, hospital: 'Fortis Malar Hospital', phone: '+91-9876543502' }
      ],
      'Diabetes': [
        { name: 'Dr. Balaji Raman', specialty: 'Endocrinologist', experience: '17 years', rating: 4.7, hospital: 'MIOT International', phone: '+91-9876543503' },
        { name: 'Dr. Vasantha Kumari', specialty: 'Diabetes Specialist', experience: '14 years', rating: 4.6, hospital: 'Gleneagles Global Health City', phone: '+91-9876543504' }
      ],
      'Hypertension': [
        { name: 'Dr. Rajesh Kannan', specialty: 'Cardiologist', experience: '15 years', rating: 4.6, hospital: 'Vijaya Hospital', phone: '+91-9876543505' }
      ],
      'Asthma': [
        { name: 'Dr. Sudha Ramesh', specialty: 'Pulmonologist', experience: '12 years', rating: 4.5, hospital: 'Stanley Medical College', phone: '+91-9876543506' }
      ],
      'Flu': [
        { name: 'Dr. Arjun Prasad', specialty: 'Family Medicine', experience: '10 years', rating: 4.4, hospital: 'Sri Ramachandra Medical Centre', phone: '+91-9876543507' }
      ]
    },
    'Hyderabad': {
      'Heart Disease': [
        { name: 'Dr. Venkat Reddy', specialty: 'Cardiologist', experience: '20 years', rating: 4.8, hospital: 'CARE Hospitals', phone: '+91-9876543601' },
        { name: 'Dr. Madhavi Latha', specialty: 'Cardiac Surgeon', experience: '16 years', rating: 4.7, hospital: 'Apollo Hospital Jubilee Hills', phone: '+91-9876543602' }
      ],
      'Diabetes': [
        { name: 'Dr. Srinath Reddy', specialty: 'Endocrinologist', experience: '18 years', rating: 4.8, hospital: 'Yashoda Hospitals', phone: '+91-9876543603' }
      ],
      'Hypertension': [
        { name: 'Dr. Padma Rao', specialty: 'Internal Medicine', experience: '13 years', rating: 4.5, hospital: 'Continental Hospitals', phone: '+91-9876543604' }
      ],
      'Asthma': [
        { name: 'Dr. Krishna Murthy', specialty: 'Pulmonologist', experience: '11 years', rating: 4.6, hospital: 'KIMS Hospitals', phone: '+91-9876543605' }
      ],
      'Flu': [
        { name: 'Dr. Lakshmi Devi', specialty: 'Family Medicine', experience: '8 years', rating: 4.3, hospital: 'Rainbow Hospitals', phone: '+91-9876543606' }
      ]
    }
  };

  const cities = Object.keys(doctorDatabase);

  useEffect(() => {
    // Load health data from localStorage
    const savedData = localStorage.getItem('healthData');
    if (savedData) {
      setHealthData(JSON.parse(savedData));
    } else {
      toast.error('No health data found. Please enter your health information first.');
      navigate('/health-input');
    }
  }, [navigate]);

  const handlePredict = async () => {
    if (!healthData) return;

    setIsLoading(true);
    try {
      const result = await predictHealth(healthData);
      setPrediction(result);
      toast.success('Health prediction completed!');
    } catch (error) {
      toast.error('Failed to get prediction. Please ensure the backend is running.');
      console.error('Prediction error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'High Confidence': return 'text-red-600 bg-red-100';
      case 'Moderate Confidence': return 'text-yellow-600 bg-yellow-100';
      case 'Low Confidence': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPredictionColor = (prediction) => {
    const highRisk = ['Heart Disease', 'Diabetes', 'Hypertension'];
    if (highRisk.includes(prediction)) return 'text-red-600 bg-red-100';
    if (prediction === 'Asthma') return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  if (!healthData) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-gray-600">Loading health data...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">AI Health Prediction</h1>

      {/* Health Data Summary */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Health Information</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-600">Age</p>
            <p className="font-semibold">{healthData.age} years</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-600">Gender</p>
            <p className="font-semibold">{healthData.gender}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-600">Blood Pressure</p>
            <p className="font-semibold">{healthData.blood_pressure} mmHg</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-600">BMI</p>
            <p className="font-semibold">{healthData.bmi}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-600">Cholesterol</p>
            <p className="font-semibold">{healthData.cholesterol} mg/dL</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-600">Glucose</p>
            <p className="font-semibold">{healthData.glucose_level} mg/dL</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-600">Smoking</p>
            <p className="font-semibold">{healthData.smoking_status}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-sm text-gray-600">Symptoms</p>
            <p className="font-semibold">{healthData.symptoms || 'None'}</p>
          </div>
        </div>
        
        <div className="mt-6 flex space-x-4">
          <button
            onClick={() => navigate('/health-input')}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Edit Information
          </button>
          <button
            onClick={handlePredict}
            disabled={isLoading}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {isLoading ? 'Analyzing...' : 'Get AI Prediction'}
          </button>
        </div>
      </div>

      {/* Prediction Results */}
      {prediction && (
        <div className="space-y-8">
          {/* Main Prediction */}
          <div className="bg-white shadow-lg rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Prediction Result</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`p-4 rounded-lg ${getPredictionColor(prediction.prediction)}`}>
                <h3 className="font-semibold text-lg">Predicted Condition</h3>
                <p className="text-2xl font-bold mt-2">{prediction.prediction}</p>
              </div>
              
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="font-semibold text-lg text-gray-700">Confidence Score</h3>
                <p className="text-2xl font-bold mt-2 text-gray-900">
                  {(prediction.confidence * 100).toFixed(1)}%
                </p>
              </div>
              
              <div className={`p-4 rounded-lg ${getRiskColor(prediction.risk_level)}`}>
                <h3 className="font-semibold text-lg">Risk Level</h3>
                <p className="text-xl font-bold mt-2">{prediction.risk_level}</p>
              </div>
            </div>
          </div>

          {/* Probability Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Disease Probabilities</h3>
              <div className="h-64">
                <Pie
                  data={{
                    labels: Object.keys(prediction.probabilities),
                    datasets: [{
                      data: Object.values(prediction.probabilities),
                      backgroundColor: [
                        '#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6'
                      ],
                      borderWidth: 2,
                    }]
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom',
                      }
                    }
                  }}
                />
              </div>
            </div>

            <div className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Probability Breakdown</h3>
              <div className="h-64">
                <Bar
                  data={{
                    labels: Object.keys(prediction.probabilities),
                    datasets: [{
                      label: 'Probability',
                      data: Object.values(prediction.probabilities),
                      backgroundColor: '#3b82f6',
                      borderColor: '#1d4ed8',
                      borderWidth: 1,
                    }]
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      y: {
                        beginAtZero: true,
                        max: 1,
                        ticks: {
                          callback: function(value) {
                            return (value * 100).toFixed(0) + '%';
                          }
                        }
                      }
                    },
                    plugins: {
                      legend: {
                        display: false,
                      }
                    }
                  }}
                />
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-white shadow-lg rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Personalized Health Recommendations</h3>
            <div className="space-y-3">
              {prediction.recommendations.map((recommendation, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </span>
                  <p className="text-gray-700">{recommendation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Doctor Consultation Section */}
          <div className="bg-white shadow-lg rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">🩺 Find Specialist Doctors</h3>
            <p className="text-gray-600 mb-4">
              Based on your predicted condition ({prediction.prediction}), we recommend consulting with a specialist. 
              Select your city to find qualified doctors near you.
            </p>
            
            <div className="mb-4">
              <label htmlFor="city-select" className="block text-sm font-medium text-gray-700 mb-2">
                Select Your City:
              </label>
              <select
                id="city-select"
                value={selectedCity}
                onChange={(e) => {
                  setSelectedCity(e.target.value);
                  setShowDoctors(!!e.target.value);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Choose a city...</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {showDoctors && selectedCity && doctorDatabase[selectedCity][prediction.prediction] && (
              <div className="mt-6">
                <h4 className="text-md font-semibold text-gray-800 mb-4">
                  Recommended Specialists in {selectedCity} for {prediction.prediction}:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {doctorDatabase[selectedCity][prediction.prediction].map((doctor, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-semibold text-gray-900">{doctor.name}</h5>
                        <div className="flex items-center">
                          <span className="text-yellow-400">⭐</span>
                          <span className="text-sm text-gray-600 ml-1">{doctor.rating}</span>
                        </div>
                      </div>
                      <p className="text-blue-600 text-sm font-medium">{doctor.specialty}</p>
                      <p className="text-gray-600 text-sm">{doctor.experience} experience</p>
                      <p className="text-gray-600 text-sm">{doctor.hospital}</p>
                      <div className="mt-3 flex justify-between items-center">
                        <span className="text-sm text-gray-500">{doctor.phone}</span>
                        <button 
                          onClick={() => toast.success(`Booking appointment with ${doctor.name}...`)}
                          className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
                        >
                          Book Appointment
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showDoctors && selectedCity && !doctorDatabase[selectedCity][prediction.prediction] && (
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800">
                  No specialists found for {prediction.prediction} in {selectedCity}. 
                  Please try a different city or consult with a general practitioner.
                </p>
              </div>
            )}
          </div>

          {/* Disclaimer */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Disclaimer</h3>
            <p className="text-yellow-700">
              This AI prediction is for informational purposes only and should not replace professional medical advice. 
              Always consult with qualified healthcare professionals for proper diagnosis and treatment. 
              If you're experiencing serious symptoms, seek immediate medical attention.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Prediction;
