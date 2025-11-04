import React, { useState } from 'react';
import { TRANSPORT_TYPES, INDIAN_CITIES } from '../constants';
import { TransportType } from '../types';
import type { SearchQuery } from '../types';

interface SearchFormProps {
  onSearch: (query: SearchQuery) => void;
  isLoading: boolean;
}

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const [selectedType, setSelectedType] = useState<TransportType>(TransportType.Flight);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (from && to && date) {
      onSearch({ type: selectedType, from, to, date });
    }
  };

  return (
    <div className="mt-8 md:mt-12 bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-2xl max-w-4xl mx-auto">
      <div className="flex justify-center border-b border-slate-200">
        {TRANSPORT_TYPES.map((type) => (
          <button
            key={type.value}
            onClick={() => setSelectedType(type.value)}
            className={`flex items-center px-4 py-3 text-sm font-semibold transition-colors duration-200 focus:outline-none -mb-px
              ${selectedType === type.value
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-slate-500 hover:text-blue-600'
              }`}
          >
            {type.icon}
            {type.label}
          </button>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <datalist id="cities-list">
          {INDIAN_CITIES.map(city => <option key={city} value={city} />)}
        </datalist>
        <div className="md:col-span-1">
          <label htmlFor="from" className="block text-sm font-medium text-slate-700">From</label>
          <input
            type="text"
            id="from"
            list="cities-list"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="e.g., Mumbai"
            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            required
          />
        </div>
        <div className="md:col-span-1">
          <label htmlFor="to" className="block text-sm font-medium text-slate-700">To</label>
          <input
            type="text"
            id="to"
            list="cities-list"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="e.g., Delhi"
            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            required
          />
        </div>
        <div className="md:col-span-1">
          <label htmlFor="date" className="block text-sm font-medium text-slate-700">Date</label>
          <input
            type="date"
            id="date"
            value={date}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            required
          />
        </div>
        <div className="md:col-span-1">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-10 flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : 'Search'}
          </button>
        </div>
      </form>
    </div>
  );
};
