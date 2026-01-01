import React, { useState, useContext, createContext, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type DropdownContextType = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const DropdownContext = createContext<DropdownContextType | undefined>(undefined);

const useDropdown = () => {
  const context = useContext(DropdownContext);
  if (!context) {
    throw new Error('useDropdown must be used within a DropdownProvider');
  }
  return context;
};

export const DropdownMenu: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <DropdownContext.Provider value={{ isOpen, setIsOpen }}>
      <div className="relative">{children}</div>
    </DropdownContext.Provider>
  );
};

export const DropdownMenuTrigger: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { setIsOpen } = useDropdown();
  return <div onClick={() => setIsOpen(prev => !prev)}>{children}</div>;
};

export const DropdownMenuContent: React.FC<{ children: ReactNode, align?: 'end' | 'start' }> = ({ children, align = 'start' }) => {
  const { isOpen } = useDropdown();
  if (!isOpen) return null;

  const alignmentClass = align === 'end' ? 'right-0' : 'left-0';

  return (
    <div
      className={`absolute ${alignmentClass} mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5`}
    >
      {children}
    </div>
  );
};

export const DropdownMenuItem: React.FC<{ children: ReactNode, onClick?: () => void, className?: string }> = ({ children, onClick, className }) => {
    const { setIsOpen } = useDropdown();
    const handleClick = () => {
        onClick?.();
        setIsOpen(false);
    }
  return (
    <div
      onClick={handleClick}
      className={`flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 ${className}`}
    >
      {children}
    </div>
  );
};