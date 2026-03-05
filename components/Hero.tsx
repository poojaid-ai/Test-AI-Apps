
import React from 'react';
import { Sparkles, ArrowRight, Star } from 'lucide-react';

interface HeroProps {
  onNavigate: (view: any) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 items-center py-12 lg:py-24">
        <div className="relative z-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-8 border border-blue-100 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span>AI-Crafted Confections</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Where Art Meets <br />
            <span className="text-blue-500">Confectionery.</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Discover exquisite recipes with our AI Sommelier or visualize your own bespoke cake masterpieces in our AI Design Studio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button 
              onClick={() => onNavigate('designer')}
              className="px-8 py-4 bg-blue-500 text-white rounded-full font-bold text-lg hover:bg-blue-600 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2"
            >
              Start Designing <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => onNavigate('sommelier')}
              className="px-8 py-4 bg-white border-2 border-slate-100 text-slate-700 rounded-full font-bold text-lg hover:border-blue-200 hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
            >
              Chat with AI Chef
            </button>
          </div>
          
          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-60">
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-800">5k+</div>
              <div className="text-xs uppercase tracking-widest text-slate-500">Recipes</div>
            </div>
            <div className="w-px h-8 bg-slate-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-800">12k+</div>
              <div className="text-xs uppercase tracking-widest text-slate-500">Designs</div>
            </div>
            <div className="w-px h-8 bg-slate-200"></div>
            <div className="flex items-center gap-1 text-blue-500">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-200 to-sky-200 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
          <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2000&auto=format&fit=crop" 
              alt="Beautiful cake" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-white/50 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
              <p className="serif text-lg font-bold text-slate-800 mb-1">Velvet Raspberry Mousse</p>
              <p className="text-sm text-slate-500">Hand-decorated with gold leaf and edible petals.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
