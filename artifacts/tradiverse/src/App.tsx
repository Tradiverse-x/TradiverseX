import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import Layout from "@/components/Layout";
import LessonsPage from "@/pages/LessonsPage";
import LessonDetailPage from "@/pages/LessonDetailPage";
import { LessonQuizPage, StandaloneQuizPage } from "@/pages/QuizPage";
import GlossaryPage from "@/pages/GlossaryPage";
import QuizzesPage from "@/pages/QuizzesPage";
import ResourcesPage from "@/pages/ResourcesPage";
import LoginPage from "@/pages/LoginPage";
import SignUpPage from "@/pages/SignUpPage";
import AccountPage from "@/pages/AccountPage";
import UpgradePage from "@/pages/UpgradePage";
import PaymentSuccessPage from "@/pages/PaymentSuccessPage";

const queryClient = new QueryClient();

const AUTH_ROUTES = ["/login", "/signup"];

function Router() {
  return (
    <Switch>
      <Route path="/login" component={LoginPage} />
      <Route path="/signup" component={SignUpPage} />
      <Route>
        <Layout>
          <Switch>
            <Route path="/" component={LessonsPage} />
            <Route path="/lessons/:id/quiz" component={LessonQuizPage} />
            <Route path="/lessons/:id" component={LessonDetailPage} />
            <Route path="/glossary" component={GlossaryPage} />
            <Route path="/quizzes/:id" component={StandaloneQuizPage} />
            <Route path="/quizzes" component={QuizzesPage} />
            <Route path="/resources" component={ResourcesPage} />
            <Route path="/account" component={AccountPage} />
            <Route path="/upgrade" component={UpgradePage} />
            <Route path="/payment-success" component={PaymentSuccessPage} />
            <Route>
              <div className="text-center py-16">
                <p className="text-neutral-500">Page not found.</p>
              </div>
            </Route>
          </Switch>
        </Layout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
