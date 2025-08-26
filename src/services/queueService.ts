import Queue from 'bull';
import { logger } from '../utils/logger';

const jobQueue = new Queue('jobQueue');

jobQueue.process(async (job, done) => {
  try {
    // Process job
    done();
  } catch (error) {
    logger.error('Error processing job', error);
    done(new Error('Job processing failed'));
  }
});

export class QueueService {
  async addJob(data: any) {
    try {
      await jobQueue.add(data);
    } catch (error) {
      logger.error('Error adding job to queue', error);
    }
  }
}