import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import HealthInput from './pages/HealthInput';
import Prediction from './pages/Prediction';
import ModelPerformance from './pages/ModelPerformance';
import DataGenerator from './pages/DataGenerator';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/health-input" element={<HealthInput />} />
            <Route path="/prediction" element={<Prediction />} />
            <Route path="/model-performance" element={<ModelPerformance />} />
            <Route path="/data-generator" element={<DataGenerator />} />
          </Routes>
        </main>
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;
