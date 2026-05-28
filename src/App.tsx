import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AgentsProvider } from './context/AgentsContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AppLayout } from './components/AppLayout';
import { LoginPage } from './pages/Login';
import { MyAgentsPage } from './pages/MyAgents';
import { TeamAgentsPage } from './pages/TeamAgents';
import { LibraryPage } from './pages/Library';
import { ChatPage } from './pages/Chat';

export default function App() {
  return (
    <AuthProvider>
      <AgentsProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/my-agents" element={<MyAgentsPage />} />
            <Route path="/team-agents" element={<TeamAgentsPage />} />
            <Route path="/library" element={<LibraryPage />} />
          </Route>

          <Route
            path="/chat/:agentId"
            element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<Navigate to="/my-agents" replace />} />
          <Route path="*" element={<Navigate to="/my-agents" replace />} />
        </Routes>
      </AgentsProvider>
    </AuthProvider>
  );
}
