'use client';

import React from 'react';
import { UploadedFile } from '../../lib/types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { 
  HiClock, 
  HiCog, 
  HiCheckCircle, 
  HiExclamationTriangle,
  HiDocument,
  HiPhoto,
  HiVideoCamera,
  HiMusicalNote,
  HiDocumentText,
  HiTableCells,
  HiPresentationChartLine,
  HiArchiveBox
} from 'react-icons/hi2';

interface UploadProgressProps {
  files: UploadedFile[];
  onDeleteFile?: (fileId: string) => void;
}

const UploadProgress: React.FC<UploadProgressProps> = ({ files, onDeleteFile }) => {
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString([], {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusIcon = (status: UploadedFile['status']) => {
    switch (status) {
      case 'uploading':
        return <HiClock className="w-4 h-4" />;
      case 'processing':
        return <HiCog className="w-4 h-4 animate-spin" />;
      case 'completed':
        return <HiCheckCircle className="w-4 h-4" />;
      case 'error':
        return <HiExclamationTriangle className="w-4 h-4" />;
      default:
        return <HiDocument className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: UploadedFile['status']) => {
    switch (status) {
      case 'uploading':
        return 'text-warning';
      case 'processing':
        return 'text-primary';
      case 'completed':
        return 'text-success';
      case 'error':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <HiPhoto className="w-6 h-6" />;
    if (type.startsWith('video/')) return <HiVideoCamera className="w-6 h-6" />;
    if (type.startsWith('audio/')) return <HiMusicalNote className="w-6 h-6" />;
    if (type.includes('pdf')) return <HiDocumentText className="w-6 h-6" />;
    if (type.includes('word') || type.includes('document')) return <HiDocumentText className="w-6 h-6" />;
    if (type.includes('excel') || type.includes('spreadsheet')) return <HiTableCells className="w-6 h-6" />;
    if (type.includes('powerpoint') || type.includes('presentation')) return <HiPresentationChartLine className="w-6 h-6" />;
    if (type.includes('zip') || type.includes('archive')) return <HiArchiveBox className="w-6 h-6" />;
    return <HiDocument className="w-6 h-6" />;
  };

  if (files.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">
        Uploaded Files ({files.length})
      </h3>
      
      <div className="space-y-3">
        {files.map((file) => (
          <Card key={file.id} className="hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <div className="text-muted-foreground">
                {getFileIcon(file.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-foreground truncate">
                    {file.name}
                  </h4>
                  <span className={`text-sm ${getStatusColor(file.status)} flex items-center gap-1`}>
                    {getStatusIcon(file.status)} {file.status}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{formatFileSize(file.size)}</span>
                  <span>{formatDate(file.uploadedAt)}</span>
                  {file.type && <span>{file.type}</span>}
                </div>
                
                {file.error && (
                  <div className="mt-2 text-xs text-error">
                    Error: {file.error}
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                {file.status === 'completed' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(file.url, '_blank')}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </Button>
                )}
                
                {onDeleteFile && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteFile(file.id)}
                    className="text-error hover:text-error"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default UploadProgress;
