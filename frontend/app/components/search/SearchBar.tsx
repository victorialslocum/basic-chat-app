'use client';

import React, { useState } from 'react';
import { SearchQuery } from '../../lib/types';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface SearchBarProps {
  onSearch: (query: SearchQuery) => void;
  onClear?: () => void;
  loading?: boolean;
  hasQuery?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onClear, loading = false, hasQuery = false }) => {
  const [searchTerm, setSearchTerm] = useState('');
  // const [showFilters, setShowFilters] = useState(false);
  // const [filters, setFilters] = useState({
  //   dateFrom: '',
  //   dateTo: '',
  //   contentType: 'all' as 'message' | 'file' | 'all',
  // });

  const handleSearch = () => {
    if (!searchTerm.trim()) return;

    const query: SearchQuery = {
      query: searchTerm.trim(),
      // filters: showFilters ? {
      //   dateFrom: filters.dateFrom || undefined,
      //   dateTo: filters.dateTo || undefined,
      //   contentType: filters.contentType === 'all' ? undefined : filters.contentType,
      // } : undefined,
    };

    onSearch(query);
  };

  const handleClear = () => {
    setSearchTerm('');
    if (onClear) {
      onClear();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <Card className="mb-6">
      <div className="space-y-4">
        {/* Search Input */}
        <div className="flex gap-2">
          <div className="flex-1">
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search messages, files, and content..."
              leftIcon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              }
            />
          </div>
          <Button
            onClick={handleSearch}
            loading={loading}
            disabled={!searchTerm.trim()}
            className="btn-primary"
          >
            Search
          </Button>
          {hasQuery && (
            <Button
              onClick={handleClear}
              disabled={loading}
              className="btn-secondary"
            >
              Clear
            </Button>
          )}
        </div>

        {/* Filters Toggle
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {showFilters ? 'Hide' : 'Show'} Advanced Filters
          </button>
        </div>

        Advanced Filters 
        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
            <div>
              <label className="label">
                <span className="label-text text-sm font-medium">From Date</span>
              </label>
              <input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => setFilters(prev => ({ ...prev, dateFrom: e.target.value }))}
                className="input-base w-full"
              />
            </div>
            
            <div>
              <label className="label">
                <span className="label-text text-sm font-medium">To Date</span>
              </label>
              <input
                type="date"
                value={filters.dateTo}
                onChange={(e) => setFilters(prev => ({ ...prev, dateTo: e.target.value }))}
                className="input-base w-full"
              />
            </div>
            
            <div>
              <label className="label">
                <span className="label-text text-sm font-medium">Content Type</span>
              </label>
              <select
                value={filters.contentType}
                onChange={(e) => setFilters(prev => ({ 
                  ...prev, 
                  contentType: e.target.value as 'message' | 'file' | 'all' 
                }))}
                className="input-base w-full"
              >
                <option value="all">All Content</option>
                <option value="message">Messages Only</option>
                <option value="file">Files Only</option>
              </select>
            </div>
          </div>
        )} */}
      </div>
    </Card>
  );
};

export default SearchBar;
