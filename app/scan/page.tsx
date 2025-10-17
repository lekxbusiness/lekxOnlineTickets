'use client';

import { useEffect, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { toast } from 'react-toastify';

export default function ScanPage() {
  const [scanning, setScanning] = useState(false);
  const [qrCode, setQrCode] = useState<Html5Qrcode | null>(null);
  const [lastResult, setLastResult] = useState<any>(null);

  useEffect(() => {
    return () => {
      if (qrCode) {
        qrCode.stop().catch(console.error);
      }
    };
  }, [qrCode]);

  const startScanning = async () => {
    try {
      const html5QrCode = new Html5Qrcode('reader');
      setQrCode(html5QrCode);

      await html5QrCode.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        onScanSuccess,
        onScanError
      );

      setScanning(true);
    } catch (error) {
      console.error('Error starting scanner:', error);
      toast.error('Failed to start camera');
    }
  };

  const stopScanning = async () => {
    try {
      if (qrCode) {
        await qrCode.stop();
        setQrCode(null);
        setScanning(false);
      }
    } catch (error) {
      console.error('Error stopping scanner:', error);
    }
  };

  const onScanSuccess = async (decodedText: string) => {
    try {
      // Stop scanning temporarily
      if (qrCode) {
        await qrCode.pause();
      }

      // Verify ticket
      const response = await fetch('/api/ticket/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ qrToken: decodedText }),
      });

      const data = await response.json();

      if (response.ok) {
        setLastResult(data);
        toast.success('Ticket verified successfully!');
        
        // Resume scanning after 2 seconds
        setTimeout(async () => {
          if (qrCode) {
            await qrCode.resume();
          }
          setLastResult(null);
        }, 2000);
      } else {
        toast.error(data.error || 'Invalid ticket');
        
        // Resume scanning after 1 second
        setTimeout(async () => {
          if (qrCode) {
            await qrCode.resume();
          }
        }, 1000);
      }
    } catch (error) {
      console.error('Error verifying ticket:', error);
      toast.error('Failed to verify ticket');
      
      // Resume scanning
      setTimeout(async () => {
        if (qrCode) {
          await qrCode.resume();
        }
      }, 1000);
    }
  };

  const onScanError = (errorMessage: string) => {
    // Ignore scanning errors (they happen frequently)
  };

  return (
    <div className="min-h-screen bg-lekx-dark">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">LEKX Ticket Scanner</h1>
          <p className="text-white/70">Scan QR codes to verify tickets</p>
        </div>

        {/* Scanner Controls */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-center gap-4">
            {!scanning ? (
              <button
                onClick={startScanning}
                className="bg-lekx-gold text-white px-8 py-4 rounded-lg font-semibold hover:bg-lekx-orange transition-colors text-lg"
              >
                Start Scanner
              </button>
            ) : (
              <button
                onClick={stopScanning}
                className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transition-colors text-lg"
              >
                Stop Scanner
              </button>
            )}
          </div>
        </div>

        {/* Scanner View */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div id="reader" className="w-full"></div>
          {!scanning && (
            <div className="text-center py-12 text-lekx-dark/50">
              Click "Start Scanner" to begin scanning tickets
            </div>
          )}
        </div>

        {/* Last Result */}
        {lastResult && lastResult.success && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="text-center mb-4">
              <div className="text-5xl mb-2">✅</div>
              <h2 className="text-2xl font-bold text-green-800 mb-2">
                Ticket Verified
              </h2>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between py-2 border-b border-green-200">
                <span className="font-semibold text-green-800">Passenger:</span>
                <span className="text-green-700">{lastResult.ticket.customerName}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-green-200">
                <span className="font-semibold text-green-800">Travel Class:</span>
                <span className="text-green-700 capitalize">
                  {lastResult.ticket.travelClass?.toLowerCase() || 'Third'} Class
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-green-200">
                <span className="font-semibold text-green-800">Seats:</span>
                <span className="text-green-700">{lastResult.ticket.seats}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-green-200">
                <span className="font-semibold text-green-800">Route:</span>
                <span className="text-green-700">{lastResult.ticket.trip.route}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-green-200">
                <span className="font-semibold text-green-800">Departure:</span>
                <span className="text-green-700">{lastResult.ticket.trip.departure}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-green-200">
                <span className="font-semibold text-green-800">Destination:</span>
                <span className="text-green-700">{lastResult.ticket.trip.destination}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-semibold text-green-800">Date:</span>
                <span className="text-green-700">
                  {new Date(lastResult.ticket.trip.date).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-lekx-dark mb-4">
            Instructions
          </h3>
          <ul className="space-y-2 text-lekx-dark/70">
            <li className="flex items-start">
              <span className="mr-2">1.</span>
              <span>Click "Start Scanner" to activate your device camera</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">2.</span>
              <span>Point the camera at the QR code on the customer's ticket</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">3.</span>
              <span>Wait for the verification result</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">4.</span>
              <span>Allow the customer to board if the ticket is valid</span>
            </li>
          </ul>
        </div>

        {/* Back Button */}
        <div className="mt-6 text-center">
          <a
            href="/"
            className="inline-block bg-lekx-gold text-white px-6 py-3 rounded-lg font-semibold hover:bg-lekx-orange transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}

