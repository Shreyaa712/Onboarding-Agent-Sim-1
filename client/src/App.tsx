import { Switch, Route, Redirect } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { OnboardingProvider, useOnboarding } from "@/lib/onboarding-context";
import LoginPage from "@/pages/login";
import OnboardingPage from "@/pages/onboarding";
import AdminDashboard from "@/pages/admin";
import NotFound from "@/pages/not-found";

function ProtectedRoute({ component: Component, allowedRoles }: { component: React.ComponentType, allowedRoles?: string[] }) {
  const { user } = useOnboarding();

  if (!user) return <Redirect to="/" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Redirect to="/" />;

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={LoginPage} />
      <Route path="/onboarding">
         <ProtectedRoute component={OnboardingPage} allowedRoles={['student', 'admin']} />
      </Route>
      <Route path="/admin">
         <ProtectedRoute component={AdminDashboard} allowedRoles={['admin']} />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <OnboardingProvider>
        <Router />
        <Toaster />
      </OnboardingProvider>
    </QueryClientProvider>
  );
}

export default App;
