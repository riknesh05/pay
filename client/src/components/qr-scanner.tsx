import { useState, useEffect } from "react";
import { QrCode, X, Scan } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface QRScannerProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOCK_QR_CODES = [
  { merchant: "Coffee Beans Cafe", amount: 250, id: "merchant_1" },
  { merchant: "Super Market Plaza", amount: 1200, id: "merchant_2" },
  { merchant: "Metro Station", amount: 45, id: "merchant_3" },
  { merchant: "Pizza Corner", amount: 680, id: "merchant_4" },
  { merchant: "Book Store", amount: 320, id: "merchant_5" },
];

export default function QRScanner({ isOpen, onClose }: QRScannerProps) {
  const [, setLocation] = useLocation();
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [scannedData, setScannedData] = useState<typeof MOCK_QR_CODES[0] | null>(null);

  const simulateScan = () => {
    setScanning(true);
    setScanned(false);
    
    // Simulate scanning process
    setTimeout(() => {
      const randomQR = MOCK_QR_CODES[Math.floor(Math.random() * MOCK_QR_CODES.length)];
      setScannedData(randomQR);
      setScanning(false);
      setScanned(true);
    }, 2000);
  };

  const handleProceedToPayment = () => {
    if (scannedData) {
      onClose();
      setLocation(`/payment?recipient=${encodeURIComponent(scannedData.merchant)}&amount=${scannedData.amount}&method=qr`);
    }
  };

  const handleRescan = () => {
    setScanned(false);
    setScannedData(null);
    simulateScan();
  };

  useEffect(() => {
    if (isOpen && !scanning && !scanned) {
      simulateScan();
    }
  }, [isOpen, scanning, scanned]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <QrCode className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-gray-900">Scan QR Code</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="p-2">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6">
          <div className="aspect-square bg-black rounded-lg mb-4 relative overflow-hidden">
            {scanning ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-48 h-48 border-2 border-primary rounded-lg mx-auto mb-4 relative">
                    <div className="absolute inset-0 border-2 border-transparent">
                      <div className="scanning-line"></div>
                    </div>
                    <Scan className="h-12 w-12 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <p className="text-sm">Scanning for QR code...</p>
                </div>
              </div>
            ) : scanned && scannedData ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white p-4">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <QrCode className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{scannedData.merchant}</h3>
                  <p className="text-2xl font-bold text-green-400">₹{scannedData.amount.toLocaleString('en-IN')}</p>
                  <p className="text-sm text-gray-300 mt-2">QR Code detected successfully</p>
                </div>
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <QrCode className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm">Point camera at QR code</p>
                </div>
              </div>
            )}
          </div>

          {scanned && scannedData ? (
            <div className="space-y-3">
              <Button
                onClick={handleProceedToPayment}
                className="w-full bg-primary hover:bg-primary-dark"
              >
                Proceed to Payment
              </Button>
              <Button
                variant="outline"
                onClick={handleRescan}
                className="w-full"
              >
                Scan Again
              </Button>
            </div>
          ) : scanning ? (
            <Button
              variant="outline"
              onClick={() => setScanning(false)}
              className="w-full"
            >
              Cancel Scan
            </Button>
          ) : (
            <Button
              onClick={simulateScan}
              className="w-full bg-primary hover:bg-primary-dark"
            >
              Start Scanning
            </Button>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          .scanning-line {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 2px;
            background: linear-gradient(90deg, transparent, #34D399, transparent);
            animation: scan 2s linear infinite;
          }

          @keyframes scan {
            0% {
              top: 0;
            }
            100% {
              top: calc(100% - 2px);
            }
          }
        `
      }} />
    </div>
  );
}