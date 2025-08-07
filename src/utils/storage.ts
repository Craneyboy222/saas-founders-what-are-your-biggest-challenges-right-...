import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export function uploadFile(bucketName: string, key: string, body: Buffer | string): Promise<AWS.S3.ManagedUpload.SendData> {
  const params = {
    Bucket: bucketName,
    Key: key,
    Body: body
  };

  return s3.upload(params).promise().catch(error => {
    console.error('Error uploading file:', error);
    throw new Error('Storage error');
  });
}

export function getFile(bucketName: string, key: string): Promise<AWS.S3.GetObjectOutput> {
  const params = {
    Bucket: bucketName,
    Key: key
  };

  return s3.getObject(params).promise().catch(error => {
    console.error('Error getting file:', error);
    throw new Error('Storage error');
  });
}