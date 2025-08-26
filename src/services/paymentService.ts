import Stripe from 'stripe';
import { logger } from '../utils/logger';

const stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });

export class PaymentService {
  async createPaymentIntent(amount: number, currency: string) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency
      });
      return paymentIntent;
    } catch (error) {
      logger.error('Error creating payment intent', error);
      throw error;
    }
  }

  async handleWebhook(req: Request, res: Response) {
    try {
      const event = stripe.webhooks.constructEvent(
        req.body,
        req.headers['stripe-signature'],
        'your-webhook-secret'
      );
      // Handle the event
      res.json({ received: true });
    } catch (error) {
      logger.error('Error handling webhook', error);
      res.status(400).send(`Webhook Error: ${error.message}`);
    }
  }
}