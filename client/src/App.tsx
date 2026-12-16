import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Confirm from "./pages/Confirm";
import Home from "./pages/Home";
import {
  BreakdownsPage,
  CareersPage,
  FreeKitPage,
  HowItWorksPage,
  ResultsPage,
  ServicesPage,
  WhyKairoPage,
} from "./pages/legacy/pages";
import Strategies from "./pages/Strategies";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/how-it-works"} component={HowItWorksPage} />
      <Route path={"/how-it-works/"} component={HowItWorksPage} />
      <Route path={"/services"} component={ServicesPage} />
      <Route path={"/services/"} component={ServicesPage} />
      <Route path={"/why-kairo"} component={WhyKairoPage} />
      <Route path={"/why-kairo/"} component={WhyKairoPage} />
      <Route path={"/results"} component={ResultsPage} />
      <Route path={"/results/"} component={ResultsPage} />
      <Route path={"/business-breakdowns"} component={BreakdownsPage} />
      <Route path={"/business-breakdowns/"} component={BreakdownsPage} />
      <Route path={"/careers"} component={CareersPage} />
      <Route path={"/careers/"} component={CareersPage} />
      <Route path={"/free-kit"} component={FreeKitPage} />
      <Route path={"/free-kit/"} component={FreeKitPage} />
      <Route path={"/strategies"} component={Strategies} />
      <Route path={"/confirm"} component={Confirm} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
