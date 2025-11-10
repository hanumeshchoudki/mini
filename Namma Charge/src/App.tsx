import { useState } from 'react';
import { AuthProvider, useAuth } from './utils/auth';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { UserDashboard } from './components/UserDashboard';
import { PartnerDashboard } from './components/PartnerDashboard';
import { AboutPage } from './components/AboutPage';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { user, signOut, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');

  const handleSignOut = async () => {
    await signOut();
    setCurrentPage('home');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    // If user is logged in and tries to access login/signup, redirect to dashboard
    if (user && (currentPage === 'login' || currentPage === 'signup')) {
      setCurrentPage('dashboard');
    }

    switch (currentPage) {
      case 'home':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'signup':
        return <SignupPage onNavigate={handleNavigate} />;
      case 'dashboard':
        if (!user) {
          handleNavigate('login');
          return null;
        }
        return user.userType === 'partner' ? (
          <PartnerDashboard />
        ) : (
          <UserDashboard />
        );
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  const shouldShowNavigation = currentPage !== 'login' && currentPage !== 'signup';
  const shouldShowFooter = currentPage !== 'login' && currentPage !== 'signup' && currentPage !== 'dashboard';

  return (
    <div className="min-h-screen bg-black">
      {shouldShowNavigation && (
        <Navigation
          currentPage={currentPage}
          onNavigate={handleNavigate}
          isAuthenticated={!!user}
          onSignOut={handleSignOut}
        />
      )}
      
      <main>
        {renderPage()}
      </main>

      {shouldShowFooter && <Footer />}

      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            color: '#fff',
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
