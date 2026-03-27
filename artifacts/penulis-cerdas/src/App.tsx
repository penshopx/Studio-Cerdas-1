import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ChatbotWidget } from "@/components/chatbot/ChatbotWidget";
import { Dashboard } from "@/pages/Dashboard";
import { HomePage } from "@/pages/HomePage";
import { PromptBankPage } from "@/pages/PromptBankPage";
import { LandingPage } from "@/pages/LandingPage";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/studio" component={HomePage} />
      <Route path="/prompt-bank" component={PromptBankPage} />
      <Route path="/studio/:track/:preset/:toolId" component={Dashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppShell() {
  return (
    <Switch>
      {/* Landing page has its own nav — no chatbot widget */}
      <Route path="/" component={LandingPage} />
      {/* All studio routes share the chatbot widget */}
      <Route>
        {() => (
          <>
            <Switch>
              <Route path="/studio" component={HomePage} />
              <Route path="/prompt-bank" component={PromptBankPage} />
              <Route path="/studio/:track/:preset/:toolId" component={Dashboard} />
              <Route component={NotFound} />
            </Switch>
            <ChatbotWidget />
          </>
        )}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppShell />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
