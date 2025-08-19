'use client';

import React, { useState, useRef, DragEvent } from 'react';
import { UploadedFile } from '../../lib/types';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { HiFolder } from 'react-icons/hi2';

interface FileUploadProps {
  onFileUpload: (files: File[]) => void;
  acceptedTypes?: string[];
  maxSize?: number; // in bytes
  multiple?: boolean;
  loading?: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({
  onFileUpload,
  acceptedTypes = ['*'],
  maxSize = 10 * 1024 * 1024, // 10MB default
  multiple = true,
  loading = false,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [dragError, setDragError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    if (maxSize && file.size > maxSize) {
      return `File ${file.name} is too large. Maximum size is ${formatFileSize(maxSize)}.`;
    }
    
    if (acceptedTypes[0] !== '*' && !acceptedTypes.includes(file.type)) {
      return `File type ${file.type} is not supported.`;
    }
    
    return null;
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFiles = (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const validFiles: File[] = [];
    const errors: string[] = [];

    fileArray.forEach(file => {
      const error = validateFile(file);
      if (error) {
        errors.push(error);
      } else {
        validFiles.push(file);
      }
    });

    if (errors.length > 0) {
      setDragError(errors.join('\n'));
      setTimeout(() => setDragError(''), 5000);
    }

    if (validFiles.length > 0) {
      onFileUpload(validFiles);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    handleFiles(files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      handleFiles(files);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const acceptedTypesString = acceptedTypes[0] === '*' 
    ? 'All files' 
    : acceptedTypes.map(type => type.split('/')[1]).join(', ');

  return (
    <div className="space-y-4">
      <Card className={`border-2 border-dashed transition-colors ${
        isDragOver 
          ? 'border-primary bg-primary/5' 
          : 'border-border hover:border-primary/50'
      }`}>
        <div
          className="p-8 text-center cursor-pointer"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
        >
          <div className="flex justify-center mb-4">
            <HiFolder className="w-16 h-16 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {isDragOver ? 'Drop files here' : 'Upload Files'}
          </h3>
          <p className="text-muted-foreground mb-4">
            Drag and drop files here, or click to select files
          </p>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Accepted types: {acceptedTypesString}</p>
            <p>Maximum size: {formatFileSize(maxSize)}</p>
            {multiple && <p>Multiple files allowed</p>}
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            multiple={multiple}
            accept={acceptedTypes.join(',')}
            onChange={handleFileSelect}
            className="hidden"
            disabled={loading}
          />
        </div>
      </Card>

      {dragError && (
        <div className="bg-error/10 border border-error/20 rounded-md p-4">
          <div className="flex items-center gap-2 text-error">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="whitespace-pre-line">{dragError}</span>
          </div>
        </div>
      )}

      <div className="flex justify-center">
        <Button
          onClick={handleClick}
          loading={loading}
          disabled={loading}
          variant="outline"
        >
          Select Files
        </Button>
      </div>
    </div>
  );
};

export default FileUpload;
