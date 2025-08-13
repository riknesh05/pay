import { useState, useEffect } from 'react';

export interface BankStatus {
  id: string;
  name: string;
  status: 'up' | 'down' | 'maintenance';
  lastChecked: Date;
  responseTime?: number;
}

const MOCK_BANKS: Omit<BankStatus, 'lastChecked'>[] = [
  { id: 'sbi', name: 'State Bank of India', status: 'up', responseTime: 120 },
  { id: 'hdfc', name: 'HDFC Bank', status: 'up', responseTime: 95 },
  { id: 'icici', name: 'ICICI Bank', status: 'maintenance' },
  { id: 'axis', name: 'Axis Bank', status: 'up', responseTime: 150 },
  { id: 'kotak', name: 'Kotak Mahindra', status: 'down' },
  { id: 'pnb', name: 'Punjab National Bank', status: 'up', responseTime: 180 },
];

export function useBankStatus() {
  const [bankStatuses, setBankStatuses] = useState<BankStatus[]>([]);
  const [loading, setLoading] = useState(true);

  const checkBankStatus = async () => {
    setLoading(true);
    
    // Simulate API calls to check bank status
    const statusPromises = MOCK_BANKS.map(async (bank) => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));
      
      // Simulate random status changes (10% chance)
      let status = bank.status;
      if (Math.random() < 0.1) {
        const statuses: BankStatus['status'][] = ['up', 'down', 'maintenance'];
        status = statuses[Math.floor(Math.random() * statuses.length)];
      }

      const responseTime = status === 'up' ? Math.floor(Math.random() * 200 + 50) : undefined;

      return {
        ...bank,
        status,
        responseTime,
        lastChecked: new Date(),
      } as BankStatus;
    });

    try {
      const results = await Promise.all(statusPromises);
      setBankStatuses(results);
    } catch (error) {
      console.error('Failed to check bank status:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkBankStatus();
    
    // Check bank status every 2 minutes
    const interval = setInterval(checkBankStatus, 120000);
    
    return () => clearInterval(interval);
  }, []);

  return {
    bankStatuses,
    loading,
    refresh: checkBankStatus,
  };
}