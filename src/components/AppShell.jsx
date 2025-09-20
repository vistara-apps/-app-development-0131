import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Brain, Menu } from 'lucide-react';

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-bg">
      <header className="bg-surface shadow-card sticky top-0 z-50">
        <div className="container-fluid">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text-primary">MindMeld Connect</h1>
                <p className="text-xs text-text-secondary">Find your perfect therapist</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block">
                <ConnectButton />
              </div>
              <button className="sm:hidden p-2 text-text-secondary hover:text-text-primary">
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="container-fluid py-8">
        {children}
      </main>
    </div>
  );
};

export default AppShell;