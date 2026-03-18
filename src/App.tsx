import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DataProvider } from "./context/Context";
import { useMemo, useState, useCallback, useContext } from "react";
import { Preloader } from "./components/Preloader";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();
const SOLANA_RPC = "https://api.mainnet-beta.solana.com";

const App = () => {
  const [preloading, setPreloading] = useState(true);
  const handlePreloaderComplete = useCallback(() => {
    setPreloading(false);
  }, []);

  return (
    <DataProvider>
            <QueryClientProvider client={queryClient}>
              <TooltipProvider>
                <Sonner />
                {preloading && (
                  <Preloader onComplete={handlePreloaderComplete} />
                )}
                <BrowserRouter>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </BrowserRouter>
              </TooltipProvider>
            </QueryClientProvider>
    </DataProvider>
  );
};

export default App;
