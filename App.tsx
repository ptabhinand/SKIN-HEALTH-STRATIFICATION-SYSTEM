
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AssessmentProvider } from './context/AssessmentContext';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import LifestyleForm from './pages/LifestyleForm';
import SymptomsPage from './pages/SymptomsPage';
import AnalysisPage from './pages/AnalysisPage';
import ResultsPage from './pages/ResultsPage';
import TrackingPage from './pages/TrackingPage';
import ExplainablePage from './pages/ExplainablePage';

const App: React.FC = () => {
  return (
    <AssessmentProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/assessment/lifestyle" element={<LifestyleForm />} />
            <Route path="/assessment/symptoms" element={<SymptomsPage />} />
            <Route path="/assessment/analysis" element={<AnalysisPage />} />
            <Route path="/assessment/results" element={<ResultsPage />} />
            <Route path="/history" element={<TrackingPage />} />
            <Route path="/explain" element={<ExplainablePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </AssessmentProvider>
  );
};

export default App;
