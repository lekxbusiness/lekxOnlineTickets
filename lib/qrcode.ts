import QRCode from 'qrcode';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface QRData {
  bookingId: string;
  tripId: string;
  customerName: string;
  seats: number;
  timestamp: number;
}

export async function generateQRCode(data: QRData): Promise<string> {
  // Sign the data with JWT
  const token = jwt.sign(data, JWT_SECRET, { expiresIn: '30d' });
  
  // Generate QR code image
  const qrCodeDataURL = await QRCode.toDataURL(token, {
    width: 300,
    margin: 2,
    color: {
      dark: '#2D2D2D',
      light: '#FFFFFF',
    },
  });

  return qrCodeDataURL;
}

export function verifyQRToken(token: string): QRData | null {
  try {
    return jwt.verify(token, JWT_SECRET) as QRData;
  } catch (error) {
    return null;
  }
}

