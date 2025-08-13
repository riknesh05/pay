import { useState, useEffect } from 'react';

interface PremiumState {
  isPremium: boolean;
  togglePremium: () => void;
}

export function usePremium(): PremiumState {
  const [isPremium, setIsPremium] = useState(() => {
    // Check localStorage for premium status
    const stored = localStorage.getItem('paytrack_premium');
    return stored === 'true';
  });

  useEffect(() => {
    // Save premium status to localStorage
    localStorage.setItem('paytrack_premium', isPremium.toString());
  }, [isPremium]);

  const togglePremium = () => {
    setIsPremium(prev => !prev);
  };

  return {
    isPremium,
    togglePremium,
  };
}