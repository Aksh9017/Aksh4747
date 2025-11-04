
import React from 'react';
import type { TravelDeal } from '../types';
import { ArrowRightIcon } from './Icons';

interface ResultCardProps {
  deal: TravelDeal;
}

export const ResultCard: React.FC<ResultCardProps> = ({ deal }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="flex-shrink-0 flex items-center gap-4 w-full md:w-1/4">
          <img 
            className="h-10 w-10 rounded-full object-cover bg-slate-100" 
            src={`https://logo.clearbit.com/${deal.provider.toLowerCase().replace(/\s/g, '')}.com?size=40&greyscale=true`} 
            alt={`${deal.provider} logo`}
            onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${deal.provider}/40/40?grayscale` }}
          />
          <span className="font-semibold text-slate-800 text-lg">{deal.provider}</span>
        </div>
        <div className="flex-1 grid grid-cols-2 md:grid-cols-2 gap-4 text-sm text-slate-600 w-full md:w-auto">
          <div>
            <p className="font-medium text-slate-900">Duration</p>
            <p>{deal.duration}</p>
          </div>
          <div>
            <p className="font-medium text-slate-900">Details</p>
            <p>{deal.details}</p>
          </div>
        </div>
        <div className="w-full md:w-auto md:text-right mt-4 md:mt-0 flex flex-row md:flex-col items-center justify-between">
            <p className="text-2xl font-bold text-blue-600">
                ₹{deal.price.toLocaleString('en-IN')}
            </p>
            <a
                href={deal.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 mt-0 md:mt-1 border border-transparent text-sm font-medium rounded-md text-white bg-orange-500 hover:bg-orange-600 transition-colors"
            >
                Book Now <ArrowRightIcon className="ml-2 -mr-1 h-4 w-4" />
            </a>
        </div>
      </div>
    </div>
  );
};

export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-md p-6 animate-pulse">
        <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex items-center gap-4 w-full md:w-1/4">
                <div className="h-10 w-10 rounded-full bg-slate-200"></div>
                <div className="h-4 w-24 bg-slate-200 rounded"></div>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4 w-full md:w-auto">
                <div>
                    <div className="h-3 w-16 bg-slate-200 rounded mb-2"></div>
                    <div className="h-3 w-12 bg-slate-200 rounded"></div>
                </div>
                 <div>
                    <div className="h-3 w-16 bg-slate-200 rounded mb-2"></div>
                    <div className="h-3 w-20 bg-slate-200 rounded"></div>
                </div>
            </div>
             <div className="w-full md:w-auto md:text-right flex flex-row md:flex-col items-center justify-between gap-2">
                <div className="h-6 w-20 bg-slate-200 rounded"></div>
                <div className="h-9 w-28 bg-slate-200 rounded-md"></div>
             </div>
        </div>
    </div>
  );
};
