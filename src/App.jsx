import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import Timeline from './components/Timeline/TimelineFeed';
import { Loader2 } from 'lucide-react';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-accent">
        <Loader2 className="animate-spin" size={40} />
      </div>
    );
  }
  
  return user ? children : <Navigate to="/login" />;
};

const AppContent = () => {
  const { user } = useAuth();

  return (
    <Router>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
        <Route path="/signup" element={user ? <Navigate to="/" /> : <Signup />} />
        <Route 
          path="/" 
          element={
            <PrivateRoute>
              <Timeline />
            </PrivateRoute>
          } 
        />
      </Routes>
      
      {/* Sticky Footer */}
      <a 
        href="https://www.linkedin.com/in/shubham-gupta-866747300?utm_source=share_via&utm_content=profile&utm_medium=member_android"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden sm:flex fixed bottom-6 left-6 items-center gap-2 px-4 py-2 bg-neutral-900/80 backdrop-blur-sm border border-neutral-800 rounded-full text-[10px] uppercase tracking-widest text-neutral-400 hover:text-white hover:border-neutral-600 transition-all group scale-100 hover:scale-105 z-40"
        style={{ textDecoration: 'none' }}
      >
        <span>made with ❤️ by sonofdawnn</span>
      </a>
    </Router>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
