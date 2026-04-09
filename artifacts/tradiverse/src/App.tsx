import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { ProgressProvider } from "@/context/ProgressContext";
import { ProToolsProvider, useProToolsModal } from "@/context/ProToolsContext";
import ProToolsModal from "@/components/ProToolsModal";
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

const queryClient = new QueryClient();

function GlobalModal() {
  const { isModalOpen, closeModal } = useProToolsModal();
  return <ProToolsModal isOpen={isModalOpen} onClose={closeModal} />;
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={LoginPage} />
      <Route path="/signup" component={SignUpPage} />
      <Route>
        <Layout>
          <Switch>
            <Route path="/" component={TodayPage} />
            <Route path="/lessons" component={LessonsPage} />
            <Route path="/start-here" component={StartHerePage} />
            <Route path="/lessons/:id/quiz" component={LessonQuizPage} />
            <Route path="/lessons/:id" component={LessonDetailPage} />
            <Route path="/glossary" component={GlossaryPage} />
            <Route path="/quizzes/:id" component={StandaloneQuizPage} />
            <Route path="/quizzes" component={QuizzesPage} />
            <Route path="/resources" component={ResourcesPage} />
            <Route path="/programs/combine/:lessonId" component={CombineLessonPage} />
            <Route path="/programs/combine" component={CombineProgramPage} />
            <Route path="/programs" component={ProgramsPage} />
            <Route path="/journal" component={TradingJournalPage} />
            <Route path="/calendar" component={TradingCalendarPage} />
            <Route path="/analytics" component={AnalyticsDashboardPage} />
            <Route path="/pro-tools" component={ProToolsPage} />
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
          <ProgressProvider>
            <ProToolsProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <Router />
              </WouterRouter>
              <GlobalModal />
              <Toaster />
            </ProToolsProvider>
          </ProgressProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
