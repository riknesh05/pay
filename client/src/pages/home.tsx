import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Transaction } from "@shared/schema";
import TransactionCard from "@/components/transaction-card";
import QRScanner from "@/components/qr-scanner";
import { formatIndianCurrency } from "@/lib/currency";
import { QrCode, Users, BarChart3, Repeat } from "lucide-react";

export default function Home() {
  const [showQRScanner, setShowQRScanner] = useState(false);
  
  const { data: transactions = [], isLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  // Calculate dynamic balance (starting balance minus total spent)
  const startingBalance = 25000;
  const totalSpent = transactions.reduce((sum, t) => sum + parseFloat(t.amount), 0);
  const currentBalance = startingBalance - totalSpent;

  return (
    <div className="space-y-6">
      {/* Balance Card */}
      <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-6 text-white">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-white/80 text-sm">Available Balance</p>
            <p className="text-3xl font-bold">{formatIndianCurrency(currentBalance)}</p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-xl">💳</span>
          </div>
        </div>
        <Link href="/payment">
          <button className="w-full bg-white text-primary font-semibold py-3 px-4 rounded-xl hover:bg-gray-50 transition-colors">
            Make Payment
          </button>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div
          onClick={() => setShowQRScanner(true)}
          className="bg-white rounded-xl p-4 border border-gray-100 hover:border-primary/30 transition-colors cursor-pointer"
        >
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-3">
            <QrCode className="h-5 w-5 text-primary" />
          </div>
          <h3 className="font-semibold text-gray-900">Scan QR</h3>
          <p className="text-sm text-gray-500 mt-1">Pay merchants</p>
        </div>
        <Link href="/send-money">
          <div className="bg-white rounded-xl p-4 border border-gray-100 hover:border-primary/30 transition-colors cursor-pointer">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-3">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-semibold text-gray-900">Send Money</h3>
            <p className="text-sm text-gray-500 mt-1">To contacts</p>
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Link href="/reports">
          <div className="bg-white rounded-xl p-4 border border-gray-100 hover:border-primary/30 transition-colors cursor-pointer">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-3">
              <BarChart3 className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-semibold text-gray-900">View Reports</h3>
            <p className="text-sm text-gray-500 mt-1">Track spending</p>
          </div>
        </Link>
        <div className="bg-white rounded-xl p-4 border border-gray-100 hover:border-primary/30 transition-colors cursor-pointer opacity-50">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-3">
            <Repeat className="h-5 w-5 text-gray-400" />
          </div>
          <h3 className="font-semibold text-gray-900">Quick Repeat</h3>
          <p className="text-sm text-gray-500 mt-1">Last transaction</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Recent Transactions</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {isLoading ? (
            <div className="p-4 text-center">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
              <p className="text-gray-500">Loading transactions...</p>
            </div>
          ) : transactions.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <span className="text-4xl mb-2 block">📝</span>
              <p className="font-medium">No transactions yet</p>
              <p className="text-sm">Make your first payment to get started</p>
            </div>
          ) : (
            transactions.slice(0, 5).map((transaction) => (
              <TransactionCard key={transaction.id} transaction={transaction} />
            ))
          )}
        </div>
      </div>

      {/* QR Scanner Modal */}
      <QRScanner
        isOpen={showQRScanner}
        onClose={() => setShowQRScanner(false)}
      />
    </div>
  );
}
