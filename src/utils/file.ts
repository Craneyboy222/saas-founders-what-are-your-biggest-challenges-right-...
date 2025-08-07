import aws from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';

const s3 = new aws.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

export const uploadFile = async (file: Buffer, bucket: string, contentType: string) => {
  const params = {
    Bucket: bucket,
    Key: uuidv4(),
    Body: file,
    ContentType: contentType,
    ACL: 'public-read'
  };

  try {
    const data = await s3.upload(params).promise();
    return data.Location;
  } catch (error) {
    console.error('Error uploading file:', error);
    throw new Error('File could not be uploaded');
  }
};

export const deleteFile = async (bucket: string, key: string) => {
  const params = {
    Bucket: bucket,
    Key: key
  };

  try {
    await s3.deleteObject(params).promise();
  } catch (error) {
    console.error('Error deleting file:', error);
    throw new Error('File could not be deleted');
  }
};