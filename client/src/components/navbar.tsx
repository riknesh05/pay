import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">₹</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">PayTrack</h1>
          </div>
          <div className="flex space-x-1">
            <Link href="/">
              <button
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                  location === "/" 
                    ? "text-primary bg-primary/10" 
                    : "text-gray-600 hover:text-primary"
                )}
              >
                Home
              </button>
            </Link>
            <Link href="/reports">
              <button
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                  location === "/reports" 
                    ? "text-primary bg-primary/10" 
                    : "text-gray-600 hover:text-primary"
                )}
              >
                Reports
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
