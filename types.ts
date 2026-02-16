export type Language = 'en' | 'ar' | 'ru';

export interface Translations {
  heroTitle: string;
  heroSubtitle: string;
  chatTab: string;
  searchTab: string;
  login: string;
  logout: string;
  adminPanel: string;
  contactSpecialist: string;
  disclaimer: string;
  welcomeMessageDefault: string;
  placeholderChat: string;
  send: string;
  accessDenied: string;
  adminDashboard: string;
  saveChanges: string;
  updateSuccess: string;
  whatsappNumber: string;
  allowedUsers: string;
  addNewEmail: string;
  add: string;
  remove: string;
  botWelcomeLabel: string;
  contactTriggerMsg: string;
}

export interface User {
  email: string;
  isAdmin: boolean;
  isSuperAdmin: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  showContactButton?: boolean;
}
