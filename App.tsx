
import React, { useState } from 'react';
import { ChefHat, Cake, Palette, MessageCircle, Heart, Menu, X, Sparkles, ArrowRight } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import ChatSommelier from './components/ChatSommelier';
import CakeDesigner from './components/CakeDesigner';
import RecipeExplorer from './components/RecipeExplorer';

type View = 'home' | 'sommelier' | 'designer' | 'recipes';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Hero onNavigate={setCurrentView} />;
      case 'sommelier':
        return <ChatSommelier />;
      case 'designer':
        return <CakeDesigner />;
      case 'recipes':
        return <RecipeExplorer />;
      default:
        return <Hero onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f9ff] text-slate-900 selection:bg-blue-100">
      <Header currentView={currentView} setView={setCurrentView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>

      <footer className="border-t border-blue-100 py-12 bg-white mt-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Cake className="w-6 h-6 text-blue-500" />
            <span className="serif text-xl font-bold text-blue-800">Crème de la Cake</span>
          </div>
          <p className="text-slate-500 text-sm">© 2024 Crème de la Cake. Crafted with AI and Love.</p>
          <div className="flex gap-6 text-slate-400">
            <a href="#" className="hover:text-blue-500 transition-colors">About</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
