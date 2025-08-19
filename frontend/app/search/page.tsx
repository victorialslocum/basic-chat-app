'use client';

import React, { useState, useEffect } from 'react';
import { SearchQuery, SearchResult } from '../lib/types';
import { searchApi, DEFAULT_PAGE_SIZE } from '../lib/api';
import SearchBar from '../components/search/SearchBar';
import SearchResults from '../components/search/SearchResults';

export default function SearchPage() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentQuery, setCurrentQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllData, setShowAllData] = useState(false);

  // Load all data on component mount
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async (page: number = 1) => {
    setLoading(true);
    try {
      const response = await searchApi.getAllData(DEFAULT_PAGE_SIZE, page);
      if (response.success && response.data) {
        setResults(response.data);
        setCurrentPage(page);
        setShowAllData(true);

      } else {
        console.error('Failed to load data:', response.error);
        setResults([]);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: SearchQuery) => {
    setLoading(true);
    setCurrentQuery(query.query);
    setShowAllData(false);
    
    try {
      const response = await searchApi.search(query);
      if (response.success && response.data) {
        setResults(response.data);
      } else {
        console.error('Search failed:', response.error);
        setResults([]);
      }
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setCurrentQuery('');
    setShowAllData(false);
    loadAllData(1);
  };

  const handlePageChange = (page: number) => {
    loadAllData(page);
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Search
          </h1>
          <p className="text-muted-foreground">
            Find messages, files, and content across your conversations
          </p>
        </div>

        <SearchBar 
          onSearch={handleSearch} 
          onClear={handleClear}
          loading={loading} 
          hasQuery={!!currentQuery}
        />
        <SearchResults 
          results={results} 
          loading={loading} 
          query={currentQuery}
          showAllData={showAllData}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
