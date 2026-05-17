import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { useAuth } from "./hooks/useAuth";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateQuiz from "./pages/CreateQuiz";
import QuizAccess from "./pages/QuizAccess";
import Result from "./pages/Result";
import StaticPage from "./pages/StaticPage";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";

function Protected({ children }) {
  const { isAuthed, loading } = useAuth();
  if (loading) return <div className="glass mx-auto max-w-md rounded-xl p-6 text-center font-bold">Checking your session...</div>;
  return isAuthed ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Landing />} />
        <Route path="features" element={<StaticPage type="features" />} />
        <Route path="about" element={<StaticPage type="about" />} />
        <Route path="contact" element={<StaticPage type="contact" />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Login />} />
        <Route path="unauthorized" element={<Unauthorized />} />
        <Route path="dashboard" element={<Protected><Dashboard /></Protected>} />
        <Route path="create" element={<Protected><CreateQuiz /></Protected>} />
        <Route path="upload" element={<Protected><CreateQuiz mode="upload" /></Protected>} />
        <Route path="analytics" element={<Protected><Dashboard tab="analytics" /></Protected>} />
        <Route path="links" element={<Protected><Dashboard tab="links" /></Protected>} />
        <Route path="quiz/:shareLink" element={<QuizAccess />} />
        <Route path="result/:submissionId" element={<Result />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
