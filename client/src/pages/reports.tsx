import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Chart, registerables } from "chart.js";
import { Transaction } from "@shared/schema";
import { formatIndianCurrency } from "@/lib/currency";

Chart.register(...registerables);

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

export default function Reports() {
  const pieChartRef = useRef<HTMLCanvasElement>(null);
  const barChartRef = useRef<HTMLCanvasElement>(null);
  const pieChartInstance = useRef<Chart | null>(null);
  const barChartInstance = useRef<Chart | null>(null);

  const { data: transactions = [], isLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  // Calculate analytics
  const totalSpent = transactions.reduce((sum, t) => sum + parseFloat(t.amount), 0);
  const totalTransactions = transactions.length;
  
  const categoryTotals = transactions.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + parseFloat(t.amount);
    return acc;
  }, {} as Record<string, number>);

  const topCategory = Object.keys(categoryTotals).reduce((a, b) => 
    categoryTotals[a] > categoryTotals[b] ? a : b, 'None'
  );

  // Create charts
  useEffect(() => {
    if (transactions.length === 0) return;

    // Destroy existing charts
    if (pieChartInstance.current) {
      pieChartInstance.current.destroy();
    }
    if (barChartInstance.current) {
      barChartInstance.current.destroy();
    }

    const categories = Object.keys(categoryTotals);
    const amounts = Object.values(categoryTotals);
    const colors = ['#34D399', '#60A5FA', '#F59E0B', '#EF4444', '#8B5CF6'];

    // Pie Chart
    if (pieChartRef.current) {
      const pieCtx = pieChartRef.current.getContext('2d');
      if (pieCtx) {
        pieChartInstance.current = new Chart(pieCtx, {
          type: 'pie',
          data: {
            labels: categories,
            datasets: [{
              data: amounts,
              backgroundColor: colors.slice(0, categories.length),
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'bottom',
                labels: {
                  padding: 20,
                  usePointStyle: true
                }
              },
              tooltip: {
                callbacks: {
                  label: function(context: any) {
                    const percentage = ((context.raw / totalSpent) * 100).toFixed(1);
                    return `${context.label}: ${formatIndianCurrency(context.raw)} (${percentage}%)`;
                  }
                }
              }
            }
          }
        });
      }
    }

    // Bar Chart - showing last 7 days
    if (barChartRef.current) {
      const barCtx = barChartRef.current.getContext('2d');
      if (barCtx) {
        const last7Days = [];
        const dailySpending = new Array(7).fill(0);
        
        for (let i = 6; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          last7Days.push(date.toLocaleDateString('en-IN', { weekday: 'short' }));
          
          const daySpending = transactions
            .filter(t => {
              const tDate = new Date(t.date);
              return tDate.toDateString() === date.toDateString();
            })
            .reduce((sum, t) => sum + parseFloat(t.amount), 0);
          
          dailySpending[6-i] = daySpending;
        }

        barChartInstance.current = new Chart(barCtx, {
          type: 'bar',
          data: {
            labels: last7Days,
            datasets: [{
              label: 'Daily Spending (₹)',
              data: dailySpending,
              backgroundColor: '#34D399',
              borderColor: '#10B981',
              borderWidth: 1,
              borderRadius: 4,
              borderSkipped: false,
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              },
              tooltip: {
                callbacks: {
                  label: function(context: any) {
                    return formatIndianCurrency(context.raw);
                  }
                }
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: function(value: any) {
                    return '₹' + value.toLocaleString('en-IN');
                  }
                }
              }
            }
          }
        });
      }
    }

    return () => {
      if (pieChartInstance.current) {
        pieChartInstance.current.destroy();
      }
      if (barChartInstance.current) {
        barChartInstance.current.destroy();
      }
    };
  }, [transactions, categoryTotals, totalSpent]);

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
        <p className="text-gray-500">Loading reports...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Spent</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatIndianCurrency(totalSpent)}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-xl">💸</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Transactions</p>
              <p className="text-2xl font-bold text-gray-900">{totalTransactions}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-xl">📊</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Top Category</p>
              <p className="text-xl font-bold text-gray-900">{topCategory}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-xl">🏆</span>
            </div>
          </div>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center text-gray-500">
          <span className="text-4xl mb-2 block">📈</span>
          <p className="font-medium">No spending data available</p>
          <p className="text-sm">Make some payments to see your spending breakdown</p>
        </div>
      ) : (
        <>
          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Spending by Category</h3>
              <div className="h-64">
                <canvas ref={pieChartRef}></canvas>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Daily Trend</h3>
              <div className="h-64">
                <canvas ref={barChartRef}></canvas>
              </div>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white rounded-xl border border-gray-100">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-900">Category Breakdown</h3>
            </div>
            <div className="p-4">
              {Object.entries(categoryTotals)
                .sort(([,a], [,b]) => b - a)
                .map(([category, amount]) => {
                  const percentage = ((amount / totalSpent) * 100).toFixed(1);
                  return (
                    <div key={category} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{getCategoryIcon(category)}</span>
                        <div>
                          <p className="font-medium text-gray-900">{category}</p>
                          <p className="text-sm text-gray-500">{percentage}% of total spending</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          {formatIndianCurrency(amount)}
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
