import React from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon, ChartBarIcon, DocumentTextIcon, CogIcon, SparklesIcon, ShieldCheckIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const Home = () => {
  const features = [
    {
      name: 'Health Input',
      description: 'Enter your comprehensive health information for AI analysis',
      icon: DocumentTextIcon,
      href: '/health-input',
      gradient: 'gradient-primary',
      iconColor: 'text-blue-600'
    },
    {
      name: 'AI Prediction',
      description: 'Get AI-powered disease predictions with confidence scores',
      icon: HeartIcon,
      href: '/prediction',
      gradient: 'gradient-accent',
      iconColor: 'text-pink-600'
    },
    {
      name: 'Model Performance',
      description: 'View detailed analytics and model performance metrics',
      icon: ChartBarIcon,
      href: '/model-performance',
      gradient: 'gradient-secondary',
      iconColor: 'text-green-600'
    },
    {
      name: 'Data Generator',
      description: 'Generate synthetic health data and train AI models',
      icon: CogIcon,
      href: '/data-generator',
      gradient: 'gradient-warm',
      iconColor: 'text-orange-600'
    }
  ];

  const conditions = [
    { name: 'Heart Disease', icon: '❤️', color: 'text-red-500' },
    { name: 'Diabetes', icon: '🩺', color: 'text-blue-500' },
    { name: 'Hypertension', icon: '🫀', color: 'text-purple-500' },
    { name: 'Asthma', icon: '🫁', color: 'text-teal-500' },
    { name: 'Flu', icon: '🤒', color: 'text-yellow-500' }
  ];

  const stats = [
    { label: 'Accuracy Rate', value: '95%', icon: ShieldCheckIcon },
    { label: 'Diseases Detected', value: '5+', icon: HeartIcon },
    { label: 'Users Helped', value: '10K+', icon: UserGroupIcon },
    { label: 'AI Models', value: '1', icon: SparklesIcon }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section with Enhanced Design */}
      <div className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-teal-50"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-500"></div>
        
        <div className="relative text-center py-20 px-4">
          <div className="float-animation">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-teal-600 to-pink-600 bg-clip-text text-transparent">
                Disease Prediction based on Health report analysis
              </span>
              <br />
              <span className="text-4xl md:text-5xl text-gray-700">AI System</span>
            </h1>
          </div>
          
          <p className="mt-8 text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            AI-powered health prediction system with comprehensive disease detection using 
            <span className="font-semibold text-teal-600"> advanced machine learning algorithms</span>
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/health-input" 
              className="btn-primary inline-flex items-center px-8 py-4 text-lg font-semibold rounded-2xl transform hover:scale-105 transition-all duration-300"
            >
              <DocumentTextIcon className="w-6 h-6 mr-2" />
              Start Health Analysis
            </Link>
            <Link 
              to="/model-performance" 
              className="btn-secondary inline-flex items-center px-8 py-4 text-lg font-semibold rounded-2xl transform hover:scale-105 transition-all duration-300"
            >
              <ChartBarIcon className="w-6 h-6 mr-2" />
              View Performance
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="healthcare-card p-6 h-full">
                  <stat.icon className="w-12 h-12 mx-auto mb-4 text-blue-600 medical-icon" />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section with Glass Morphism */}
      <div className="py-20 px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Health 
            <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent"> Analysis</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of healthcare with our AI-powered diagnostic system
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Link key={feature.name} to={feature.href} className="group">
              <div className="healthcare-card p-8 h-full text-center group-hover:scale-105 transition-all duration-300">
                <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl ${feature.gradient} flex items-center justify-center shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.name}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                <div className="mt-6">
                  <span className="inline-flex items-center text-blue-600 font-medium group-hover:text-blue-700">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Conditions Section */}
      <div className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Detectable 
              <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Conditions</span>
            </h2>
            <p className="text-xl text-gray-600">Our AI system can accurately predict these health conditions</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {conditions.map((condition, index) => (
              <div key={condition.name} className="healthcare-card p-6 text-center group hover:scale-105 transition-all duration-300">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {condition.icon}
                </div>
                <h3 className={`font-semibold ${condition.color} text-lg`}>{condition.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-10"></div>
        <div className="relative max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to Analyze Your 
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent"> Health?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Get started with our comprehensive AI health analysis and receive personalized recommendations from qualified doctors.
          </p>
          <Link 
            to="/health-input" 
            className="btn-primary inline-flex items-center px-10 py-5 text-xl font-semibold rounded-2xl transform hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            <SparklesIcon className="w-6 h-6 mr-3" />
            Begin Health Analysis
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
