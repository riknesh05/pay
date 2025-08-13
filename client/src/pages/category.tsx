import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { formatIndianCurrency } from "@/lib/currency";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface CategoryData {
  amount: number;
  note: string;
  location: string;
}

const categories = [
  { name: "Groceries", icon: "🛒" },
  { name: "Food & Dining", icon: "🍽️" },
  { name: "Transportation", icon: "🚗" },
  { name: "Shopping", icon: "🛍️" },
  { name: "Bills & Utilities", icon: "💡" },
  { name: "Healthcare", icon: "🏥" },
  { name: "Entertainment", icon: "🎬" },
  { name: "Education", icon: "📚" },
  { name: "Travel", icon: "✈️" },
  { name: "Fuel", icon: "⛽" },
  { name: "ATM/Bank", icon: "🏧" },
  { name: "Lending/EMI", icon: "🤝" },
  { name: "Others", icon: "📦" },
];

export default function Category() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [paymentData, setPaymentData] = useState<CategoryData>({ amount: 0, note: "", location: "" });
  const queryClient = useQueryClient();
  const { toast } = useToast();

  useEffect(() => {
    // Parse payment data from URL params
    const params = new URLSearchParams(window.location.search);
    const amount = parseFloat(params.get("amount") || "0");
    const note = params.get("note") || "";
    const location = params.get("location") || "";
    
    if (amount <= 0) {
      setLocation("/");
      return;
    }
    
    setPaymentData({ amount, note, location });
  }, [setLocation]);

  const saveTransactionMutation = useMutation({
    mutationFn: async (transactionData: { amount: string; category: string; note?: string; location?: string }) => {
      const response = await apiRequest("POST", "/api/transactions", transactionData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      toast({
        title: "Payment Successful!",
        description: "Transaction has been categorized and saved.",
      });
      setLocation("/");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save transaction. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSaveTransaction = () => {
    if (!selectedCategory) return;

    saveTransactionMutation.mutate({
      amount: paymentData.amount.toString(),
      category: selectedCategory,
      note: paymentData.note,
      location: paymentData.location,
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">✅</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
          <p className="text-gray-500">Now select a category for this transaction</p>
          <div className="bg-gray-50 rounded-lg p-3 mt-4">
            <p className="text-sm text-gray-600">Amount Paid</p>
            <p className="text-2xl font-bold text-gray-900">
              {formatIndianCurrency(paymentData.amount)}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-medium text-gray-900">Select Category</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-64 overflow-y-auto">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`p-3 border-2 rounded-xl hover:border-primary hover:bg-primary/5 transition-all ${
                  selectedCategory === category.name
                    ? "border-primary bg-primary/10"
                    : "border-gray-200"
                }`}
              >
                <span className="text-xl mb-1 block">{category.icon}</span>
                <span className="font-medium text-gray-900 text-sm">{category.name}</span>
              </button>
            ))}
          </div>

          <Button
            onClick={handleSaveTransaction}
            disabled={!selectedCategory || saveTransactionMutation.isPending}
            className="w-full bg-success hover:bg-success/90"
          >
            {saveTransactionMutation.isPending ? "Saving..." : "Save & Complete"}
          </Button>
        </div>
      </div>
    </div>
  );
}
