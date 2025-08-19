'use client';

import React from 'react';
import { SearchResult } from '../../lib/types';
import { DEFAULT_PAGE_SIZE } from '../../lib/api';
import { HiMagnifyingGlass } from 'react-icons/hi2';
import Button from '../ui/Button';
import SearchResultCard from './SearchResultCard';

interface SearchResultsProps {
  results: SearchResult[];
  loading?: boolean;
  query?: string;
  showAllData?: boolean;
  currentPage?: number;
  onPageChange?: (page: number) => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({ 
  results, 
  loading = false, 
  query,
  showAllData = false,
  currentPage = 1,
  onPageChange
}) => {


  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!query && !showAllData) {
    return (
      <div className="text-center py-12">
        <div className="flex justify-center mb-4">
          <HiMagnifyingGlass className="w-16 h-16 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Start Searching
        </h3>
        <p className="text-muted-foreground">
          Enter a search term to find messages and files
        </p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="flex justify-center mb-4">
          <HiMagnifyingGlass className="w-16 h-16 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">
          {query ? 'No results found' : 'No data available'}
        </h3>
        <p className="text-muted-foreground">
          {query ? 'Try adjusting your search terms or filters' : 'There are no items to display'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          {query ? `Search Results (${results.length})` : `All Data`}
        </h3>
        {query && (
          <span className="text-sm text-muted-foreground">
            for "{query}"
          </span>
        )}
        {showAllData && (
          <span className="text-sm text-muted-foreground">
            Page {currentPage}
          </span>
        )}
      </div>

      <div className="space-y-3">
        {results.map((result) => (
          <SearchResultCard 
            key={result.doc_id} 
            result={result}
          />
        ))}
      </div>

      {/* Pagination */}
      {showAllData && onPageChange && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <Button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            className="btn-secondary"
            size="sm"
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {currentPage}
          </span>
          <Button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={results.length < DEFAULT_PAGE_SIZE} // Disable if we got fewer than page size
            className="btn-secondary"
            size="sm"
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
