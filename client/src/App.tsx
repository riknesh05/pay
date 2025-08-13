import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/navbar";
import BankStatusSidebar from "@/components/bank-status-sidebar";
import NetworkAlert from "@/components/network-alert";
import Home from "@/pages/home";
import Payment from "@/pages/payment";
import Category from "@/pages/category";
import Reports from "@/pages/reports";
import SendMoney from "@/pages/send-money";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/payment" component={Payment} />
      <Route path="/category" component={Category} />
      <Route path="/reports" component={Reports} />
      <Route path="/send-money" component={SendMoney} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-gray-50 font-inter flex">
          <BankStatusSidebar />
          <div className="flex-1">
            <Navbar />
            <div className="max-w-4xl mx-auto px-4 py-6">
              <NetworkAlert />
              <Router />
            </div>
          </div>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
