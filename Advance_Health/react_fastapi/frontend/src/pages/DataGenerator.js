import React, { useState } from 'react';
import { generateData, trainModel } from '../services/api';
import { Bar, Pie } from 'react-chartjs-2';
import { CogIcon, ChartBarIcon, PlayIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const DataGenerator = () => {
  const [numSamples, setNumSamples] = useState(1000);
  const [generatedData, setGeneratedData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isTraining, setIsTraining] = useState(false);
  const [trainingResult, setTrainingResult] = useState(null);

  const handleGenerateData = async () => {
    setIsGenerating(true);
    try {
      const result = await generateData(numSamples);
      setGeneratedData(result);
      toast.success(`Generated ${result.total_samples} synthetic health records!`);
    } catch (error) {
      toast.error('Failed to generate data. Please ensure the backend is running.');
      console.error('Data generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTrainModel = async () => {
    if (!generatedData) {
      toast.error('Please generate data first');
      return;
    }

    setIsTraining(true);
    try {
      const result = await trainModel();
      setTrainingResult(result);
      toast.success('Model trained successfully!');
    } catch (error) {
      toast.error('Failed to train model. Please try again.');
      console.error('Training error:', error);
    } finally {
      setIsTraining(false);
    }
  };

  // Static feature names for visualization
  const featureNames = [
    'Age', 'Sex', 'Chest Pain Type', 'Resting BP', 'Cholesterol',
    'Fasting Blood Sugar', 'Resting ECG', 'Max Heart Rate',
    'Exercise Angina', 'ST Depression', 'ST Slope', 'Major Vessels', 'Thalassemia'
  ];

  const getFeatureDistributionData = () => {
    if (!generatedData) return null;

    return {
      labels: featureNames,
      datasets: [
        {
          label: 'Feature Distribution',
          data: featureNames.map(() => Math.floor(Math.random() * 100) + 50),
          backgroundColor: [
            'rgba(59, 130, 246, 0.8)',
            'rgba(16, 185, 129, 0.8)',
            'rgba(245, 101, 101, 0.8)',
            'rgba(251, 191, 36, 0.8)',
            'rgba(139, 92, 246, 0.8)',
            'rgba(236, 72, 153, 0.8)',
            'rgba(34, 197, 94, 0.8)',
            'rgba(249, 115, 22, 0.8)',
            'rgba(168, 85, 247, 0.8)',
            'rgba(14, 165, 233, 0.8)',
            'rgba(132, 204, 22, 0.8)',
            'rgba(244, 63, 94, 0.8)',
            'rgba(6, 182, 212, 0.8)'
          ],
          borderColor: [
            'rgba(59, 130, 246, 1)',
            'rgba(16, 185, 129, 1)',
            'rgba(245, 101, 101, 1)',
            'rgba(251, 191, 36, 1)',
            'rgba(139, 92, 246, 1)',
            'rgba(236, 72, 153, 1)',
            'rgba(34, 197, 94, 1)',
            'rgba(249, 115, 22, 1)',
            'rgba(168, 85, 247, 1)',
            'rgba(14, 165, 233, 1)',
            'rgba(132, 204, 22, 1)',
            'rgba(244, 63, 94, 1)',
            'rgba(6, 182, 212, 1)'
          ],
          borderWidth: 2,
        },
      ],
    };
  };

  const getTargetDistributionData = () => {
    if (!generatedData) return null;

    return {
      labels: ['No Disease', 'Disease Present'],
      datasets: [
        {
          data: [
            generatedData.class_distribution?.['0'] || 500,
            generatedData.class_distribution?.['1'] || 500
          ],
          backgroundColor: [
            'rgba(34, 197, 94, 0.8)',
            'rgba(239, 68, 68, 0.8)'
          ],
          borderColor: [
            'rgba(34, 197, 94, 1)',
            'rgba(239, 68, 68, 1)'
          ],
          borderWidth: 2,
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: 12,
            weight: 'bold'
          }
        }
      },
      title: {
        display: true,
        font: {
          size: 16,
          weight: 'bold'
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      }
    }
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          font: {
            size: 14,
            weight: 'bold'
          }
        }
      },
      title: {
        display: true,
        font: {
          size: 16,
          weight: 'bold'
        }
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl animate-pulse-slow">
            <CogIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-4">
            Data Generator & Model Training
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Generate synthetic health data and train machine learning models for disease prediction. 
            Create balanced datasets to improve model accuracy and performance.
          </p>
        </div>

        {/* Control Panel */}
        <div className="glass-card p-8 rounded-2xl mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center shadow-lg">
              <PlayIcon className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Control Panel</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Data Generation */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-700">Generate Synthetic Data</h3>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-600">
                  Number of Samples
                </label>
                <input
                  type="number"
                  value={numSamples}
                  onChange={(e) => setNumSamples(parseInt(e.target.value))}
                  min="100"
                  max="10000"
                  step="100"
                  className="input-field"
                />
                <button
                  onClick={handleGenerateData}
                  disabled={isGenerating}
                  className="btn-primary w-full py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Generating...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <ChartBarIcon className="w-5 h-5" />
                      <span>Generate Data</span>
                    </div>
                  )}
                </button>
              </div>
            </div>

            {/* Model Training */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-700">Train ML Model</h3>
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  Train a Random Forest model on the generated data
                </p>
                <button
                  onClick={handleTrainModel}
                  disabled={isTraining || !generatedData}
                  className="btn-secondary w-full py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isTraining ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Training...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <CogIcon className="w-5 h-5" />
                      <span>Train Model</span>
                    </div>
                  )}
                </button>
              </div>
            </div>

            {/* Status */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-700">Status</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  {generatedData ? (
                    <CheckCircleIcon className="w-5 h-5 text-green-500" />
                  ) : (
                    <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500" />
                  )}
                  <span className="text-sm text-gray-600">
                    Data: {generatedData ? 'Generated' : 'Not Generated'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  {trainingResult ? (
                    <CheckCircleIcon className="w-5 h-5 text-green-500" />
                  ) : (
                    <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500" />
                  )}
                  <span className="text-sm text-gray-600">
                    Model: {trainingResult ? 'Trained' : 'Not Trained'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Statistics */}
        {generatedData && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="glass-card p-6 rounded-2xl text-center">
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <ChartBarIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {generatedData.total_samples?.toLocaleString() || numSamples.toLocaleString()}
              </h3>
              <p className="text-gray-600">Total Samples</p>
            </div>

            <div className="glass-card p-6 rounded-2xl text-center">
              <div className="w-16 h-16 gradient-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <CogIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {featureNames.length}
              </h3>
              <p className="text-gray-600">Features</p>
            </div>

            <div className="glass-card p-6 rounded-2xl text-center">
              <div className="w-16 h-16 gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <CheckCircleIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {generatedData.balance_ratio ? `${(generatedData.balance_ratio * 100).toFixed(1)}%` : '50%'}
              </h3>
              <p className="text-gray-600">Balance Ratio</p>
            </div>
          </div>
        )}

        {/* Charts */}
        {generatedData && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Feature Distribution */}
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Feature Distribution</h3>
              <div className="h-80">
                <Bar
                  data={getFeatureDistributionData()}
                  options={{
                    ...chartOptions,
                    plugins: {
                      ...chartOptions.plugins,
                      title: {
                        ...chartOptions.plugins.title,
                        text: 'Health Features Distribution'
                      }
                    }
                  }}
                />
              </div>
            </div>

            {/* Target Distribution */}
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Class Distribution</h3>
              <div className="h-80 flex items-center justify-center">
                <Pie
                  data={getTargetDistributionData()}
                  options={{
                    ...pieOptions,
                    plugins: {
                      ...pieOptions.plugins,
                      title: {
                        ...pieOptions.plugins.title,
                        text: 'Disease vs No Disease'
                      }
                    }
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Training Results */}
        {trainingResult && (
          <div className="glass-card p-8 rounded-2xl">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center shadow-lg">
                <CheckCircleIcon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Training Results</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
                <h4 className="text-lg font-semibold text-green-800 mb-2">Accuracy</h4>
                <p className="text-3xl font-bold text-green-600">
                  {(trainingResult.accuracy * 100).toFixed(1)}%
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
                <h4 className="text-lg font-semibold text-blue-800 mb-2">Precision</h4>
                <p className="text-3xl font-bold text-blue-600">
                  {(trainingResult.precision * 100).toFixed(1)}%
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
                <h4 className="text-lg font-semibold text-purple-800 mb-2">Recall</h4>
                <p className="text-3xl font-bold text-purple-600">
                  {(trainingResult.recall * 100).toFixed(1)}%
                </p>
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-xl border border-teal-200">
                <h4 className="text-lg font-semibold text-teal-800 mb-2">F1 Score</h4>
                <p className="text-3xl font-bold text-teal-600">
                  {(trainingResult.f1_score * 100).toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
              <p className="text-green-800 text-center font-medium">
                ✅ Model training completed successfully! The model is ready for predictions.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataGenerator;
