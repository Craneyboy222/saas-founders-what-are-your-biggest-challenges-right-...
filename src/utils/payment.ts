import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2022-11-15'
});

export const createCustomer = async (email: string) => {
  try {
    return await stripe.customers.create({ email });
  } catch (error) {
    console.error('Error creating customer:', error);
    throw new Error('Customer could not be created');
  }
};

export const createPaymentIntent = async (amount: number, currency: string = 'usd') => {
  try {
    return await stripe.paymentIntents.create({
      amount,
      currency,
      payment_method_types: ['card']
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    throw new Error('Payment intent could not be created');
  }
};