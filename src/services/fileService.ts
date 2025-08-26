import AWS from 'aws-sdk';
import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

const s3 = new AWS.S3();

export class FileService {
  async uploadFile(req: Request, res: Response, next: NextFunction) {
    try {
      const file = req.file;
      const uploadParams = {
        Bucket: 'your-s3-bucket-name',
        Key: file.originalname,
        Body: file.buffer
      };

      const data = await s3.upload(uploadParams).promise();
      res.status(200).json({ url: data.Location });
    } catch (error) {
      logger.error('Error uploading file', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async deleteFile(key: string) {
    try {
      const deleteParams = {
        Bucket: 'your-s3-bucket-name',
        Key: key
      };

      await s3.deleteObject(deleteParams).promise();
      logger.info('File deleted successfully');
    } catch (error) {
      logger.error('Error deleting file', error);
      throw error;
    }
  }
}