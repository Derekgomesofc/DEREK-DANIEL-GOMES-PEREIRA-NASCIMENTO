
import React, { createContext, useState, useEffect, useContext, type ReactNode } from 'react';

interface User {
  uid: string;
  name: string;
  email: string;
}

interface UserRecord extends User {
  pass: string;
}

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, pass: string) => boolean;
  signup: (name: string, email: string, pass: string) => boolean;
  logout: () => void;
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_STORAGE_KEY = 'framecode_users';
const CURRENT_USER_STORAGE_KEY = 'framecode_current_user';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<Record<string, UserRecord>>(() => {
    try {
      const storedUsers = localStorage.getItem(USERS_STORAGE_KEY);
      return storedUsers ? JSON.parse(storedUsers) : {};
    } catch {
      return {};
    }
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
     try {
      const storedUser = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  const [isAuthModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
    }
  }, [currentUser]);

  const login = (email: string, pass: string): boolean => {
    // FIX: Explicitly cast values to UserRecord to avoid 'unknown' property access errors.
    const userRecord = (Object.values(users) as UserRecord[]).find(u => u.email === email);
    if (userRecord && userRecord.pass === pass) {
      // FIX: userRecord is now typed as UserRecord, allowing rest properties.
      const { pass: _, ...userToStore } = userRecord;
      setCurrentUser(userToStore);
      closeAuthModal();
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, pass: string): boolean => {
    // FIX: Explicitly cast values to UserRecord to check existing email.
    if ((Object.values(users) as UserRecord[]).some(u => u.email === email)) {
      return false; // User already exists
    }
    const uid = crypto.randomUUID();
    const newUser: UserRecord = { uid, name, email, pass };
    setUsers(prev => ({ ...prev, [uid]: newUser }));
    const { pass: _, ...userToStore } = newUser;
    setCurrentUser(userToStore);
    closeAuthModal();
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    window.location.hash = '#';
  };

  const openAuthModal = () => setAuthModalOpen(true);
  const closeAuthModal = () => setAuthModalOpen(false);

  const value = { currentUser, login, signup, logout, isAuthModalOpen, openAuthModal, closeAuthModal };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
