
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Camera, LineChart, FileText, ChevronRight } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-500 leading-relaxed">{description}</p>
  </div>
);

const LandingPage = () => {
  return (
    <div className="space-y-24 pb-16">
      <section className="text-center max-w-4xl mx-auto pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold text-blue-600 bg-blue-50 rounded-full">
            The Future of Dermatology
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
            Precision AI-Powered <br />
            <span className="text-blue-600">Skin Health Stratification</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed">
            Our multi-modal assessment engine combines lifestyle data, symptom tracking, 
            and vision AI to provide detailed risk analysis and actionable insights.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/assessment/lifestyle"
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center shadow-lg hover:shadow-blue-200"
            >
              Start New Assessment
              <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/history"
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all"
            >
              View History
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FeatureCard 
          icon={Brain}
          title="Lifestyle Analysis"
          description="We analyze sleep, stress, and hydration to see how your daily habits affect your skin."
        />
        <FeatureCard 
          icon={Camera}
          title="Vision Risk Detection"
          description="Upload images for instant analysis of lesions, rashes, or pigmentation issues."
        />
        <FeatureCard 
          icon={LineChart}
          title="Progress Tracking"
          description="Monitor how your risk scores change over time with our longitudinal dashboard."
        />
        <FeatureCard 
          icon={FileText}
          title="Explainable AI"
          description="Transparent breakdowns of why certain risk levels were assigned to your scan."
        />
      </section>

      <section className="bg-slate-900 rounded-[2.5rem] p-12 text-white overflow-hidden relative">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-6">Designed for Everyone</h2>
          <p className="text-slate-400 text-lg mb-8">
            Whether you're managing a chronic condition or just monitoring your skin's health, 
            our system provides the tools you need to stay informed.
          </p>
          <ul className="space-y-4">
            {['Clinical-grade risk metrics', 'Privacy-first local processing', 'Intuitive visual feedback'].map((item, idx) => (
              <li key={idx} className="flex items-center text-slate-200">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center mr-3 text-[10px]">✓</div>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute right-[-10%] bottom-[-10%] w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full"></div>
      </section>
    </div>
  );
};

export default LandingPage;
