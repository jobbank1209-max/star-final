import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import Gallery from "./pages/Gallery";
import NotFound from "./pages/NotFound";
import AdminAuth from "./pages/AdminAuth";
import ViewerLogin from "./pages/ViewerLogin";
import Dashboard from "./pages/admin/Dashboard";
import Projects from "./pages/admin/Projects";
import Complaints from "./pages/admin/Complaints";
import Reports from "./pages/admin/Reports";
import ProjectMap from "./pages/admin/ProjectMap";
import Users from "./pages/admin/Users";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <AuthProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/viewer" element={<ViewerLogin />} />
              <Route path="/admin" element={<AdminAuth />} />
              <Route path="/admin/dashboard" element={<Dashboard />} />
              <Route path="/admin/projects" element={<Projects />} />
              <Route path="/admin/complaints" element={<Complaints />} />
              <Route path="/admin/reports" element={<Reports />} />
              <Route path="/admin/map" element={<ProjectMap />} />
              <Route path="/admin/users" element={<Users />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
