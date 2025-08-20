import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Landing from "@/pages/landing";
import WorkerDashboard from "@/pages/worker-dashboard";
import EmployerDashboard from "@/pages/employer-dashboard";
import Marketplace from "@/pages/marketplace";
import ReviewerDashboard from "@/pages/reviewer-dashboard";
import Analytics from "@/pages/analytics";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/worker" component={WorkerDashboard} />
      <Route path="/employer" component={EmployerDashboard} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/reviewer" component={ReviewerDashboard} />
      <Route path="/analytics" component={Analytics} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
