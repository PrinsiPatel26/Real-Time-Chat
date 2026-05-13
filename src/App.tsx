import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate } from
'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ChatProvider } from './context/ChatContext';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Chat } from './pages/Chat';
function ProtectedRoute({ children }: {children: React.ReactNode;}) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
function PublicRoute({ children }: {children: React.ReactNode;}) {
  const { user } = useAuth();
  if (user) return <Navigate to="/chat" replace />;
  return <>{children}</>;
}
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/chat" replace />} />
      <Route
        path="/login"
        element={
        <PublicRoute>
            <Login />
          </PublicRoute>
        } />
      
      <Route
        path="/signup"
        element={
        <PublicRoute>
            <Signup />
          </PublicRoute>
        } />
      
      <Route
        path="/chat"
        element={
        <ProtectedRoute>
            <ChatProvider>
              <Chat />
            </ChatProvider>
          </ProtectedRoute>
        } />
      
    </Routes>);

}
export function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>);

}