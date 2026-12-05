'use client';

import React, { createContext, useContext, useState } from 'react';

interface UIContextValue {
  leadPopupOpen: boolean;
  openLeadPopup: (defaultDestination?: string) => void;
  closeLeadPopup: () => void;
  defaultDestination: string;
}

const UIContext = createContext<UIContextValue | undefined>(undefined);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [leadPopupOpen, setLeadPopupOpen] = useState(false);
  const [defaultDestination, setDefaultDestination] = useState('');

  const openLeadPopup = (dest = '') => {
    setDefaultDestination(dest);
    setLeadPopupOpen(true);
  };

  const closeLeadPopup = () => setLeadPopupOpen(false);

  return (
    <UIContext.Provider
      value={{ leadPopupOpen, openLeadPopup, closeLeadPopup, defaultDestination }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
}
