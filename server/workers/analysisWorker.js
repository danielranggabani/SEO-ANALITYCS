const QueueService = require('../services/queueService');
const serpService = require('../services/serpService');
const geminiService = require('../services/geminiService');

module.exports = function register() {
  QueueService.registerWorker(async (job) => {
    try {
      const { domain, keywords } = job.data;

      console.log(`Starting job ${job.id} for domain ${domain}`);

      // 1. Fetch Rankings (Mock Logic)
      job.progress = 10;
      const rankings = await serpService.fetchRankings(domain, keywords);
      job.progress = 50;

      // 2. Analyze with Gemini (Mock Logic)
      const aiAnalysis = await geminiService.analyzeSEO(rankings, domain);
      job.progress = 90;

      job.result = { domain, analyzed_at: new Date(), keywords_data: rankings, ai_analysis: aiAnalysis };
      job.progress = 100;
      job.status = 'completed';
      console.log(`Job ${job.id} completed`);

    } catch (error) {
      console.error('Job Processing Failed:', error);
      job.status = 'failed';
      job.error = error.message;
    }
  });
};
