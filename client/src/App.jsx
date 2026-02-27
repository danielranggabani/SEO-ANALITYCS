import React, { useState } from 'react';
import InputForm from './components/InputForm';
import ProgressBar from './components/ProgressBar';
import Report from './components/Report';
import { BarChart3 } from 'lucide-react';

function App() {
  const [view, setView] = useState('input'); // input, loading, report
  const [jobId, setJobId] = useState(null);
  const [reportData, setReportData] = useState(null);

  const handleAnalysisStart = (id) => {
    setJobId(id);
    setView('loading');
  };

  const handleAnalysisComplete = (data) => {
    setReportData(data);
    setView('report');
  };

  const handleNewAnalysis = () => {
    setJobId(null);
    setReportData(null);
    setView('input');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-white p-1.5 rounded-lg">
                <BarChart3 className="w-6 h-6" />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">SEO RankRadar</span>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-gray-500 hover:text-gray-900 font-medium text-sm transition-colors">How it works</a>
              <a href="#" className="text-gray-500 hover:text-gray-900 font-medium text-sm transition-colors">Pricing</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="py-10 px-4 sm:px-6 lg:px-8">
        {view === 'input' && (
          <div className="animate-fade-in-up">
            <div className="text-center mb-10 max-w-2xl mx-auto">
              <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
                See Your Rankings.<br/>Beat Your Competitors. <span className="text-primary">Now.</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Free AI-powered SEO analysis. No signup required. Get actionable insights in seconds.
              </p>
            </div>
            <InputForm onAnalysisStart={handleAnalysisStart} />

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto text-center">
               <div className="p-6">
                 <div className="w-12 h-12 bg-blue-100 text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                   1
                 </div>
                 <h3 className="font-semibold text-lg mb-2">Enter Domain</h3>
                 <p className="text-gray-500 text-sm">Input your website URL and target keywords you want to track.</p>
               </div>
               <div className="p-6">
                 <div className="w-12 h-12 bg-blue-100 text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                   2
                 </div>
                 <h3 className="font-semibold text-lg mb-2">AI Analysis</h3>
                 <p className="text-gray-500 text-sm">Our AI scans search results and identifies opportunities & issues.</p>
               </div>
               <div className="p-6">
                 <div className="w-12 h-12 bg-blue-100 text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                   3
                 </div>
                 <h3 className="font-semibold text-lg mb-2">Get Report</h3>
                 <p className="text-gray-500 text-sm">View detailed rankings and download a professional PDF report.</p>
               </div>
            </div>
          </div>
        )}

        {view === 'loading' && (
          <ProgressBar jobId={jobId} onComplete={handleAnalysisComplete} />
        )}

        {view === 'report' && reportData && (
          <Report data={reportData} onNewAnalysis={handleNewAnalysis} />
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          &copy; 2025 SEO RankRadar. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
