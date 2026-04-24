import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import StudentSection from "@/pages/StudentSection";
import BusOwners from "@/pages/BusOwners";
import Login from "@/pages/Login";
import AdminLogin from "@/pages/AdminLogin";
import Contact from "@/pages/Contact";
import About from "@/pages/About";
import FAQ from "@/pages/FAQ";
import Terms from "@/pages/Terms";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import BusOwnerPortal from "@/pages/BusOwnerPortal";
import AdminPortal from "@/pages/AdminPortal";
import NotFound from "@/pages/not-found";
import ScrollToTop from "@/components/ScrollToTop";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      {/* offset for fixed header/footer */}
      <main className="flex-grow pt-16 pb-32">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/students" component={StudentSection} />
          <Route path="/owners" component={BusOwners} />
          <Route path="/login" component={Login} />
          <Route path="/admin-login" component={AdminLogin} />
          <Route path="/contact" component={Contact} />
          <Route path="/about" component={About} />
          <Route path="/faq" component={FAQ} />
          <Route path="/terms" component={Terms} />
          <Route path="/privacy" component={PrivacyPolicy} />
          
          {/* Protected Routes - Authentication checks handled inside components */}
          <Route path="/portal" component={BusOwnerPortal} />
          <Route path="/admin" component={AdminPortal} />
          
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
