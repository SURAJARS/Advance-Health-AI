import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserIcon, HeartIcon, ScaleIcon, CalendarIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const HealthInput = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    age: '',
    sex: '',
    cp: '',
    trestbps: '',
    chol: '',
    fbs: '',
    restecg: '',
    thalach: '',
    exang: '',
    oldpeak: '',
    slope: '',
    ca: '',
    thal: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const requiredFields = Object.keys(formData);
    const emptyFields = requiredFields.filter(field => !formData[field]);
    
    if (emptyFields.length > 0) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Store form data in localStorage for prediction page
      localStorage.setItem('healthData', JSON.stringify(formData));
      toast.success('Health data saved successfully!');
      navigate('/prediction');
    } catch (error) {
      toast.error('Failed to save health data');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formSections = [
    {
      title: 'Personal Information',
      icon: UserIcon,
      fields: [
        { name: 'age', label: 'Age', type: 'number', min: 1, max: 120, placeholder: 'Enter your age' },
        { 
          name: 'sex', 
          label: 'Sex', 
          type: 'select', 
          options: [
            { value: '', label: 'Select sex' },
            { value: '1', label: 'Male' },
            { value: '0', label: 'Female' }
          ]
        }
      ]
    },
    {
      title: 'Chest Pain & Blood Pressure',
      icon: HeartIcon,
      fields: [
        { 
          name: 'cp', 
          label: 'Chest Pain Type', 
          type: 'select',
          options: [
            { value: '', label: 'Select chest pain type' },
            { value: '0', label: 'Typical Angina' },
            { value: '1', label: 'Atypical Angina' },
            { value: '2', label: 'Non-Anginal Pain' },
            { value: '3', label: 'Asymptomatic' }
          ]
        },
        { name: 'trestbps', label: 'Resting Blood Pressure', type: 'number', min: 80, max: 200, placeholder: 'mmHg (e.g., 120)' }
      ]
    },
    {
      title: 'Cholesterol & Blood Sugar',
      icon: ScaleIcon,
      fields: [
        { name: 'chol', label: 'Cholesterol Level', type: 'number', min: 100, max: 600, placeholder: 'mg/dl (e.g., 200)' },
        { 
          name: 'fbs', 
          label: 'Fasting Blood Sugar > 120 mg/dl', 
          type: 'select',
          options: [
            { value: '', label: 'Select blood sugar level' },
            { value: '1', label: 'Yes (> 120 mg/dl)' },
            { value: '0', label: 'No (≤ 120 mg/dl)' }
          ]
        }
      ]
    },
    {
      title: 'ECG & Heart Rate',
      icon: CalendarIcon,
      fields: [
        { 
          name: 'restecg', 
          label: 'Resting ECG Results', 
          type: 'select',
          options: [
            { value: '', label: 'Select ECG results' },
            { value: '0', label: 'Normal' },
            { value: '1', label: 'ST-T Wave Abnormality' },
            { value: '2', label: 'Left Ventricular Hypertrophy' }
          ]
        },
        { name: 'thalach', label: 'Maximum Heart Rate', type: 'number', min: 60, max: 220, placeholder: 'bpm (e.g., 150)' }
      ]
    }
  ];

  const additionalFields = [
    { 
      name: 'exang', 
      label: 'Exercise Induced Angina', 
      type: 'select',
      options: [
        { value: '', label: 'Select option' },
        { value: '1', label: 'Yes' },
        { value: '0', label: 'No' }
      ]
    },
    { name: 'oldpeak', label: 'ST Depression', type: 'number', step: '0.1', min: 0, max: 10, placeholder: 'e.g., 1.0' },
    { 
      name: 'slope', 
      label: 'Slope of Peak Exercise ST Segment', 
      type: 'select',
      options: [
        { value: '', label: 'Select slope' },
        { value: '0', label: 'Upsloping' },
        { value: '1', label: 'Flat' },
        { value: '2', label: 'Downsloping' }
      ]
    },
    { name: 'ca', label: 'Number of Major Vessels', type: 'number', min: 0, max: 4, placeholder: '0-4' },
    { 
      name: 'thal', 
      label: 'Thalassemia', 
      type: 'select',
      options: [
        { value: '', label: 'Select thalassemia type' },
        { value: '1', label: 'Normal' },
        { value: '2', label: 'Fixed Defect' },
        { value: '3', label: 'Reversible Defect' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl animate-pulse-slow">
            <HeartIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-4">
            Health Information Input
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Please provide your health information for accurate disease prediction. All data is processed securely and confidentially.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Main Form Sections */}
          {formSections.map((section, sectionIndex) => {
            const IconComponent = section.icon;
            return (
              <div key={sectionIndex} className="glass-card p-8 rounded-2xl">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center shadow-lg">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">{section.title}</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {section.fields.map((field) => (
                    <div key={field.name} className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        {field.label}
                      </label>
                      {field.type === 'select' ? (
                        <select
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleChange}
                          className="form-input w-full"
                          required
                        >
                          {field.options.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleChange}
                          className="form-input w-full"
                          placeholder={field.placeholder}
                          min={field.min}
                          max={field.max}
                          step={field.step}
                          required
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Additional Fields */}
          <div className="glass-card p-8 rounded-2xl">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 gradient-secondary rounded-xl flex items-center justify-center shadow-lg">
                <HeartIcon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Additional Health Metrics</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {additionalFields.map((field) => (
                <div key={field.name} className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    {field.label}
                  </label>
                  {field.type === 'select' ? (
                    <select
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      className="form-input w-full"
                      required
                    >
                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      className="form-input w-full"
                      placeholder={field.placeholder}
                      min={field.min}
                      max={field.max}
                      step={field.step}
                      required
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary px-12 py-4 text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <HeartIcon className="w-6 h-6" />
                  <span>Get Health Prediction</span>
                </div>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HealthInput;
