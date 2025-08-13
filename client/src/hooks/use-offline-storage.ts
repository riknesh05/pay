import { useState, useEffect } from 'react';
import { InsertTransaction } from '@shared/schema';

interface OfflineTransaction extends InsertTransaction {
  tempId: string;
  timestamp: number;
}

export function useOfflineStorage() {
  const [offlineTransactions, setOfflineTransactions] = useState<OfflineTransaction[]>([]);

  useEffect(() => {
    // Load offline transactions from localStorage
    const stored = localStorage.getItem('paytrack_offline_transactions');
    if (stored) {
      try {
        setOfflineTransactions(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to load offline transactions:', error);
      }
    }
  }, []);

  const addOfflineTransaction = (transaction: InsertTransaction) => {
    const offlineTransaction: OfflineTransaction = {
      ...transaction,
      tempId: `offline_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
    };

    const updated = [...offlineTransactions, offlineTransaction];
    setOfflineTransactions(updated);
    localStorage.setItem('paytrack_offline_transactions', JSON.stringify(updated));
  };

  const clearOfflineTransactions = () => {
    setOfflineTransactions([]);
    localStorage.removeItem('paytrack_offline_transactions');
  };

  const removeOfflineTransaction = (tempId: string) => {
    const updated = offlineTransactions.filter(t => t.tempId !== tempId);
    setOfflineTransactions(updated);
    localStorage.setItem('paytrack_offline_transactions', JSON.stringify(updated));
  };

  return {
    offlineTransactions,
    addOfflineTransaction,
    clearOfflineTransactions,
    removeOfflineTransaction,
    hasOfflineTransactions: offlineTransactions.length > 0,
  };
}