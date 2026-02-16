import React, { useState, useEffect } from 'react';
import ChatBot from '../components/ChatBot';
import GoogleSearch from '../components/GoogleSearch';
import { useLanguage } from '../contexts/LanguageContext';
import { MessageCircle, Search } from 'lucide-react';

interface HomeProps {
  welcomeMessage: string;
  whatsappNumber: string;
}

const Home: React.FC<HomeProps> = ({ welcomeMessage, whatsappNumber }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'chat' | 'search'>('chat');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-extrabold text-teal-700 mb-4 tracking-tight">
          {t.heroTitle}
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          {t.heroSubtitle}
        </p>
      </div>

      {/* Main Interface */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden min-h-[700px]">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-4 px-6 text-sm md:text-base font-medium flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'chat'
                ? 'bg-white text-teal-700 border-b-2 border-teal-700'
                : 'bg-slate-50 text-slate-500 hover:text-slate-700 hover:bg-slate-100'
            }`}
          >
            <MessageCircle size={20} />
            {t.chatTab}
          </button>
          <div className="w-px bg-slate-200"></div>
          <button
            onClick={() => setActiveTab('search')}
            className={`flex-1 py-4 px-6 text-sm md:text-base font-medium flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'search'
                ? 'bg-white text-teal-700 border-b-2 border-teal-700'
                : 'bg-slate-50 text-slate-500 hover:text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Search size={20} />
            {t.searchTab}
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-4 md:p-6 bg-slate-50/50 h-full">
          {activeTab === 'chat' ? (
            <div className="max-w-3xl mx-auto">
              <ChatBot 
                customWelcomeMessage={welcomeMessage} 
                whatsappNumber={whatsappNumber}
              />
            </div>
          ) : (
            <GoogleSearch />
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
