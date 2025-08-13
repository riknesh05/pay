import { useState, useEffect } from 'react';

interface NetworkState {
  isOnline: boolean;
  isPoorNetwork: boolean;
  connectionType: string;
  shouldShowAlert: boolean;
}

export function useNetwork() {
  const [networkState, setNetworkState] = useState<NetworkState>({
    isOnline: navigator.onLine,
    isPoorNetwork: false,
    connectionType: 'unknown',
    shouldShowAlert: false,
  });

  useEffect(() => {
    const updateNetworkState = () => {
      const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
      
      let isPoorNetwork = false;
      let connectionType = 'unknown';
      
      if (connection) {
        connectionType = connection.effectiveType || 'unknown';
        // Consider 2G and slow-2g as poor network
        isPoorNetwork = ['slow-2g', '2g'].includes(connection.effectiveType);
      }
      
      // Simulate poor network based on location if no connection API
      if (!connection) {
        // Simulate poor network 20% of the time for demo purposes
        isPoorNetwork = Math.random() < 0.2;
      }

      setNetworkState({
        isOnline: navigator.onLine,
        isPoorNetwork,
        connectionType,
        shouldShowAlert: isPoorNetwork && navigator.onLine,
      });
    };

    const handleOnline = () => updateNetworkState();
    const handleOffline = () => updateNetworkState();
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check connection on mount
    updateNetworkState();

    // Periodic check for connection quality
    const interval = setInterval(updateNetworkState, 30000); // Check every 30 seconds

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(interval);
    };
  }, []);

  return networkState;
}