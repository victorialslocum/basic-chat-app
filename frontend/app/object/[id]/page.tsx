'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { searchApi } from '../../lib/api';
import { ApiResponse, SearchResult } from '../../lib/types';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { HiArrowLeft, HiChatBubbleLeftRight, HiDocument, HiCalendar, HiUser, HiChatBubbleOvalLeft } from 'react-icons/hi2';

const ObjectDetailPage: React.FC = () => {
  const params = useParams();
  const router = useRouter();
  const [object, setObject] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const id = params.id as string;

  useEffect(() => {
    const fetchObject = async () => {
      try {
        setLoading(true);
        const response: ApiResponse<SearchResult> = await searchApi.getObject(id);

  
        
        if (response.success && response.data) {
          setObject(response.data);
          
        } else {
          setError(response.error || 'Failed to fetch object');
        }
      } catch (err) {
        setError('An error occurred while fetching the object');
        console.error('Error fetching object:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchObject();
    }
  }, [id]);

  console.log(object);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString([], {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getObjectIcon = (type: string) => {
    if (type.toLowerCase().includes('message') || type.toLowerCase().includes('chat')) {
      return <HiChatBubbleLeftRight className="w-8 h-8" />;
    }
    return <HiDocument className="w-8 h-8" />;
  };

  const getObjectColor = (type: string) => {
    if (type.toLowerCase().includes('message') || type.toLowerCase().includes('chat')) {
      return 'text-primary';
    }
    return 'text-accent';
  };

  const getTypeLabel = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).replace(/_/g, ' ');
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-foreground mb-4">Error</h1>
          <p className="text-muted-foreground mb-6">{error}</p>
          <Button onClick={() => router.back()} className="btn-secondary">
            <HiArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  if (!object) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-foreground mb-4">Object Not Found</h1>
          <p className="text-muted-foreground mb-6">The requested object could not be found.</p>
          <Button onClick={() => router.back()} className="btn-secondary">
            <HiArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button 
          onClick={() => router.back()} 
          className="btn-secondary mb-4"
        >
          <HiArrowLeft className="w-4 h-4 mr-2" />
          Back to Search
        </Button>
      </div>

      <Card className="p-6">
        <div className="flex items-start gap-4 mb-6">
          <div className={`${getObjectColor(object.contract_type || 'document')}`}>
            {getObjectIcon(object.contract_type || 'document')}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              {object.contract_type ? `Contract: ${object.contract_type}` : 'Document'}
            </h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              {object.date && (
                <div className="flex items-center gap-1">
                  <HiCalendar className="w-4 h-4" />
                  {formatDate(object.date)}
                </div>
              )}
              {object.author && (
                <div className="flex items-center gap-1">
                  <HiUser className="w-4 h-4" />
                  {object.author}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Contract Type */}
          {object.contract_type && (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Contract Type</h3>
              <p className="text-foreground">{object.contract_type}</p>
            </div>
          )}

          {/* Contract Text */}
          {object.contract_text && (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Contract Text</h3>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-foreground whitespace-pre-wrap">{object.contract_text}</p>
              </div>
            </div>
          )}          
        </div>
      </Card>
    </div>
  );
};

export default ObjectDetailPage;
