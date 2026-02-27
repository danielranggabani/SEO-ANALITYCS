const QueueService = require('../services/queueService');
const serpService = require('../services/serpService');
const geminiService = require('../services/geminiService');

// Use QueueService instance correctly
const queue = require('../services/queueService');

exports.analyze = async (req, res) => {
  const { domain, keywords } = req.body;
  if (!domain || !keywords || !Array.isArray(keywords)) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const jobId = await queue.addJob({ domain, keywords });
  res.status(202).json({ jobId, message: 'Analysis queued' });
};

exports.getStatus = async (req, res) => {
  const { jobId } = req.params;
  const job = queue.getJob(jobId);

  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  if (job.status === 'completed') {
    return res.status(200).json(job);
  } else if (job.status === 'failed') {
    return res.status(500).json(job);
  } else {
    return res.status(200).json(job);
  }
};
