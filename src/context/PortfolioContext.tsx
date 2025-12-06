import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { PortfolioData } from '../types';
import { portfolioData } from '../data/portfolioData';

interface PortfolioContextType {
  data: PortfolioData;
  activeSection: string;
  setActiveSection: (section: string) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};

interface PortfolioProviderProps {
  children: ReactNode;
}

export const PortfolioProvider = ({ children }: PortfolioProviderProps) => {
  const [data] = useState<PortfolioData>(portfolioData);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const value = {
    data,
    activeSection,
    setActiveSection,
    isMenuOpen,
    setIsMenuOpen,
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};
