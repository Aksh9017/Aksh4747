
import React from 'react';
import { PlaneIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="py-6">
      <nav className="flex items-center justify-center">
        <a href="/" className="flex items-center space-x-2">
          <PlaneIcon className="w-8 h-8 text-white" />
          <span className="text-2xl font-bold text-white tracking-wider">YatraGo</span>
        </a>
      </nav>
    </header>
  );
};
