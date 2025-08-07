import AWS from 'aws-sdk';
import { logger } from '../utils/logger';

const s3 = new AWS.S3();

class FileService {
  async uploadFile(bucketName: string, key: string, fileContent: Buffer) {
    try {
      const params = {
        Bucket: bucketName,
        Key: key,
        Body: fileContent,
      };
      const data = await s3.upload(params).promise();
      return data.Location;
    } catch (error) {
      logger.error('Error uploading file:', error);
      throw error;
    }
  }

  // Additional file operations can be added here
}

export default new FileService();