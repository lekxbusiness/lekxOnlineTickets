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
        qrCode.stop().then(() => {
          // Clear the DOM element to prevent removeChild errors
          const element = document.getElementById('reader');
          if (element) {
            element.innerHTML = '';
          }
        }).catch(() => {
          // Force cleanup even if stop fails
          const element = document.getElementById('reader');
          if (element) {
            element.innerHTML = '';
          }
        });
      }
    };
  }, [qrCode]);

  const startScanning = async () => {
    try {
      // Clean up any existing scanner first
      if (qrCode) {
        try {
          await qrCode.stop();
        } catch (e) {
          // Ignore cleanup errors
        }
      }

      // Clear the DOM element before starting new scanner
      const element = document.getElementById('reader');
      if (element) {
        element.innerHTML = '';
      }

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
      }
    } catch (error) {
      console.error('Error stopping scanner:', error);
    } finally {
      // Always cleanup DOM and state
      const element = document.getElementById('reader');
      if (element) {
        element.innerHTML = '';
      }
      setQrCode(null);
      setScanning(false);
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
    <div className="min-h-screen bg-gradient-to-br from-lekx-dark via-gray-800 to-lekx-dark">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">📱</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">LEKX Ticket Scanner</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Scan passenger tickets quickly and easily to verify their travel
          </p>
        </div>

        {/* Scanner Controls */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <div className="text-center">
            {!scanning ? (
              <div>
                <div className="text-6xl mb-4">📷</div>
                <h2 className="text-2xl font-bold text-lekx-dark mb-4">Ready to Scan Tickets</h2>
                <p className="text-lekx-dark/70 mb-6 max-w-md mx-auto">
                  Click the button below to start your camera and begin scanning tickets
                </p>
                <button
                  onClick={startScanning}
                  className="bg-lekx-gold text-white px-10 py-4 rounded-xl font-bold hover:bg-lekx-orange transition-all duration-200 shadow-lg hover:shadow-xl text-xl min-h-[64px] flex items-center justify-center mx-auto"
                  aria-label="Start QR code scanner"
                >
                  🎬 Start Scanner
                </button>
              </div>
            ) : (
              <div>
                <div className="text-6xl mb-4 text-green-600">🔴</div>
                <h2 className="text-2xl font-bold text-lekx-dark mb-4">Scanner is Active</h2>
                <p className="text-lekx-dark/70 mb-6 max-w-md mx-auto">
                  Point your camera at the QR code on the ticket to verify it
                </p>
                <button
                  onClick={stopScanning}
                  className="bg-red-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-red-700 transition-all duration-200 shadow-lg hover:shadow-xl text-xl min-h-[64px] flex items-center justify-center mx-auto"
                  aria-label="Stop QR code scanner"
                >
                  ⏹️ Stop Scanner
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Scanner View */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <div className="text-center mb-4">
            <h3 className="text-xl font-bold text-lekx-dark">Camera View</h3>
          </div>
          <div 
            id="reader" 
            className="w-full min-h-[400px] rounded-xl overflow-hidden border-2 border-gray-200"
            role="img"
            aria-label="QR code scanner camera view"
          ></div>
          {!scanning && (
            <div className="text-center py-12 text-lekx-dark/50 bg-gray-50 rounded-xl mt-4">
              <div className="text-4xl mb-4">📷</div>
              <p className="text-lg">Camera will appear here when you start scanning</p>
            </div>
          )}
        </div>

        {/* Last Result */}
        {lastResult && lastResult.success && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8 mb-8 shadow-xl">
            <div className="text-center mb-6">
              <div className="text-8xl mb-4">✅</div>
              <h2 className="text-3xl font-bold text-green-800 mb-2">
                Ticket Verified Successfully!
              </h2>
              <p className="text-green-700 text-lg">This passenger can board the boat</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-green-200">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-green-200">
                    <span className="font-bold text-green-800">👤 Passenger:</span>
                    <span className="text-green-700 font-semibold">{lastResult.ticket.customerName}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-green-200">
                    <span className="font-bold text-green-800">🪑 Class:</span>
                    <span className="text-green-700 font-semibold capitalize">
                      {lastResult.ticket.travelClass?.toLowerCase() || 'Third'} Class
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-green-200">
                    <span className="font-bold text-green-800">🪑 Seats:</span>
                    <span className="text-green-700 font-semibold">{lastResult.ticket.seats}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="font-bold text-green-800">📍 Route:</span>
                    <span className="text-green-700 font-semibold">{lastResult.ticket.trip.route}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-green-200">
                    <span className="font-bold text-green-800">🚢 From:</span>
                    <span className="text-green-700 font-semibold">{lastResult.ticket.trip.departure}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-green-200">
                    <span className="font-bold text-green-800">🎯 To:</span>
                    <span className="text-green-700 font-semibold">{lastResult.ticket.trip.destination}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="font-bold text-green-800">📅 Date:</span>
                    <span className="text-green-700 font-semibold">
                      {new Date(lastResult.ticket.trip.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
          <h3 className="text-2xl font-bold text-lekx-dark mb-6 flex items-center">
            <span className="mr-3">📋</span>
            How to Use the Scanner
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="bg-lekx-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-lekx-dark mb-1">Start the Scanner</h4>
                  <p className="text-lekx-dark/70 text-sm">Click "Start Scanner" to turn on your device camera</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="bg-lekx-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-lekx-dark mb-1">Point at QR Code</h4>
                  <p className="text-lekx-dark/70 text-sm">Hold your camera steady and point it at the QR code on the ticket</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="bg-lekx-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
                <div>
                  <h4 className="font-bold text-lekx-dark mb-1">Check Results</h4>
                  <p className="text-lekx-dark/70 text-sm">Wait for the green checkmark and ticket details to appear</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="bg-lekx-gold text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">4</div>
                <div>
                  <h4 className="font-bold text-lekx-dark mb-1">Allow Boarding</h4>
                  <p className="text-lekx-dark/70 text-sm">If the ticket is valid, let the passenger board the boat</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <a
            href="/"
            className="inline-flex items-center bg-lekx-gold text-white px-8 py-4 rounded-xl font-bold hover:bg-lekx-orange transition-all duration-200 shadow-lg hover:shadow-xl text-lg min-h-[56px]"
          >
            🏠 Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}

