import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Admin from "./pages/Admin";
import PortfolioPdf from "./pages/PortfolioPdf";
import PortfolioPdfHq from "./pages/PortfolioPdfHq";
import ResumePdf from "./pages/ResumePdf";
import NotFound from "./pages/NotFound";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { CursorMarqueeLabel } from "@/components/animations/CursorMarqueeLabel";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SmoothScroll>
        <CustomCursor />
        <CursorMarqueeLabel />
        <Toaster />
        <Sonner />
        <BrowserRouter basename="/Portfolio-TE">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/pdf" element={<PortfolioPdf />} />
            <Route path="/pdf-hq" element={<PortfolioPdfHq />} />
            <Route path="/resume" element={<ResumePdf />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </SmoothScroll>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
