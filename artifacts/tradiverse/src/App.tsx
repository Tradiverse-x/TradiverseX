import React from "react";
import { Switch, Route, Router as WouterRouter, Redirect, useLocation } from "wouter";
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
import DailyReflectionsPage from "@/pages/DailyReflectionsPage";
import TradingCalendarPage from "@/pages/TradingCalendarPage";
import AnalyticsDashboardPage from "@/pages/AnalyticsDashboardPage";
import TodayPage from "@/pages/TodayPage";
import SettingsPage from "@/pages/SettingsPage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage";
import TermsOfServicePage from "@/pages/TermsOfServicePage";
import RefundPolicyPage from "@/pages/RefundPolicyPage";
import ContactPage from "@/pages/ContactPage";
import FAQPage from "@/pages/FAQPage";
import NotFoundPage from "@/pages/NotFoundPage";
import AdminPage from "@/pages/AdminPage";
import SimulatorPage from "@/pages/SimulatorPage";
import MindsetPage from "@/pages/MindsetPage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/ResetPasswordPage";
import VerifySignupPage from "@/pages/VerifySignupPage";
import AIChatBubble from "@/components/AIChatBubble";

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


function RefCodeDetector() {
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref) {
      localStorage.setItem("tradiverse_ref_code", ref.trim().toUpperCase());
    }
  }, []);
  return null;
}

function ScrollToTop() {
  const [location] = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);
  return null;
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
      {/* Root: always show landing page regardless of login state */}
      <Route path="/">
        <LandingPage />
      </Route>

      {/* Legacy auth pages — redirect away if already logged in */}
      <Route path="/login">
        {user ? <Redirect to="/today" /> : <LoginPage />}
      </Route>
      <Route path="/signup">
        {user ? <Redirect to="/today" /> : <SignUpPage />}
      </Route>

      {/* Forgot password — public */}
      <Route path="/forgot-password">
        {user ? <Redirect to="/today" /> : <ForgotPasswordPage />}
      </Route>
      <Route path="/reset-password">
        {user ? <Redirect to="/today" /> : <ResetPasswordPage />}
      </Route>
      <Route path="/verify-signup">
        <VerifySignupPage />
      </Route>

      {/* Public legal & support pages — accessible to everyone */}
      <Route path="/privacy-policy">
        {user ? <Layout><PrivacyPolicyPage /></Layout> : <PrivacyPolicyPage />}
      </Route>
      <Route path="/terms-of-service">
        {user ? <Layout><TermsOfServicePage /></Layout> : <TermsOfServicePage />}
      </Route>
      <Route path="/refund-policy">
        {user ? <Layout><RefundPolicyPage /></Layout> : <RefundPolicyPage />}
      </Route>
      <Route path="/contact">
        {user ? <Layout><ContactPage /></Layout> : <ContactPage />}
      </Route>
      <Route path="/faq">
        {user ? <Layout><FAQPage /></Layout> : <FAQPage />}
      </Route>

      {/* Simulator — full screen, requires Pro Tools */}
      <Route path="/simulator">
        {!user ? <Redirect to="/" /> : !user.hasProTools ? <Redirect to="/upgrade" /> : <SimulatorPage />}
      </Route>

      {/* Mindset — full screen, requires auth */}
      <Route path="/mindset">
        {user ? <MindsetPage /> : <Redirect to="/" />}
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
              <Route path="/reflections" component={DailyReflectionsPage} />
              <Route path="/calendar" component={TradingCalendarPage} />
              <Route path="/analytics" component={AnalyticsDashboardPage} />
              <Route path="/pro-tools" component={ProToolsPage} />
              <Route path="/account" component={AccountPage} />
              <Route path="/settings" component={SettingsPage} />
              <Route path="/upgrade" component={UpgradePage} />
              <Route path="/payment-success" component={PaymentSuccessPage} />
              <Route path="/contact" component={ContactPage} />
              <Route path="/faq" component={FAQPage} />
              <Route path="/admin" component={AdminPage} />
              <Route component={NotFoundPage} />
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
                  <RefCodeDetector />
                  <ScrollToTop />
                  <Router />
                </WouterRouter>
                <GlobalModal />
                <PostPurchaseHandler />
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
