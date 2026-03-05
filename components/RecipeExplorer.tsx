
import React, { useState } from 'react';
import { Search, ChefHat, Clock, Layers, Star, Sparkles, Loader2, ArrowLeft, Heart } from 'lucide-react';
import { generateRecipe } from '../geminiService';
import { Recipe } from '../types';

const RecipeExplorer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [featuredRecipes] = useState<Partial<Recipe>[]>([
    { id: '1', name: 'Lavender Lemon Dream', description: 'A delicate sponge infused with organic lavender and tart lemon curd.', difficulty: 'Intermediate', prepTime: '45 mins' },
    { id: '2', name: 'Midnight Chocolate Truffle', description: 'Deep dark chocolate layers with silk smooth ganache.', difficulty: 'Advanced', prepTime: '1.5 hrs' },
    { id: '3', name: 'Matcha White Chocolate', description: 'Earthyt matcha balanced by creamy white chocolate frosting.', difficulty: 'Easy', prepTime: '30 mins' }
  ]);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    try {
      const recipe = await generateRecipe(query);
      setSelectedRecipe(recipe);
    } catch (error) {
      alert("Our pantry is empty! Please try another recipe search.");
    } finally {
      setIsSearching(false);
    }
  };

  if (selectedRecipe) {
    return (
      <div className="max-w-4xl mx-auto animate-fade-in pb-20">
        <button 
          onClick={() => setSelectedRecipe(null)}
          className="flex items-center gap-2 text-blue-500 font-semibold mb-8 hover:translate-x-[-4px] transition-transform"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Vault
        </button>

        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-blue-50">
          <div className="bg-blue-500 p-12 text-white relative">
            <div className="absolute top-8 right-8 flex gap-2">
              <button className="p-3 bg-white/20 backdrop-blur rounded-full hover:bg-white/30 transition-colors">
                <Heart className="w-6 h-6" />
              </button>
              <button className="p-3 bg-white/20 backdrop-blur rounded-full hover:bg-white/30 transition-colors">
                <Star className="w-6 h-6" />
              </button>
            </div>
            <h2 className="text-5xl font-bold mb-4 leading-tight">{selectedRecipe.name}</h2>
            <p className="text-blue-100 text-xl max-w-2xl">{selectedRecipe.description}</p>
            
            <div className="flex flex-wrap gap-6 mt-10">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl backdrop-blur">
                <Clock className="w-5 h-5" />
                <span>{selectedRecipe.prepTime}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl backdrop-blur">
                <Layers className="w-5 h-5" />
                <span>{selectedRecipe.difficulty}</span>
              </div>
              {selectedRecipe.flavorProfile?.map((f, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl backdrop-blur">
                  <Sparkles className="w-4 h-4" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-12 grid md:grid-cols-5 gap-12">
            <div className="md:col-span-2">
              <h3 className="serif text-2xl font-bold mb-6 flex items-center gap-3 text-slate-800">
                Ingredients
              </h3>
              <ul className="space-y-4">
                {selectedRecipe.ingredients.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="md:col-span-3">
              <h3 className="serif text-2xl font-bold mb-6 flex items-center gap-3 text-slate-800">
                Instructions
              </h3>
              <div className="space-y-8">
                {selectedRecipe.steps.map((step, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center font-bold text-lg border border-blue-100">
                      {i + 1}
                    </div>
                    <p className="text-slate-600 leading-relaxed pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-fade-in">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">The Recipe Vault</h2>
        <p className="text-slate-600 mb-8">
          Search thousands of curated recipes or let our AI dream up something completely unique based on your cravings.
        </p>
        
        <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
          <div className="absolute inset-y-0 left-6 flex items-center text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <input 
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try 'A vegan pistachio cake with rosewater'..."
            className="w-full pl-16 pr-32 py-5 bg-white border border-blue-100 rounded-3xl shadow-xl shadow-blue-50 focus:ring-4 focus:ring-blue-100 transition-all text-lg"
          />
          <button 
            type="submit"
            disabled={isSearching || !query.trim()}
            className="absolute right-3 top-2 bottom-2 bg-blue-500 text-white px-8 rounded-2xl font-bold hover:bg-blue-600 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : "Discover"}
          </button>
        </form>
      </div>

      <div>
        <h3 className="serif text-2xl font-bold mb-8 flex items-center gap-3">
          <Star className="w-6 h-6 text-blue-400 fill-current" />
          Featured Creations
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredRecipes.map((recipe) => (
            <div 
              key={recipe.id}
              className="group bg-white p-8 rounded-[2rem] border border-blue-50 shadow-lg hover:shadow-2xl hover:border-blue-200 transition-all cursor-pointer"
              onClick={() => {
                setQuery(recipe.name || '');
                handleSearch();
              }}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-blue-50 rounded-2xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <ChefHat className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <Clock className="w-3 h-3" /> {recipe.prepTime}
                </div>
              </div>
              <h4 className="serif text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors">{recipe.name}</h4>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed line-clamp-2">{recipe.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 bg-slate-50 text-slate-400 rounded-full uppercase tracking-widest">
                  {recipe.difficulty}
                </span>
                <button className="text-blue-500 font-bold flex items-center gap-1 text-sm">
                  View Recipe <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecipeExplorer;
