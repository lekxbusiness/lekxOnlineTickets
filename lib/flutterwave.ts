import axios from 'axios';

const FLUTTERWAVE_PUBLIC_KEY = process.env.FLUTTERWAVE_PUBLIC_KEY;
const FLUTTERWAVE_SECRET_KEY = process.env.FLUTTERWAVE_SECRET_KEY;

export interface FlutterwavePaymentData {
  amount: number;
  currency: string;
  email: string;
  phone: string;
  name: string;
  tx_ref: string;
  redirect_url: string;
}

export async function initiateFlutterwavePayment(data: FlutterwavePaymentData) {
  try {
    const response = await axios.post(
      'https://api.flutterwave.com/v3/payments',
      {
        tx_ref: data.tx_ref,
        amount: data.amount,
        currency: data.currency,
        redirect_url: data.redirect_url,
        payment_options: 'card,ussd,mobilemoney',
        customer: {
          email: data.email,
          phonenumber: data.phone,
          name: data.name,
        },
        customizations: {
          title: 'LEKX Boat Ticket',
          description: 'Payment for boat ticket',
          logo: 'https://lekx.com/logo.png',
        },
      },
      {
        headers: {
          Authorization: `Bearer ${FLUTTERWAVE_SECRET_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Flutterwave payment error:', error.response?.data || error.message);
    throw new Error('Failed to initiate payment');
  }
}

export function verifyFlutterwaveSignature(payload: any, signature: string): boolean {
  const crypto = require('crypto');
  const hash = crypto
    .createHmac('sha256', FLUTTERWAVE_SECRET_KEY)
    .update(JSON.stringify(payload))
    .digest('hex');

  return hash === signature;
}

