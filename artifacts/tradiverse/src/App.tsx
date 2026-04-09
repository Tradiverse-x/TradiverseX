import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import LessonsPage from "@/pages/LessonsPage";
import LessonDetailPage from "@/pages/LessonDetailPage";
import { LessonQuizPage, StandaloneQuizPage } from "@/pages/QuizPage";
import GlossaryPage from "@/pages/GlossaryPage";
import QuizzesPage from "@/pages/QuizzesPage";
import ResourcesPage from "@/pages/ResourcesPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={LessonsPage} />
        <Route path="/lessons/:id/quiz" component={LessonQuizPage} />
        <Route path="/lessons/:id" component={LessonDetailPage} />
        <Route path="/glossary" component={GlossaryPage} />
        <Route path="/quizzes/:id" component={StandaloneQuizPage} />
        <Route path="/quizzes" component={QuizzesPage} />
        <Route path="/resources" component={ResourcesPage} />
        <Route>
          <div className="text-center py-16">
            <p className="text-slate-500">Page not found.</p>
          </div>
        </Route>
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
