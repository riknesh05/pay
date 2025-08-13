import { useNetwork } from "@/hooks/use-network";
import { useOfflineStorage } from "@/hooks/use-offline-storage";
import { WifiOff, Signal, AlertTriangle, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function NetworkAlert() {
  const { isOnline, isPoorNetwork, shouldShowAlert, connectionType } = useNetwork();
  const { hasOfflineTransactions, offlineTransactions } = useOfflineStorage();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed && !hasOfflineTransactions) return null;

  if (!isOnline) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
        <div className="flex items-start space-x-3">
          <WifiOff className="h-5 w-5 text-red-600 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-sm font-medium text-red-800">No Internet Connection</h3>
            <p className="text-sm text-red-700 mt-1">
              You're offline. Payments will be stored locally and synced when connection is restored.
            </p>
            {hasOfflineTransactions && (
              <p className="text-xs text-red-600 mt-2">
                {offlineTransactions.length} payment(s) waiting to sync
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (shouldShowAlert && !dismissed) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <Signal className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-sm font-medium text-yellow-800">Poor Network Connection</h3>
              <p className="text-sm text-yellow-700 mt-1">
                You're in a poor network area ({connectionType}). Payments may take longer to process.
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDismissed(true)}
            className="p-1 h-auto text-yellow-600 hover:text-yellow-800"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  if (hasOfflineTransactions) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-sm font-medium text-blue-800">Syncing Offline Payments</h3>
            <p className="text-sm text-blue-700 mt-1">
              {offlineTransactions.length} offline payment(s) are being synced to the server.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}