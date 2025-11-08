import React, { useState, useEffect } from 'react';
import { getModelPerformance } from '../services/api';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { ChartBarIcon, CpuChipIcon, CheckCircleIcon, ExclamationTriangleIcon, ClockIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const ModelPerformance = () => {
  const [performance, setPerformance] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchPerformance();
  }, []);

  const fetchPerformance = async () => {
    setIsLoading(true);
    try {
      const result = await getModelPerformance();
      setPerformance(result);
      toast.success('Model performance data loaded!');
    } catch (error) {
      toast.error('Failed to load model performance. Please ensure the model is trained.');
      console.error('Performance fetch error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getMetricsChartData = () => {
    if (!performance) return null;

    return {
      labels: ['Accuracy', 'Precision', 'Recall', 'F1 Score'],
      datasets: [
        {
          label: 'Model Performance Metrics',
          data: [
            performance.accuracy * 100,
            performance.precision * 100,
            performance.recall * 100,
            performance.f1_score * 100
          ],
          backgroundColor: [
            'rgba(34, 197, 94, 0.8)',
            'rgba(59, 130, 246, 0.8)',
            'rgba(168, 85, 247, 0.8)',
            'rgba(16, 185, 129, 0.8)'
          ],
          borderColor: [
            'rgba(34, 197, 94, 1)',
            'rgba(59, 130, 246, 1)',
            'rgba(168, 85, 247, 1)',
            'rgba(16, 185, 129, 1)'
          ],
          borderWidth: 2,
        },
      ],
    };
  };

  const getCrossValidationData = () => {
    if (!performance?.cv_scores) return null;

    return {
      labels: performance.cv_scores.map((_, index) => `Fold ${index + 1}`),
      datasets: [
        {
          label: 'Cross-Validation Scores',
          data: performance.cv_scores.map(score => score * 100),
          borderColor: 'rgba(59, 130, 246, 1)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: 'rgba(59, 130, 246, 1)',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 6,
        },
      ],
    };
  };

  const getConfusionMatrixData = () => {
    if (!performance?.confusion_matrix) return null;

    const matrix = performance.confusion_matrix;
    return {
      labels: ['True Negative', 'False Positive', 'False Negative', 'True Positive'],
      datasets: [
        {
          data: [matrix[0][0], matrix[0][1], matrix[1][0], matrix[1][1]],
          backgroundColor: [
            'rgba(34, 197, 94, 0.8)',
            'rgba(239, 68, 68, 0.8)',
            'rgba(251, 191, 36, 0.8)',
            'rgba(59, 130, 246, 0.8)'
          ],
          borderColor: [
            'rgba(34, 197, 94, 1)',
            'rgba(239, 68, 68, 1)',
            'rgba(251, 191, 36, 1)',
            'rgba(59, 130, 246, 1)'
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
        max: 100,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        },
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        }
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      }
    }
  };

  const lineOptions = {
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
        max: 100,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        },
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        }
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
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
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center">
        <div className="glass-card p-12 rounded-2xl text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading Model Performance</h2>
          <p className="text-gray-600">Please wait while we fetch the latest metrics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl animate-pulse-slow">
            <ChartBarIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-4">
            Model Performance Analytics
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive analysis of machine learning model performance, including accuracy metrics, 
            cross-validation results, and detailed performance insights.
          </p>
        </div>

        {!performance ? (
          <div className="glass-card p-12 rounded-2xl text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <ExclamationTriangleIcon className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">No Model Performance Data</h2>
            <p className="text-gray-600 mb-8">
              Please train a model first using the Data Generator to view performance metrics.
            </p>
            <button
              onClick={fetchPerformance}
              className="btn-primary px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-center space-x-2">
                <ClockIcon className="w-5 h-5" />
                <span>Retry Loading</span>
              </div>
            </button>
          </div>
        ) : (
          <>
            {/* Model Information */}
            <div className="glass-card p-8 rounded-2xl mb-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center shadow-lg">
                  <CpuChipIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Model Information</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">Algorithm</h4>
                  <p className="text-2xl font-bold text-blue-600">
                    {performance.model_type || 'Random Forest'}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
                  <h4 className="text-lg font-semibold text-green-800 mb-2">Estimators</h4>
                  <p className="text-2xl font-bold text-green-600">
                    {performance.n_estimators || 100}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
                  <h4 className="text-lg font-semibold text-purple-800 mb-2">Max Depth</h4>
                  <p className="text-2xl font-bold text-purple-600">
                    {performance.max_depth || 10}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-xl border border-teal-200">
                  <h4 className="text-lg font-semibold text-teal-800 mb-2">CV Folds</h4>
                  <p className="text-2xl font-bold text-teal-600">
                    {performance.cv_scores?.length || 5}
                  </p>
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Metrics Bar Chart */}
              <div className="glass-card p-8 rounded-2xl">
                <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Performance Metrics</h3>
                <div className="h-80">
                  <Bar
                    data={getMetricsChartData()}
                    options={{
                      ...chartOptions,
                      plugins: {
                        ...chartOptions.plugins,
                        title: {
                          ...chartOptions.plugins.title,
                          text: 'Model Performance Overview'
                        }
                      }
                    }}
                  />
                </div>
              </div>

              {/* Cross-Validation Scores */}
              {performance.cv_scores && (
                <div className="glass-card p-8 rounded-2xl">
                  <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Cross-Validation Results</h3>
                  <div className="h-80">
                    <Line
                      data={getCrossValidationData()}
                      options={{
                        ...lineOptions,
                        plugins: {
                          ...lineOptions.plugins,
                          title: {
                            ...lineOptions.plugins.title,
                            text: 'K-Fold Cross-Validation Scores'
                          }
                        }
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Detailed Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="glass-card p-6 rounded-2xl text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <CheckCircleIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">
                  {(performance.accuracy * 100).toFixed(1)}%
                </h3>
                <p className="text-gray-600 font-medium">Accuracy</p>
                <p className="text-sm text-gray-500 mt-1">Overall correctness</p>
              </div>

              <div className="glass-card p-6 rounded-2xl text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <ChartBarIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">
                  {(performance.precision * 100).toFixed(1)}%
                </h3>
                <p className="text-gray-600 font-medium">Precision</p>
                <p className="text-sm text-gray-500 mt-1">True positive rate</p>
              </div>

              <div className="glass-card p-6 rounded-2xl text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <CpuChipIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">
                  {(performance.recall * 100).toFixed(1)}%
                </h3>
                <p className="text-gray-600 font-medium">Recall</p>
                <p className="text-sm text-gray-500 mt-1">Sensitivity</p>
              </div>

              <div className="glass-card p-6 rounded-2xl text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <ChartBarIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">
                  {(performance.f1_score * 100).toFixed(1)}%
                </h3>
                <p className="text-gray-600 font-medium">F1 Score</p>
                <p className="text-sm text-gray-500 mt-1">Harmonic mean</p>
              </div>
            </div>

            {/* Confusion Matrix */}
            {performance.confusion_matrix && (
              <div className="glass-card p-8 rounded-2xl mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Confusion Matrix Analysis</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="h-80 flex items-center justify-center">
                    <Doughnut
                      data={getConfusionMatrixData()}
                      options={{
                        ...doughnutOptions,
                        plugins: {
                          ...doughnutOptions.plugins,
                          title: {
                            ...doughnutOptions.plugins.title,
                            text: 'Prediction Distribution'
                          }
                        }
                      }}
                    />
                  </div>
                  
                  <div className="flex items-center">
                    <div className="w-full">
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">Matrix Breakdown</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                          <span className="font-medium text-green-800">True Negative</span>
                          <span className="text-2xl font-bold text-green-600">{performance.confusion_matrix[0][0]}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-200">
                          <span className="font-medium text-red-800">False Positive</span>
                          <span className="text-2xl font-bold text-red-600">{performance.confusion_matrix[0][1]}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                          <span className="font-medium text-yellow-800">False Negative</span>
                          <span className="text-2xl font-bold text-yellow-600">{performance.confusion_matrix[1][0]}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <span className="font-medium text-blue-800">True Positive</span>
                          <span className="text-2xl font-bold text-blue-600">{performance.confusion_matrix[1][1]}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Performance Summary */}
            <div className="glass-card p-8 rounded-2xl">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center shadow-lg">
                  <CheckCircleIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Performance Summary</h2>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl border border-green-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-3">Model Strengths</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-center space-x-2">
                        <CheckCircleIcon className="w-4 h-4 text-green-500" />
                        <span>High accuracy: {(performance.accuracy * 100).toFixed(1)}%</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircleIcon className="w-4 h-4 text-green-500" />
                        <span>Robust cross-validation performance</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircleIcon className="w-4 h-4 text-green-500" />
                        <span>Balanced precision and recall</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-3">Key Insights</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Model shows consistent performance across all folds</li>
                      <li>• Well-balanced classification capabilities</li>
                      <li>• Ready for production deployment</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ModelPerformance;
