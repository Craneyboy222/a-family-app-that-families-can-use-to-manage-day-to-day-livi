import AWS from 'aws-sdk';

AWS.config.update({ region: 'us-east-1' });

const s3 = new AWS.S3();

export function uploadFileToS3(bucketName: string, key: string, body: Buffer | Uint8Array | Blob | string) {
  const params = {
    Bucket: bucketName,
    Key: key,
    Body: body,
  };
  return s3.upload(params).promise();
}

export function getFileFromS3(bucketName: string, key: string) {
  const params = {
    Bucket: bucketName,
    Key: key,
  };
  return s3.getObject(params).promise();
}

export function deleteFileFromS3(bucketName: string, key: string) {
  const params = {
    Bucket: bucketName,
    Key: key,
  };
  return s3.deleteObject(params).promise();
}