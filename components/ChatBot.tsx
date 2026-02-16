import React, { useState, useRef, useEffect } from 'react';
import { Send, User as UserIcon, Bot, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Message } from '../types';

interface ChatBotProps {
  customWelcomeMessage?: string;
  whatsappNumber?: string;
}

const ChatBot: React.FC<ChatBotProps> = ({ customWelcomeMessage, whatsappNumber }) => {
  const { t, language } = useLanguage();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: customWelcomeMessage || t.welcomeMessageDefault
    }
  ]);

  // Update welcome message if prop changes and it's the only message
  useEffect(() => {
    if (messages.length === 1 && messages[0].id === '1') {
      setMessages([{
        id: '1',
        role: 'assistant',
        content: customWelcomeMessage || t.welcomeMessageDefault
      }]);
    }
  }, [customWelcomeMessage, t.welcomeMessageDefault, messages.length]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Simulated AI Logic
  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate Network Delay
    setTimeout(() => {
      const lowerInput = userMsg.content.toLowerCase();
      let responseText = '';
      let showContact = false;

      // Logic: Contact Triggers
      const sensitiveKeywords = ['suicide', 'kill', 'die', 'depressed', 'anxiety', 'help', 'pain', 'sad', 'scared', 'hurt'];
      const isSensitive = sensitiveKeywords.some(keyword => lowerInput.includes(keyword));

      if (isSensitive) {
        responseText = t.contactTriggerMsg;
        showContact = true;
      } else {
        // Mock academic responses
        responseText = language === 'ar' 
          ? "بناءً على الأبحاث الأكاديمية الحالية، يتطلب هذا الموضوع تحليلاً دقيقاً للمصادر الموثوقة. أقترح استخدام محرك البحث المخصص لدينا للعثور على أوراق بحثية محددة."
          : language === 'ru'
          ? "Основываясь на текущих академических исследованиях, эта тема требует тщательного анализа авторитетных источников. Я предлагаю использовать нашу специальную поисковую систему для поиска конкретных научных работ."
          : "Based on current academic research, this topic requires careful analysis of authoritative sources. I suggest using our dedicated search engine to find specific papers.";
      }

      // Append Mandatory Disclaimer
      responseText += `\n\n${t.disclaimer}`;

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        showContactButton: showContact
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-lg shadow-sm border border-slate-200">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-teal-700 text-white' : 'bg-slate-100 text-teal-700'
              }`}
            >
              {msg.role === 'user' ? <UserIcon size={16} /> : <Bot size={16} />}
            </div>
            
            <div className={`flex flex-col max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`p-3 rounded-lg text-sm whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-teal-700 text-white rounded-br-none'
                    : 'bg-slate-50 text-slate-700 rounded-bl-none border border-slate-200'
                }`}
              >
                {msg.content}
              </div>

              {msg.showContactButton && whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-full text-sm font-medium transition-colors border border-red-200"
                >
                  <Phone size={14} />
                  {t.contactSpecialist}
                </a>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex items-center gap-2 text-slate-400 text-xs px-12">
            <span className="animate-pulse">●</span>
            <span className="animate-pulse delay-100">●</span>
            <span className="animate-pulse delay-200">●</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-slate-100 bg-white rounded-b-lg">
        <div className="flex gap-2 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={t.placeholderChat}
            className="flex-1 p-3 pr-12 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700 transition-all text-sm"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="absolute end-2 top-1/2 -translate-y-1/2 p-2 text-teal-700 hover:bg-teal-50 rounded-full disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
