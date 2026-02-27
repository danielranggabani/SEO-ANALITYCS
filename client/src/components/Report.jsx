import React from 'react';
import { Download, AlertTriangle, ExternalLink } from 'lucide-react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const Report = ({ data, onNewAnalysis }) => {
  const chartData = {
    labels: ['Top 3', 'Top 10', 'Top 30', 'Not Found'],
    datasets: [
      {
        data: [
          data.ai_analysis.status_peringkat.top_3,
          data.ai_analysis.status_peringkat.top_10,
          data.ai_analysis.status_peringkat.top_30,
          data.ai_analysis.status_peringkat.tidak_ditemukan
        ],
        backgroundColor: ['#10B981', '#34D399', '#FBBF24', '#EF4444'],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">SEO Report: {data.domain}</h1>
          <p className="text-gray-500 text-sm">Generated on {new Date(data.analyzed_at).toLocaleDateString()}</p>
        </div>
        <div className="flex gap-3">
          <button onClick={onNewAnalysis} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 bg-white shadow-sm">
            New Analysis
          </button>
          <button className="bg-primary text-white hover:bg-blue-700 transition-colors font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2">
            <Download className="w-4 h-4" /> Download PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 text-center">
          <div className="text-sm text-gray-500 mb-1">SEO Score</div>
          <div className="text-4xl font-bold text-primary">{data.ai_analysis.skor_seo}</div>
          <div className="text-xs text-gray-400 mt-2">out of 100</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 text-center">
          <div className="text-sm text-gray-500 mb-1">Top 3 Rankings</div>
          <div className="text-3xl font-bold text-green-600">{data.ai_analysis.status_peringkat.top_3}</div>
          <div className="text-xs text-gray-400 mt-2">Keywords</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 text-center">
          <div className="text-sm text-gray-500 mb-1">Top 10 Rankings</div>
          <div className="text-3xl font-bold text-green-500">{data.ai_analysis.status_peringkat.top_10}</div>
          <div className="text-xs text-gray-400 mt-2">Keywords</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 text-center">
          <div className="text-sm text-gray-500 mb-1">Not Found</div>
          <div className="text-3xl font-bold text-red-500">{data.ai_analysis.status_peringkat.tidak_ditemukan}</div>
          <div className="text-xs text-gray-400 mt-2">&gt; Top 100</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Keyword Rankings</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-600 uppercase text-xs border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Keyword</th>
                    <th className="px-4 py-3 font-semibold">Pos</th>
                    <th className="px-4 py-3 font-semibold">URL</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {data.keywords_data.map((k, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-900">{k.keyword}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold
                          ${k.position <= 3 ? 'bg-green-100 text-green-800' :
                            k.position <= 10 ? 'bg-green-50 text-green-600' :
                            k.position > 100 ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                          {k.position > 100 ? '>100' : k.position}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 truncate max-w-[200px]">
                        {k.ranking_url ? (
                            <a href={k.ranking_url} target="_blank" rel="noopener noreferrer" className="hover:text-primary flex items-center gap-1 group">
                            <span className="truncate">{new URL(k.ranking_url).pathname}</span>
                            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </a>
                        ) : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
             <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-800">
               <AlertTriangle className="w-5 h-5 text-yellow-500" />
               Priority Improvements
             </h3>
             <div className="space-y-4">
               {data.ai_analysis.prioritas_perbaikan.map((item, i) => (
                 <div key={i} className="border-l-4 border-yellow-400 bg-yellow-50 p-4 rounded-r-lg">
                   <div className="flex justify-between items-start mb-2">
                     <h4 className="font-bold text-gray-800 text-base">{item.judul}</h4>
                     <span className="text-xs bg-white px-2 py-1 rounded border border-yellow-200 font-medium text-yellow-700 shadow-sm">
                       Impact: {item.dampak}
                     </span>
                   </div>
                   <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-1">
                     {item.langkah_aksi.map((action, j) => (
                       <li key={j}>{action}</li>
                     ))}
                   </ul>
                 </div>
               ))}
             </div>
          </div>
        </div>

        <div className="space-y-8">
           <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
             <h3 className="text-lg font-semibold mb-4 text-gray-800">Ranking Distribution</h3>
             <div className="h-64 flex justify-center relative">
               <Doughnut data={chartData} options={{ maintainAspectRatio: false, cutout: '70%' }} />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-800">{data.keywords_data.length}</div>
                    <div className="text-xs text-gray-500 uppercase font-semibold">Keywords</div>
                  </div>
               </div>
             </div>
           </div>

           <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 shadow-sm">
             <h3 className="text-lg font-semibold mb-3 text-blue-900">AI Executive Summary</h3>
             <p className="text-sm text-blue-800 leading-relaxed">
               {data.ai_analysis.ringkasan_eksekutif}
             </p>
           </div>

           <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Top Competitors</h3>
              <ul className="space-y-3">
                {data.keywords_data[0]?.competitors?.map((comp, i) => (
                    <li key={i} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-100">
                        <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                                {i + 1}
                            </span>
                            <span className="text-sm font-medium text-gray-700">{comp.domain}</span>
                        </div>
                        <ExternalLink className="w-3 h-3 text-gray-400" />
                    </li>
                )) || <li className="text-sm text-gray-500 italic">No competitor data available</li>}
              </ul>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
