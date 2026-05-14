import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Departments from "./pages/Departments";
import Doctors from "./pages/Doctors";
import Surgeries from "./pages/Surgeries";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import Appointments from "./pages/Appointments";
import AdminPanel from "./pages/AdminPanel";

function Router() {
  return (
    <>
      <Header />
      <Switch>
        <Route path={"/"} component={Home} />
        <Route path={"/about"} component={About} />
        <Route path={"/services"} component={Services} />
        <Route path={"/departments"} component={Departments} />
        <Route path={"/doctors"} component={Doctors} />
        <Route path={"/surgeries"} component={Surgeries} />
        <Route path={"/contact"} component={Contact} />
        <Route path={"/careers"} component={Careers} />
        <Route path={"/appointments"} component={Appointments} />
        <Route path={"/admin"}>
          <ProtectedRoute requiredRole="admin">
            <AdminPanel />
          </ProtectedRoute>
        </Route>
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
      <Footer />
    </>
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
