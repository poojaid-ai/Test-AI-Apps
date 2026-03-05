
import React, { useState } from 'react';
import { Palette, Sparkles, Download, Share2, Loader2, Camera, Trash2 } from 'lucide-react';
import { visualizeCake } from '../geminiService';
import { GeneratedImage } from '../types';

const PRESETS = [
  "A 3-tier minimalist wedding cake with eucalyptus leaves and raw concrete texture frosting",
  "A galaxy themed birthday cake with deep purples and edible stardust",
  "A rustic semi-naked carrot cake topped with fresh figs and honey drizzle",
  "A children's ocean-themed cake with coral frosting and sugar-glass waves"
];

const CakeDesigner: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    try {
      const url = await visualizeCake(prompt);
      const newImage: GeneratedImage = {
        url,
        prompt,
        timestamp: Date.now()
      };
      setCurrentImage(newImage);
      setHistory(prev => [newImage, ...prev].slice(0, 10));
    } catch (error) {
      alert("Failed to generate your masterpiece. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePreset = (p: string) => {
    setPrompt(p);
  };

  return (
    <div className="space-y-12 max-w-6xl mx-auto animate-fade-in">
      <div className="text-center">
        <h2 className="text-4xl font-bold mb-4">Visual Design Studio</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Transform your imagination into a visual masterpiece. Describe your dream cake and our AI will render a high-fidelity concept for your baker.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-blue-100 shadow-xl shadow-blue-50">
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
              Your Vision
            </label>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe tiers, colors, decorations, textures..."
              className="w-full h-32 px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-200 transition-all resize-none mb-4"
              disabled={isGenerating}
            />
            
            <div className="space-y-3 mb-6">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Inspiration</span>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((p, i) => (
                  <button 
                    key={i}
                    onClick={() => handlePreset(p)}
                    className="text-[10px] bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors"
                  >
                    {p.substring(0, 30)}...
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className="w-full py-4 bg-blue-500 text-white rounded-2xl font-bold text-lg hover:bg-blue-600 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Rendering Masterpiece...
                </>
              ) : (
                <>
                  <Palette className="w-5 h-5" />
                  Generate Concept
                </>
              )}
            </button>
          </div>

          <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100/50">
            <h3 className="serif text-lg font-bold text-blue-800 mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5" /> Design Tips
            </h3>
            <ul className="space-y-2 text-sm text-blue-700/80">
              <li>• Mention lighting (e.g., "Golden hour", "Studio lights")</li>
              <li>• Specify textures (e.g., "Marble finish", "Ruffled buttercream")</li>
              <li>• Add background details (e.g., "On a vintage glass stand")</li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="relative aspect-square bg-slate-100 rounded-[2rem] overflow-hidden shadow-inner flex items-center justify-center border-4 border-white group">
            {currentImage ? (
              <>
                <img 
                  src={currentImage.url} 
                  alt="Generated cake" 
                  className="w-full h-full object-cover animate-fade-in"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="p-3 bg-white/90 backdrop-blur shadow-lg rounded-xl hover:bg-blue-50 transition-colors">
                    <Download className="w-5 h-5 text-blue-600" />
                  </button>
                  <button className="p-3 bg-white/90 backdrop-blur shadow-lg rounded-xl hover:bg-blue-50 transition-colors">
                    <Share2 className="w-5 h-5 text-blue-600" />
                  </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-sm line-clamp-2">{currentImage.prompt}</p>
                </div>
              </>
            ) : (
              <div className="text-center px-12">
                <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mx-auto mb-6">
                  <Camera className="w-10 h-10 text-blue-200" />
                </div>
                <p className="serif text-xl font-bold text-slate-400">Your vision will appear here</p>
                <p className="text-slate-400 mt-2">Enter a description to start the magic</p>
              </div>
            )}
            {isGenerating && (
              <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center">
                  <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
                  <p className="serif text-2xl font-bold text-blue-600">Perfecting the frosting...</p>
                </div>
              </div>
            )}
          </div>

          {history.length > 0 && (
            <div className="mt-8">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Gallery History</h3>
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {history.map((item, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setCurrentImage(item)}
                    className={`flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-4 transition-all ${
                      currentImage?.timestamp === item.timestamp ? 'border-blue-500 scale-105' : 'border-white hover:border-blue-200'
                    }`}
                  >
                    <img src={item.url} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CakeDesigner;
