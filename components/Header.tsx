
import React from 'react';
import { Cake, MessageCircle, Palette, ChefHat } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  setView: (view: any) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <button 
          onClick={() => setView('home')}
          className="flex items-center gap-2 group"
        >
          <div className="bg-blue-500 p-2 rounded-xl group-hover:scale-110 transition-transform">
            <Cake className="w-6 h-6 text-white" />
          </div>
          <span className="serif text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
            Crème de la Cake
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          <NavItem 
            active={currentView === 'sommelier'} 
            onClick={() => setView('sommelier')}
            icon={<MessageCircle className="w-4 h-4" />}
            label="Sommelier" 
          />
          <NavItem 
            active={currentView === 'designer'} 
            onClick={() => setView('designer')}
            icon={<Palette className="w-4 h-4" />}
            label="Cake Designer" 
          />
          <NavItem 
            active={currentView === 'recipes'} 
            onClick={() => setView('recipes')}
            icon={<ChefHat className="w-4 h-4" />}
            label="Recipe Vault" 
          />
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm font-medium text-slate-600 hover:text-blue-500">Sign In</button>
          <button className="bg-blue-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-600 transition-all shadow-lg shadow-blue-200">
            Order Custom
          </button>
        </div>
      </div>
    </header>
  );
};

const NavItem: React.FC<{ active: boolean; onClick: () => void; label: string; icon: React.ReactNode }> = ({ active, onClick, label, icon }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
      active 
        ? 'bg-blue-50 text-blue-600' 
        : 'text-slate-600 hover:bg-slate-50 hover:text-blue-500'
    }`}
  >
    {icon}
    {label}
  </button>
);

export default Header;
