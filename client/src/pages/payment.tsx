import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatIndianCurrency, parseAmount } from "@/lib/currency";
import { useGeolocation } from "@/hooks/use-geolocation";
import { RefreshCw, MapPin } from "lucide-react";

const paymentSchema = z.object({
  amount: z.string().min(1, "Amount is required"),
  note: z.string().optional(),
  location: z.string().min(1, "Location is required"),
});

type PaymentForm = z.infer<typeof paymentSchema>;

export default function Payment() {
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const { address, loading: locationLoading, error: locationError, refetch } = useGeolocation();

  const form = useForm<PaymentForm>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      amount: "",
      note: "",
      location: "",
    },
  });

  // Auto-populate location when available
  useEffect(() => {
    if (address && !form.getValues("location")) {
      form.setValue("location", address);
    }
  }, [address, form]);

  const onSubmit = async (data: PaymentForm) => {
    const amount = parseAmount(data.amount);
    
    if (amount <= 0) {
      form.setError("amount", { message: "Please enter a valid amount" });
      return;
    }

    // Validate location is provided
    if (!data.location || data.location.trim() === '') {
      form.setError("location", { message: "Location is required for payment" });
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      // Navigate to category selection with payment data
      setLocation(`/category?amount=${amount}&note=${encodeURIComponent(data.note || '')}&location=${encodeURIComponent(data.location)}`);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">💸</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Make Payment</h2>
          <p className="text-gray-500">Enter amount and confirm payment</p>
          {locationLoading && (
            <div className="mt-2 flex items-center justify-center text-sm text-primary">
              <MapPin className="h-4 w-4 mr-1 animate-pulse" />
              Detecting your location...
            </div>
          )}
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
              Amount
            </Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 font-medium">₹</span>
              </div>
              <Input
                {...form.register("amount")}
                id="amount"
                type="number"
                step="0.01"
                min="1"
                className="pl-8 text-lg font-medium"
                placeholder="0.00"
                autoFocus
              />
            </div>
            {form.formState.errors.amount && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.amount.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-2">
              Payment Note (Optional)
            </Label>
            <Input
              {...form.register("note")}
              id="note"
              type="text"
              placeholder="Add a note..."
            />
          </div>

          <div>
            <Label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
              Location *
            </Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin className="h-4 w-4 text-gray-500" />
              </div>
              <Input
                {...form.register("location")}
                id="location"
                type="text"
                className="pl-10 pr-12"
                placeholder={locationLoading ? "Detecting location..." : "Location required"}
                disabled={locationLoading}
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <button
                  type="button"
                  onClick={refetch}
                  disabled={locationLoading}
                  className="text-gray-500 hover:text-primary disabled:opacity-50"
                  title="Refresh location"
                >
                  <RefreshCw className={`h-4 w-4 ${locationLoading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>
            {locationError && (
              <p className="text-amber-600 text-sm mt-1 flex items-center">
                <span className="mr-1">⚠️</span>
                {locationError} - Please enter manually
              </p>
            )}
            {form.formState.errors.location && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.location.message}</p>
            )}
          </div>

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setLocation("/")}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary-dark"
              disabled={isProcessing}
            >
              {isProcessing ? "Processing..." : "Pay Now"}
            </Button>
          </div>
        </form>
      </div>

      {/* Loading Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="font-medium text-gray-900">Processing Payment...</p>
          </div>
        </div>
      )}
    </div>
  );
}
