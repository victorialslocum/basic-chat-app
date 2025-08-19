'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { SearchResult } from '../../lib/types';
import Card from '../ui/Card';
import { HiChatBubbleLeftRight, HiDocument } from 'react-icons/hi2';

interface SearchResultCardProps {
  result: SearchResult;
}

const SearchResultCard: React.FC<SearchResultCardProps> = ({ 
  result
}) => {
  const router = useRouter();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString([], {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getResultIcon = (type: string) => {
    if (type.toLowerCase().includes('message') || type.toLowerCase().includes('chat')) {
      return <HiChatBubbleLeftRight className="w-6 h-6" />;
    }
    return <HiDocument className="w-6 h-6" />;
  };

  const getResultColor = (type: string) => {
    if (type.toLowerCase().includes('message') || type.toLowerCase().includes('chat')) {
      return 'text-primary';
    }
    return 'text-accent';
  };

  const getTypeLabel = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).replace(/_/g, ' ');
  };

  const handleCardClick = () => {
    router.push(`/object/${result.id}`);
  };

  return (
    <div onClick={handleCardClick} className="cursor-pointer">
      <Card className="hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <div className={`${getResultColor(result.contract_type)}`}>
          {getResultIcon(result.contract_type)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-sm font-medium ${getResultColor(result.contract_type)}`}>
              {getTypeLabel(result.contract_type)}
            </span>
            {result.contract_type && (
              <span className="text-sm font-medium text-foreground">
                {result.contract_type}
              </span>
            )}
            <span className="text-xs text-muted-foreground">
              {formatDate(result.date)}
            </span>
          </div>
          <p className="text-sm text-foreground line-clamp-2">
            {result.contract_text}
          </p>
          <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
            {result.author && (
              <span>
                Author: {result.author}
              </span>
            )}
            {result.doc_id && (
              <span>
                Doc ID: {result.doc_id}
              </span>
            )}
          </div>
        </div>
      </div>
      </Card>
    </div>
  );
};

export default SearchResultCard;
