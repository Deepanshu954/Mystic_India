import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as account from '@/lib/account';
import type { AccountResult, Trip, TripPlan, User } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  logIn: (email: string) => AccountResult;
  signUp: (name: string, email: string) => AccountResult;
  logOut: () => void;
  updateProfile: (changes: Partial<Omit<User, 'id'>>) => void;
  toggleSavedState: (stateId: string) => void;
  saveTrip: (trip: Omit<Trip, 'id'> & Pick<TripPlan, 'id'>) => void;
  deleteTrip: (tripId: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(account.currentUser);

  // Logging in or out in one tab also changes the others.
  useEffect(() => {
    const refresh = () => setUser(account.currentUser());
    window.addEventListener('storage', refresh);
    return () => window.removeEventListener('storage', refresh);
  }, []);

  const enter = useCallback((result: AccountResult) => {
    if (result.success) {
      setUser(result.user);
    }
    return result;
  }, []);

  const change = useCallback((update: (user: User) => User) => {
    const current = account.currentUser();
    if (current) {
      setUser(update(current));
    }
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      isAuthenticated: user !== null,
      logIn: (email) => enter(account.logIn(email)),
      signUp: (name, email) => enter(account.signUp(name, email)),
      logOut: () => {
        account.logOut();
        setUser(null);
      },
      updateProfile: (changes) => change((current) => account.updateProfile(current, changes)),
      toggleSavedState: (stateId) => change((current) => account.toggleSavedState(current, stateId)),
      saveTrip: (trip) => change((current) => account.saveTrip(current, trip)),
      deleteTrip: (tripId) => change((current) => account.deleteTrip(current, tripId)),
    }),
    [user, enter, change],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
