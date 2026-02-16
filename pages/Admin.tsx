import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { addAllowedUser, removeAllowedUser } from '../lib/auth';
import { Save, Plus, Trash2, ShieldAlert } from 'lucide-react';
import { SUPER_ADMIN_EMAIL } from '../constants';

interface AdminProps {
  welcomeMessage: string;
  setWelcomeMessage: (msg: string) => void;
  whatsappNumber: string;
  setWhatsappNumber: (num: string) => void;
}

const Admin: React.FC<AdminProps> = ({ 
  welcomeMessage, 
  setWelcomeMessage, 
  whatsappNumber, 
  setWhatsappNumber 
}) => {
  const { user, allowedUsers } = useAuth();
  const { t } = useLanguage();
  
  const [localWelcome, setLocalWelcome] = useState(welcomeMessage);
  const [localWhatsapp, setLocalWhatsapp] = useState(whatsappNumber);
  const [newEmail, setNewEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [currentAllowed, setCurrentAllowed] = useState(allowedUsers);

  if (!user || !user.isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-red-600">
        <ShieldAlert size={48} className="mb-4" />
        <h1 className="text-2xl font-bold">{t.accessDenied}</h1>
      </div>
    );
  }

  const handleSaveSettings = () => {
    setWelcomeMessage(localWelcome);
    setWhatsappNumber(localWhatsapp);
    setFeedback(t.updateSuccess);
    setTimeout(() => setFeedback(''), 3000);
  };

  const handleAddUser = () => {
    if (newEmail && newEmail.includes('@')) {
      const updated = addAllowedUser(newEmail);
      setCurrentAllowed(updated);
      setNewEmail('');
    }
  };

  const handleRemoveUser = (email: string) => {
    const updated = removeAllowedUser(email);
    setCurrentAllowed(updated);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 md:p-8">
        <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-slate-800">{t.adminDashboard}</h1>
            <div className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                Logged in as: <span className="font-semibold text-slate-700">{user.email}</span>
            </div>
        </div>

        {/* Content Settings */}
        <div className="space-y-6 mb-10">
          <h2 className="text-lg font-semibold text-teal-700 border-b pb-2 border-slate-100">Content Configuration</h2>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">{t.botWelcomeLabel}</label>
            <textarea
              value={localWelcome}
              onChange={(e) => setLocalWelcome(e.target.value)}
              rows={3}
              className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">{t.whatsappNumber}</label>
            <div className="flex items-center gap-2">
                <span className="text-slate-400 bg-slate-50 border border-slate-300 px-3 py-2 rounded-l-md border-r-0">+</span>
                <input
                type="text"
                value={localWhatsapp}
                onChange={(e) => setLocalWhatsapp(e.target.value)}
                className="flex-1 p-2 border border-slate-300 rounded-r-md focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700"
                placeholder="201xxxxxxxxx"
                />
            </div>
            <p className="text-xs text-slate-400 mt-1">International format without '+'</p>
          </div>

          <button
            onClick={handleSaveSettings}
            className="flex items-center gap-2 bg-teal-700 text-white px-4 py-2 rounded-md hover:bg-teal-800 transition-colors"
          >
            <Save size={16} />
            {t.saveChanges}
          </button>
          
          {feedback && <p className="text-green-600 text-sm font-medium animate-fade-in">{feedback}</p>}
        </div>

        {/* Access Control (Super Admin Only) */}
        {user.isSuperAdmin && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-teal-700 border-b pb-2 border-slate-100">Access Control</h2>
            
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <label className="block text-sm font-medium text-slate-700 mb-2">{t.addNewEmail}</label>
                <div className="flex gap-2">
                    <input 
                        type="email" 
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        placeholder="new.admin@example.com"
                        className="flex-1 p-2 border border-slate-300 rounded-md text-sm"
                    />
                    <button 
                        onClick={handleAddUser}
                        className="bg-slate-700 text-white px-4 py-2 rounded-md hover:bg-slate-800 text-sm flex items-center gap-2"
                    >
                        <Plus size={14} />
                        {t.add}
                    </button>
                </div>
            </div>

            <div>
                <h3 className="text-sm font-medium text-slate-700 mb-3">{t.allowedUsers}</h3>
                <div className="space-y-2">
                    {currentAllowed.map((email) => (
                        <div key={email} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-md shadow-sm">
                            <span className="text-sm text-slate-600">{email} {email === SUPER_ADMIN_EMAIL && '(Super Admin)'}</span>
                            {email !== SUPER_ADMIN_EMAIL && (
                                <button 
                                    onClick={() => handleRemoveUser(email)}
                                    className="text-red-500 hover:text-red-700 p-1 rounded-md hover:bg-red-50"
                                >
                                    <Trash2 size={16} />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
