import React, { useState, useRef, useEffect } from 'react';
import { Scissors, User, Settings, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  user: { name: string; email: string; avatar: string };
  onOpenProfile: () => void;
  onOpenSettings: () => void;
  onLogout: () => void;
}

export function Header({ user, onOpenProfile, onOpenSettings, onLogout }: HeaderProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuClick = (action: 'profile' | 'settings' | 'logout') => {
    setIsProfileOpen(false);
    if (action === 'profile') onOpenProfile();
    if (action === 'settings') onOpenSettings();
    if (action === 'logout') onLogout();
  };

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500">
            <Scissors className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-slate-50">FabricCode Manager</span>
        </div>
        
        <div className="relative flex items-center gap-4" ref={dropdownRef}>
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 overflow-hidden flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-950 transition-transform hover:scale-105 active:scale-95"
            aria-expanded={isProfileOpen}
            aria-haspopup="true"
          >
            <img src={user.avatar} alt="User Avatar" className="h-full w-full object-cover" />
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-11 mt-1 w-48 rounded-md border border-slate-800 bg-slate-900 py-1 shadow-lg shadow-black/50 ring-1 ring-white/5"
              >
                <div className="px-4 py-3 border-b border-slate-800/50">
                  <p className="text-sm font-medium text-slate-100">{user.name}</p>
                  <p className="text-xs text-slate-400 truncate">{user.email}</p>
                </div>
                <div className="py-1">
                  <button onClick={() => handleMenuClick('profile')} className="flex w-full items-center px-4 py-2 text-sm text-slate-300 hover:bg-slate-800/50 hover:text-slate-100 transition-colors">
                    <User className="mr-2 h-4 w-4 text-slate-400" /> Profile
                  </button>
                  <button onClick={() => handleMenuClick('settings')} className="flex w-full items-center px-4 py-2 text-sm text-slate-300 hover:bg-slate-800/50 hover:text-slate-100 transition-colors">
                    <Settings className="mr-2 h-4 w-4 text-slate-400" /> Settings
                  </button>
                </div>
                <div className="border-t border-slate-800/50 py-1">
                  <button onClick={() => handleMenuClick('logout')} className="flex w-full items-center px-4 py-2 text-sm text-red-400 hover:bg-red-950/30 hover:text-red-300 transition-colors">
                    <LogOut className="mr-2 h-4 w-4" /> Log out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
