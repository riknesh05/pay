import { useBankStatus, BankStatus } from "@/hooks/use-bank-status";
import { RefreshCw, Server, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

function StatusIcon({ status }: { status: BankStatus['status'] }) {
  switch (status) {
    case 'up':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'down':
      return <XCircle className="h-4 w-4 text-red-500" />;
    case 'maintenance':
      return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
    default:
      return <Server className="h-4 w-4 text-gray-400" />;
  }
}

function StatusText({ status }: { status: BankStatus['status'] }) {
  switch (status) {
    case 'up':
      return <span className="text-green-600 font-medium">Online</span>;
    case 'down':
      return <span className="text-red-600 font-medium">Offline</span>;
    case 'maintenance':
      return <span className="text-yellow-600 font-medium">Maintenance</span>;
    default:
      return <span className="text-gray-500">Unknown</span>;
  }
}

export default function BankStatusSidebar() {
  const { bankStatuses, loading, refresh } = useBankStatus();

  return (
    <div className="w-80 bg-white border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-bold text-gray-900">Bank Services</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={refresh}
            disabled={loading}
            className="p-2"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
        <p className="text-sm text-gray-500">Real-time status of partner banks</p>
      </div>

      <div className="p-4 space-y-3">
        {loading && bankStatuses.length === 0 ? (
          <div className="space-y-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-1"></div>
                    <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          bankStatuses.map((bank) => (
            <div
              key={bank.id}
              className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50"
            >
              <div className="flex items-center space-x-3">
                <StatusIcon status={bank.status} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {bank.name}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <StatusText status={bank.status} />
                    {bank.responseTime && (
                      <>
                        <span>•</span>
                        <span>{bank.responseTime}ms</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-4 border-t border-gray-100 mt-4">
        <div className="text-xs text-gray-500">
          Last updated: {bankStatuses.length > 0 ? bankStatuses[0]?.lastChecked.toLocaleTimeString() : 'Never'}
        </div>
      </div>
    </div>
  );
}