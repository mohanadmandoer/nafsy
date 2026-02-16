import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Menu, Globe, UserCircle, LogOut, LayoutDashboard, ShieldCheck, X } from 'lucide-react';
import { Language } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: 'home' | 'admin';
  onNavigate: (page: 'home' | 'admin') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
  const { language, setLanguage, t, dir } = useLanguage();
  const { user, login, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const success = await login(emailInput);
    if (success) {
      setShowAuthModal(false);
      setEmailInput('');
      if (emailInput === 'mohanadmandoer@gmail.com') {
        onNavigate('admin');
      }
    } else {
      setAuthError(t.accessDenied);
    }
  };

  const toggleLanguage = (lang: Language) => {
    setLanguage(lang);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans ${dir === 'rtl' ? 'font-arabic' : ''}`}>
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-teal-700 p-2 rounded-lg text-white">
               <ShieldCheck size={20} />
            </div>
            <span className="text-xl font-bold text-teal-700 tracking-tight">Nafsy</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center bg-slate-50 rounded-lg p-1 border border-slate-200">
              {(['en', 'ar', 'ru'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => toggleLanguage(lang)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    language === lang ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {lang.toUpperCase()} {lang === 'en' ? '🇺🇸' : lang === 'ar' ? '🇪🇬' : '🇷🇺'}
                </button>
              ))}
            </div>

            {user ? (
              <div className="flex items-center gap-3">
                 {user.isAdmin && (
                  <button
                    onClick={() => onNavigate('admin')}
                    className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                        currentPage === 'admin' ? 'text-teal-700' : 'text-slate-600 hover:text-teal-700'
                    }`}
                  >
                    <LayoutDashboard size={16} />
                    {t.adminPanel}
                  </button>
                 )}
                <div className="h-4 w-px bg-slate-200"></div>
                <button
                  onClick={() => { logout(); onNavigate('home'); }}
                  className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-red-600 transition-colors"
                >
                  <LogOut size={16} />
                  {t.logout}
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-teal-800 transition-colors"
              >
                <UserCircle size={18} />
                {t.login}
              </button>
            )}
          </div>
            
             {/* Mobile Menu Button */}
             <button 
               className="md:hidden p-2 text-slate-500"
               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
             >
               {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
             </button>
        </div>
        
         {/* Mobile Menu */}
         {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-4 shadow-lg absolute w-full left-0 z-40">
                <div className="flex gap-2 justify-center">
                    {(['en', 'ar', 'ru'] as Language[]).map((lang) => (
                    <button
                        key={lang}
                        onClick={() => toggleLanguage(lang)}
                        className={`px-4 py-2 text-sm font-medium rounded-md border ${
                        language === lang ? 'bg-teal-50 border-teal-200 text-teal-700' : 'border-slate-200 text-slate-600'
                        }`}
                    >
                        {lang.toUpperCase()}
                    </button>
                    ))}
                </div>
                {user ? (
                   <div className="flex flex-col gap-2">
                      {user.isAdmin && (
                        <button onClick={() => {onNavigate('admin'); setIsMobileMenuOpen(false)}} className="w-full text-left py-2 px-4 rounded-md hover:bg-slate-50">{t.adminPanel}</button>
                      )}
                      <button onClick={() => {logout(); onNavigate('home'); setIsMobileMenuOpen(false)}} className="w-full text-left py-2 px-4 rounded-md text-red-600 hover:bg-red-50">{t.logout}</button>
                   </div>
                ) : (
                   <button onClick={() => {setShowAuthModal(true); setIsMobileMenuOpen(false)}} className="w-full bg-teal-700 text-white py-2 rounded-md">{t.login}</button>
                )}
            </div>
         )}
      </header>

      {/* Main Content */}
      <main className="flex-grow bg-gray-50">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Nafsy. {t.heroSubtitle}
          </p>
          <div className="mt-2 text-xs text-slate-400">
             {t.disclaimer}
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute end-4 top-4 text-slate-400 hover:text-slate-600"
            >
               <X size={20}/>
            </button>
            <h2 className="text-xl font-bold text-slate-800 mb-4">{t.login}</h2>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                  placeholder="name@example.com"
                />
              </div>
              {authError && <p className="text-red-600 text-sm bg-red-50 p-2 rounded">{authError}</p>}
              <button
                type="submit"
                className="w-full bg-teal-700 text-white py-2 rounded-md hover:bg-teal-800 transition-colors font-medium"
              >
                {t.login}
              </button>
            </form>
            <p className="mt-4 text-xs text-slate-400 text-center">
              Restricted Access. Only authorized personnel can log in.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;
