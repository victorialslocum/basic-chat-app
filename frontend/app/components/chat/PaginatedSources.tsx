'use client';

import React, { useState } from 'react';
import { SearchResult } from '../../lib/types';
import SearchResultCard from '../search/SearchResultCard';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';

interface PaginatedSourcesProps {
  sources: SearchResult[];
  messageId: string;
}

const PaginatedSources: React.FC<PaginatedSourcesProps> = ({ sources, messageId }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(sources.length / itemsPerPage);

  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSources = sources.slice(startIndex, endIndex);

  const goToPreviousPage = () => {
    setCurrentPage(prev => Math.max(0, prev - 1));
  };

  const goToNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages - 1, prev + 1));
  };

  if (sources.length === 0) return null;

  return (
    <div className="mt-3 space-y-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Sources ({sources.length} total)</span>
        {totalPages > 1 && (
          <span>Page {currentPage + 1} of {totalPages}</span>
        )}
      </div>
      
      <div className="space-y-2">
        {currentSources.map((source, index) => {
          const uniqueKey = `${messageId}-source-${source.doc_id}-${startIndex + index}`;
          return (
            <div key={uniqueKey} className="max-w-full">
              <SearchResultCard result={source} />
            </div>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2">
          <button
            onClick={goToPreviousPage}
            disabled={currentPage === 0}
            className="p-1 rounded-md hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <HiChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="flex space-x-1">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentPage ? 'bg-primary' : 'bg-muted hover:bg-muted-foreground'
                }`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>
          
          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages - 1}
            className="p-1 rounded-md hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            <HiChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default PaginatedSources;
