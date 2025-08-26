import { Queue, Worker, QueueScheduler, QueueEvents } from 'bullmq';
import { RedisOptions } from 'ioredis';

const redisOptions: RedisOptions = {
  host: 'localhost',
  port: 6379,
};

const queue = new Queue('task-queue', { connection: redisOptions });
new QueueScheduler('task-queue', { connection: redisOptions });

export function addTaskToQueue(taskName: string, data: any) {
  return queue.add(taskName, data, { attempts: 3 });
}

export function setupWorker(taskName: string, processor: (job) => Promise<any>) {
  const worker = new Worker('task-queue', async (job) => {
    if (job.name === taskName) {
      return processor(job);
    }
  }, { connection: redisOptions });

  const queueEvents = new QueueEvents('task-queue', { connection: redisOptions });

  queueEvents.on('completed', ({ jobId }) => {
    console.log(`Job ${jobId} has completed`);
  });

  queueEvents.on('failed', ({ jobId, failedReason }) => {
    console.log(`Job ${jobId} has failed with reason ${failedReason}`);
  });

  return worker;
}