import { Toaster } from "@/components/ui/toaster";
import { lazy, Suspense, useEffect, useLayoutEffect } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Index from "./pages/Index";
import Projects from "./pages/Projects";
import Games from "./pages/Games";
import Writing from "./pages/Writing";
import BlogCategory from "./pages/BlogCategory";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";

const Admin = lazy(() => import("./pages/Admin"));

const queryClient = new QueryClient();

/** Scrolls to the section in the address (such as /#projects), or to the top of a new page. */
const ScrollHandler = ({ children }: { children: React.ReactNode }) => {
  const { pathname, hash, key } = useLocation();

  useLayoutEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    // Instant, because the site scrolls smoothly and a new page would slide up from the old position.
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);

  return <>{children}</>;
};

const App = () => {
  useEffect(() => {
    if (window.location.pathname.startsWith("/admin")) return;
    // Load chatbot embed script
    const script = document.createElement("script");
    // ⚡ Use your local Worker for testing OR your deployed Worker URL
    //script.src = "http://127.0.0.1:8787/embed.js";
    script.src = "https://chat.debojitbanik.com/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup if component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollHandler>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/games" element={<Games />} />
              <Route path="/writing" element={<Writing />} />
              <Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
              <Route path="/:slug" element={<BlogCategory />} />
              <Route path="/:slug/:post" element={<BlogPost />} />
              {/* Catch-all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ScrollHandler>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
