
import React from 'react';
import type { TravelDeal } from '../types';
import { ResultCard, SkeletonCard } from './ResultCard';

interface ResultsListProps {
  deals: TravelDeal[];
  isLoading: boolean;
  hasSearched: boolean;
}

export const ResultsList: React.FC<ResultsListProps> = ({ deals, isLoading, hasSearched }) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Searching for the best deals...</h2>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <div className="text-center py-16">
          <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 className="mt-2 text-sm font-semibold text-gray-900">Ready to travel?</h3>
          <p className="mt-1 text-sm text-gray-500">Use the form above to find your perfect trip.</p>
      </div>
    )
  }

  if (deals.length === 0) {
    return (
      <div className="text-center py-16">
         <svg className="mx-auto h-12 w-12 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" />
        </svg>

        <h3 className="mt-2 text-sm font-semibold text-gray-900">No deals found</h3>
        <p className="mt-1 text-sm text-gray-500">We couldn't find any deals for your search. Try different locations or dates.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
       <h2 className="text-2xl font-bold text-slate-800">Your Search Results</h2>
      {deals.map((deal, index) => (
        <ResultCard key={`${deal.provider}-${index}`} deal={deal} />
      ))}
    </div>
  );
};
