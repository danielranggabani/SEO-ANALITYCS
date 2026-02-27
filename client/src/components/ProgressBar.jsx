import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Loader2 } from 'lucide-react';

const ProgressBar = ({ jobId, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('processing');
  const [message, setMessage] = useState('Initializing analysis...');

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/status/${jobId}`);
        const job = response.data;

        setProgress(job.progress);
        setStatus(job.status);

        if (job.progress < 30) setMessage('Connecting to search engines...');
        else if (job.progress < 70) setMessage('Analyzing ranking data...');
        else if (job.progress < 90) setMessage('Generating AI insights...');
        else setMessage('Finalizing report...');

        if (job.status === 'completed') {
          clearInterval(interval);
          onComplete(job.result);
        } else if (job.status === 'failed') {
          clearInterval(interval);
          setMessage(`Error: ${job.error}`);
        }
      } catch (err) {
        console.error('Status check failed', err);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [jobId, onComplete]);

  return (
    <div className="max-w-xl mx-auto mt-12 text-center">
      <div className="mb-4 flex justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">Analyzing SEO Performance</h3>
      <p className="text-gray-500 mb-6">{message}</p>

      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div
          className="bg-primary h-2.5 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="mt-2 text-right text-sm text-gray-500">{progress}%</div>
    </div>
  );
};

export default ProgressBar;
