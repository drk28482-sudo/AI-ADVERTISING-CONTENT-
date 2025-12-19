import React, { useState } from 'react';
import { AdRequest, GeneratedAd } from './types';
import { DEFAULT_FORM_VALUES } from './constants';
import { generateAdCopies } from './services/geminiService';
import { InputForm } from './components/InputForm';
import { AdCard } from './components/AdCard';
import { Megaphone, LayoutTemplate } from 'lucide-react';

const App: React.FC = () => {
  const [formData, setFormData] = useState<AdRequest>(DEFAULT_FORM_VALUES);
  const [generatedAds, setGeneratedAds] = useState<GeneratedAd[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (field: keyof AdRequest, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedAds([]);
    
    try {
      const ads = await generateAdCopies(formData);
      setGeneratedAds(ads);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Megaphone className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              AdCraft AI
            </h1>
          </div>
          <div className="text-sm text-slate-500 font-medium hidden sm:block">
            Pro Marketing Copy Generator
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input Form */}
          <div className="lg:col-span-4 xl:col-span-3 h-fit sticky top-24">
            <InputForm 
              formData={formData} 
              onChange={handleInputChange} 
              onSubmit={handleGenerate}
              isLoading={isLoading}
            />
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-8 xl:col-span-9">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl mb-6">
                <p className="font-medium">Error</p>
                <p>{error}</p>
              </div>
            )}

            {!isLoading && generatedAds.length === 0 && !error && (
              <div className="h-[600px] flex flex-col items-center justify-center text-center text-slate-400 bg-white rounded-2xl border border-dashed border-slate-300">
                <div className="bg-slate-50 p-6 rounded-full mb-4">
                  <LayoutTemplate className="w-12 h-12 text-slate-300" />
                </div>
                <h3 className="text-lg font-medium text-slate-600 mb-2">Ready to Create?</h3>
                <p className="max-w-md mx-auto">
                  Fill in the campaign details on the left and hit "Generate Ad Copy" to see AI-powered variations tailored to your brand.
                </p>
              </div>
            )}

            {/* Grid of Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {generatedAds.map((ad, index) => (
                <AdCard key={index} ad={ad} index={index} />
              ))}
            </div>
            
            {/* Loading Skeleton Mockup */}
            {isLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 animate-pulse">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl h-96 p-6 border border-slate-200 flex flex-col gap-4">
                    <div className="h-4 bg-slate-200 rounded w-1/3 mb-4"></div>
                    <div className="h-6 bg-slate-200 rounded w-3/4"></div>
                    <div className="space-y-2 flex-grow">
                      <div className="h-3 bg-slate-100 rounded"></div>
                      <div className="h-3 bg-slate-100 rounded"></div>
                      <div className="h-3 bg-slate-100 rounded w-5/6"></div>
                    </div>
                    <div className="h-10 bg-indigo-50 rounded-lg"></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;