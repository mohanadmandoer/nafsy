import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Admin from './pages/Admin';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Load initial config from local storage or defaults
const DEFAULT_WELCOME = "Hello! I am Nafsany, your academic research assistant. How can I help you explore psychological concepts today?";
const DEFAULT_WHATSAPP = ""; 

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'admin'>('home');
  const [welcomeMessage, setWelcomeMessage] = useState(DEFAULT_WELCOME);
  const [whatsappNumber, setWhatsappNumber] = useState(DEFAULT_WHATSAPP);
  
  // Persist admin settings in localStorage for demo purposes
  useEffect(() => {
    const savedWelcome = localStorage.getItem('nafsy_welcome_msg');
    const savedWhatsapp = localStorage.getItem('nafsy_whatsapp_num');
    if (savedWelcome) setWelcomeMessage(savedWelcome);
    if (savedWhatsapp) setWhatsappNumber(savedWhatsapp);
  }, []);

  const handleUpdateWelcome = (msg: string) => {
    setWelcomeMessage(msg);
    localStorage.setItem('nafsy_welcome_msg', msg);
  };

  const handleUpdateWhatsapp = (num: string) => {
    setWhatsappNumber(num);
    localStorage.setItem('nafsy_whatsapp_num', num);
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {currentPage === 'home' && (
        <Home 
          welcomeMessage={welcomeMessage} 
          whatsappNumber={whatsappNumber}
        />
      )}
      {currentPage === 'admin' && (
        <Admin 
          welcomeMessage={welcomeMessage}
          setWelcomeMessage={handleUpdateWelcome}
          whatsappNumber={whatsappNumber}
          setWhatsappNumber={handleUpdateWhatsapp}
        />
      )}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
