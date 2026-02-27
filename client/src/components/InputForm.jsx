import React, { useState } from 'react';
import { ArrowRight, Search, Globe, Key } from 'lucide-react';
import axios from 'axios';

const InputForm = ({ onAnalysisStart }) => {
  const [domain, setDomain] = useState('');
  const [keywords, setKeywords] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const keywordList = keywords.split('\n').map(k => k.trim()).filter(k => k.length > 0);

    if (keywordList.length === 0) {
      setError('Please enter at least one keyword.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('http://localhost:3000/api/analyze', {
        domain,
        keywords: keywordList
      });
      onAnalysisStart(response.data.jobId);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to start analysis');
    } finally {
      setLoading(false);
    }
  };

  const handleExample = () => {
    setDomain('example.com');
    setKeywords('seo tool\nrank tracker\nkeyword research\nbacklink checker\ncompetitor analysis');
  };

  return (
    <div className="max-w-2xl mx-auto card mt-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Globe className="inline w-4 h-4 mr-2" />
            Domain Website
          </label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g., example.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Key className="inline w-4 h-4 mr-2" />
            Target Keywords (One per line)
          </label>
          <textarea
            className="input-field h-32"
            placeholder="Enter keywords..."
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
          />
          <div className="text-right text-xs text-gray-500 mt-1">
            {keywords.split('\n').filter(k => k.trim()).length} / 15 keywords
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="flex gap-4">
          <button
            type="button"
            onClick={handleExample}
            className="flex-1 py-3 px-4 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Try Example
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-1 btn-primary"
          >
            {loading ? 'Analyzing...' : (
              <>
                Analyze Now <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
