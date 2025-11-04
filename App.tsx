
import React, { useState } from 'react';
import { Header } from './components/Header';
import { SearchForm } from './components/SearchForm';
import { ResultsList } from './components/ResultsList';
import type { SearchQuery, TravelDeal } from './types';
import { fetchTravelDeals } from './services/geminiService';

const App: React.FC = () => {
  const [deals, setDeals] = useState<TravelDeal[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const handleSearch = async (query: SearchQuery) => {
    setIsLoading(true);
    setError(null);
    setDeals([]);
    setHasSearched(true);
    try {
      const results = await fetchTravelDeals(query);
      setDeals(results);
    } catch (err) {
      setError('Sorry, we hit a snag. Could not fetch travel deals. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="relative isolate min-h-[50vh] md:min-h-[45vh] lg:min-h-[40vh] bg-cover bg-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')]">
        <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-sm"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Header />
          <main className="pt-12 md:pt-16">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center tracking-tight">
              Find Your Next Journey
            </h1>
            <p className="mt-4 text-lg text-blue-100 text-center max-w-2xl mx-auto">
              Compare prices across top platforms and book your tickets at the best price.
            </p>
            <SearchForm onSearch={handleSearch} isLoading={isLoading} />
          </main>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {error && <p className="text-center text-red-500 font-semibold">{error}</p>}
        <ResultsList deals={deals} isLoading={isLoading} hasSearched={hasSearched} />
      </div>
      <footer className="text-center py-6 text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} YatraGo. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
