const crypto = require('crypto');

class QueueService {
  constructor() {
    this.jobs = new Map();
    this.queue = [];
    this.processing = false;
    this.concurrency = 2;
    this.activeWorkers = 0;
    this.workerHandler = null;
  }

  async addJob(jobData) {
    const jobId = crypto.randomUUID();
    const job = {
      id: jobId,
      data: jobData,
      status: 'queued',
      progress: 0,
      result: null,
      error: null,
      createdAt: new Date(),
    };

    this.jobs.set(jobId, job);
    this.queue.push(jobId);
    this.processQueue();

    return jobId;
  }

  getJob(jobId) {
    return this.jobs.get(jobId);
  }

  async processQueue() {
    if (this.activeWorkers >= this.concurrency || this.queue.length === 0) {
      return;
    }

    if (!this.workerHandler) {
      console.warn('Worker handler not registered yet, skipping processing');
      return;
    }

    this.activeWorkers++;
    const jobId = this.queue.shift();
    const job = this.jobs.get(jobId);

    if (job) {
      job.status = 'processing';
      try {
          await this.workerHandler(job);
          // Worker is responsible for setting status to completed and result
      } catch (error) {
        console.error('Job processing error:', error);
        job.status = 'failed';
        job.error = error.message;
      }
    }

    this.activeWorkers--;
    // Continue processing
    if (this.queue.length > 0) {
        this.processQueue();
    }
  }

  registerWorker(handler) {
    this.workerHandler = handler;
    // Attempt to process any pending jobs
    this.processQueue();
  }
}

module.exports = new QueueService();
