import { useState, useEffect } from 'react';
import { AuthScreen } from './components/AuthScreen';
import { GameLayout } from './components/GameLayout';
import { LoadingScreen } from './components/LoadingScreen';
import './loading.css';
import { loadUser, logoutUser, type User } from './services/auth';

import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate system initialization for graphics
    setTimeout(() => {
      const loaded = loadUser();
      if (loaded) setUser(loaded);
      setIsLoading(false);
    }, 2000);
  }, []);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
  };

  // Loading State
  if (isLoading) {
    return <LoadingScreen />;
  }

  // Auth Gate
  if (!user) {
    return (
      <LanguageProvider>
        <AuthScreen onLogin={handleLogin} />
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <GameLayout user={user} onLogout={handleLogout} />
    </LanguageProvider>
  );
}

export default App;
