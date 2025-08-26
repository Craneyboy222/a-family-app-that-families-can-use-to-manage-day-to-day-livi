import nodemailer from 'nodemailer';
import { Logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your_email@example.com',
    pass: 'your_email_password'
  }
});

export class EmailService {
  async sendEmail(to: string, subject: string, text: string) {
    try {
      const info = await transporter.sendMail({
        from: 'noreply@example.com',
        to,
        subject,
        text
      });
      Logger.info('Email sent:', info.response);
    } catch (error) {
      Logger.error('Error sending email:', error);
      throw new Error('Email sending failed');
    }
  }
}
