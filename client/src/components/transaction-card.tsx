import { Transaction } from "@shared/schema";
import { formatIndianCurrency } from "@/lib/currency";

interface TransactionCardProps {
  transaction: Transaction;
}

function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    'Groceries': '🛒',
    'Food & Dining': '🍽️',
    'Transportation': '🚗',
    'Shopping': '🛍️',
    'Bills & Utilities': '💡',
    'Healthcare': '🏥',
    'Entertainment': '🎬',
    'Education': '📚',
    'Travel': '✈️',
    'Fuel': '⛽',
    'ATM/Bank': '🏧',
    'Lending/EMI': '🤝',
    'Others': '📦',
    // Legacy categories
    'Snacks': '🍿',
    'Lending': '🤝'
  };
  return icons[category] || '📦';
}

function formatDate(date: Date | string): string {
  const transactionDate = new Date(date);
  const now = new Date();
  const diff = now.getTime() - transactionDate.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  
  return transactionDate.toLocaleDateString('en-IN', { 
    month: 'short', 
    day: 'numeric' 
  });
}

export default function TransactionCard({ transaction }: TransactionCardProps) {
  return (
    <div className="flex items-center justify-between p-4">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
          <span>{getCategoryIcon(transaction.category)}</span>
        </div>
        <div>
          <p className="font-medium text-gray-900">{transaction.category}</p>
          <p className="text-sm text-gray-500">{transaction.note || 'No note'}</p>
          {transaction.location && (
            <p className="text-xs text-gray-400 flex items-center">
              <span className="mr-1">📍</span>
              {transaction.location}
            </p>
          )}
          <p className="text-xs text-gray-400">{formatDate(transaction.date)}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-semibold text-gray-900">
          {formatIndianCurrency(parseFloat(transaction.amount))}
        </p>
      </div>
    </div>
  );
}
