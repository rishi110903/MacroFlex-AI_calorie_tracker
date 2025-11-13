import React from 'react';
import Logo from './Logo';

interface SplashScreenProps {
  isExiting: boolean;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ isExiting }) => {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-950 transition-opacity duration-500 ease-in-out ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden={isExiting}
    >
      <div className="animate-logo-entry">
        <Logo />
      </div>
    </div>
  );
};

export default SplashScreen;
