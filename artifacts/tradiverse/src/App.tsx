import React from "react";
import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ProgressProvider } from "@/context/ProgressContext";
import { ProToolsProvider, useProToolsModal } from "@/context/ProToolsContext";

import ProToolsModal from "@/components/ProToolsModal";
import PostSubscriptionModal from "@/components/PostSubscriptionModal";
import Layout from "@/components/Layout";
import LandingPage from "@/pages/LandingPage";
import LessonsPage from "@/pages/LessonsPage";
import LessonDetailPage from "@/pages/LessonDetailPage";
import { LessonQuizPage, StandaloneQuizPage } from "@/pages/QuizPage";
import GlossaryPage from "@/pages/GlossaryPage";
import QuizzesPage from "@/pages/QuizzesPage";
import LoginPage from "@/pages/LoginPage";
import SignUpPage from "@/pages/SignUpPage";
import AccountPage from "@/pages/AccountPage";
import UpgradePage from "@/pages/UpgradePage";
import ProToolsPage from "@/pages/ProToolsPage";
import PaymentSuccessPage from "@/pages/PaymentSuccessPage";
import StartHerePage from "@/pages/StartHerePage";
import ProgramsPage from "@/pages/ProgramsPage";
import CombineProgramPage from "@/pages/CombineProgramPage";
import CombineLessonPage from "@/pages/CombineLessonPage";
import TradingJournalPage from "@/pages/TradingJournalPage";
import TradingCalendarPage from "@/pages/TradingCalendarPage";
import AnalyticsDashboardPage from "@/pages/AnalyticsDashboardPage";
import TodayPage from "@/pages/TodayPage";
import SettingsPage from "@/pages/SettingsPage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage";
import TermsOfServicePage from "@/pages/TermsOfServicePage";
import RefundPolicyPage from "@/pages/RefundPolicyPage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "pending";
const queryClient = new QueryClient();

function GlobalModal() {
  const { isModalOpen, closeModal } = useProToolsModal();
  return <ProToolsModal isOpen={isModalOpen} onClose={closeModal} />;
}

function BundleUpsell() {
  const { user } = useAuth();
  const [show, setShow] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);

  React.useEffect(() => {
    if (!user || dismissed) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("premium") === "true" && user.isPremium && !user.hasProTools) {
      setShow(true);
    }
  }, [user, dismissed]);

  if (!show) return null;
  return (
    <PostSubscriptionModal
      onClose={() => { setShow(false); setDismissed(true); }}
    />
  );
}

function Router() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-neutral-200 border-t-neutral-900 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <Switch>
      {/* Root: landing for guests, Today for logged-in users */}
      <Route path="/">
        {user ? (
          <Layout>
            <TodayPage />
          </Layout>
        ) : (
          <LandingPage />
        )}
      </Route>

      {/* Legacy auth pages — redirect away if already logged in */}
      <Route path="/login">
        {user ? <Redirect to="/" /> : <LoginPage />}
      </Route>
      <Route path="/signup">
        {user ? <Redirect to="/" /> : <SignUpPage />}
      </Route>

      {/* Forgot password — public */}
      <Route path="/forgot-password">
        {user ? <Redirect to="/" /> : <ForgotPasswordPage />}
      </Route>

      {/* Public legal pages — accessible to everyone */}
      <Route path="/privacy-policy">
        {user ? <Layout><PrivacyPolicyPage /></Layout> : <PrivacyPolicyPage />}
      </Route>
      <Route path="/terms-of-service">
        {user ? <Layout><TermsOfServicePage /></Layout> : <TermsOfServicePage />}
      </Route>
      <Route path="/refund-policy">
        {user ? <Layout><RefundPolicyPage /></Layout> : <RefundPolicyPage />}
      </Route>

      {/* All other routes require auth */}
      <Route>
        {user ? (
          <Layout>
            <Switch>
              <Route path="/lessons" component={LessonsPage} />
              <Route path="/start-here" component={StartHerePage} />
              <Route path="/lessons/:id/quiz" component={LessonQuizPage} />
              <Route path="/lessons/:id" component={LessonDetailPage} />
              <Route path="/glossary" component={GlossaryPage} />
              <Route path="/quizzes/:id" component={StandaloneQuizPage} />
              <Route path="/quizzes" component={QuizzesPage} />
              <Route path="/programs/combine/:lessonId" component={CombineLessonPage} />
              <Route path="/programs/combine" component={CombineProgramPage} />
              <Route path="/programs" component={ProgramsPage} />
              <Route path="/journal" component={TradingJournalPage} />
              <Route path="/calendar" component={TradingCalendarPage} />
              <Route path="/analytics" component={AnalyticsDashboardPage} />
              <Route path="/pro-tools" component={ProToolsPage} />
              <Route path="/account" component={AccountPage} />
              <Route path="/settings" component={SettingsPage} />
              <Route path="/upgrade" component={UpgradePage} />
              <Route path="/payment-success" component={PaymentSuccessPage} />
              <Route>
                <div className="text-center py-16">
                  <p className="text-neutral-500">Page not found.</p>
                </div>
              </Route>
            </Switch>
          </Layout>
        ) : (
          <Redirect to="/" />
        )}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <AuthProvider>
            <ProgressProvider>
              <ProToolsProvider>
                <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                  <Router />
                </WouterRouter>
                <GlobalModal />
                <BundleUpsell />
                <Toaster />
              </ProToolsProvider>
            </ProgressProvider>
          </AuthProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
