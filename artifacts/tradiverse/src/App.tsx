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
import PremiumWelcomeModal from "@/components/PremiumWelcomeModal";
import ProToolsWelcomeModal from "@/components/ProToolsWelcomeModal";
import BundleWelcomeModal from "@/components/BundleWelcomeModal";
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
import PropFirmsPage from "@/pages/PropFirmsPage";
import TradingJournalPage from "@/pages/TradingJournalPage";
import TradingCalendarPage from "@/pages/TradingCalendarPage";
import AnalyticsDashboardPage from "@/pages/AnalyticsDashboardPage";
import TodayPage from "@/pages/TodayPage";
import SettingsPage from "@/pages/SettingsPage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage";
import TermsOfServicePage from "@/pages/TermsOfServicePage";
import RefundPolicyPage from "@/pages/RefundPolicyPage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/ResetPasswordPage";
import AIChatBubble from "@/components/AIChatBubble";
import TourModal, { shouldShowTour } from "@/components/TourModal";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "pending";
const queryClient = new QueryClient();

function GlobalModal() {
  const { isModalOpen, closeModal } = useProToolsModal();
  return <ProToolsModal isOpen={isModalOpen} onClose={closeModal} />;
}

function PostPurchaseHandler() {
  const { user, activatePremium, activateProTools } = useAuth();
  const [step, setStep] = React.useState<"welcome" | "bundle" | "pro" | "fullBundle" | null>(null);
  const [handled, setHandled] = React.useState(false);

  React.useEffect(() => {
    if (!user || handled) return;
    const params = new URLSearchParams(window.location.search);
    const premiumParam = params.get("premium") === "true";
    const proParam = params.get("pro") === "true";
    const bundleParam = params.get("bundle") === "true";
    const token = params.get("token") ?? undefined;

    if (bundleParam) {
      if (!user.isPremium) activatePremium(token);
      if (!user.hasProTools) activateProTools(token);
      setStep("fullBundle");
      setHandled(true);
      const url = new URL(window.location.href);
      url.searchParams.delete("bundle");
      url.searchParams.delete("token");
      window.history.replaceState({}, "", url.toString());
    } else if (premiumParam) {
      if (!user.isPremium) activatePremium(token);
      // Show welcome first; bundle follows on dismiss if no pro tools
      setStep("welcome");
      setHandled(true);
      // Clean URL
      const url = new URL(window.location.href);
      url.searchParams.delete("premium");
      url.searchParams.delete("token");
      window.history.replaceState({}, "", url.toString());
    } else if (proParam) {
      if (!user.hasProTools) activateProTools(token);
      setStep("pro");
      setHandled(true);
      const url = new URL(window.location.href);
      url.searchParams.delete("pro");
      url.searchParams.delete("token");
      window.history.replaceState({}, "", url.toString());
    }
  }, [user?.email, handled]);

  function handleWelcomeClose() {
    // After dismissing welcome, show bundle upsell if no pro tools
    if (!user?.hasProTools) {
      setStep("bundle");
    } else {
      setStep(null);
    }
  }

  if (step === "fullBundle") {
    return <BundleWelcomeModal onClose={() => setStep(null)} />;
  }
  if (step === "welcome") {
    return <PremiumWelcomeModal onClose={handleWelcomeClose} showBundleNext={!user?.hasProTools} />;
  }
  if (step === "bundle") {
    return <PostSubscriptionModal onClose={() => setStep(null)} />;
  }
  if (step === "pro") {
    return <ProToolsWelcomeModal onClose={() => setStep(null)} />;
  }
  return null;
}

function TourHandler() {
  const { user } = useAuth();
  const [showTour, setShowTour] = React.useState(false);

  React.useEffect(() => {
    if (user && shouldShowTour()) {
      // Small delay so the layout is fully rendered and data-tour elements are in the DOM
      const t = setTimeout(() => setShowTour(true), 600);
      return () => clearTimeout(t);
    }
  }, [user?.email]);

  if (!showTour) return null;
  return <TourModal onClose={() => setShowTour(false)} />;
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
      <Route path="/reset-password">
        {user ? <Redirect to="/" /> : <ResetPasswordPage />}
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
              <Route path="/today" component={TodayPage} />
              <Route path="/lessons" component={LessonsPage} />
              <Route path="/start-here" component={StartHerePage} />
              <Route path="/lessons/:id/quiz" component={LessonQuizPage} />
              <Route path="/lessons/:id" component={LessonDetailPage} />
              <Route path="/glossary" component={GlossaryPage} />
              <Route path="/quizzes/:id" component={StandaloneQuizPage} />
              <Route path="/quizzes" component={QuizzesPage} />
              <Route path="/programs/combine/firms" component={PropFirmsPage} />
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
                <PostPurchaseHandler />
                <TourHandler />
                <AIChatBubble />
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
