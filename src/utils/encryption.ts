import crypto from 'crypto';

export const encrypt = (text: string, secret: string): string => {
  const cipher = crypto.createCipher('aes-256-ctr', secret);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
};

export const decrypt = (hash: string, secret: string): string => {
  const decipher = crypto.createDecipher('aes-256-ctr', secret);
  let decrypted = decipher.update(hash, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
};