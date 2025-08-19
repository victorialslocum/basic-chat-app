'use client';

import React, { useState, useEffect } from 'react';
import { UploadedFile } from '../lib/types';
import { uploadApi } from '../lib/api';
import FileUpload from '../components/upload/FileUpload';
import UploadProgress from '../components/upload/UploadProgress';
import Card from '../components/ui/Card';

export default function UploadPage() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [loading, setLoading] = useState(false);

  // Load existing files on mount
  useEffect(() => {
    loadUploadedFiles();
  }, []);

  const loadUploadedFiles = async () => {
    try {
      const response = await uploadApi.getFiles();
      if (response.success && response.data) {
        setUploadedFiles(response.data);
      }
    } catch (error) {
      console.error('Failed to load uploaded files:', error);
    }
  };

  const handleFileUpload = async (files: File[]) => {
    setLoading(true);
    
    for (const file of files) {
      try {
        // Create a temporary file entry
        const tempFile: UploadedFile = {
          id: `temp-${Date.now()}-${Math.random()}`,
          name: file.name,
          size: file.size,
          type: file.type,
          url: '',
          uploadedAt: new Date().toISOString(),
          status: 'uploading',
        };

        setUploadedFiles(prev => [...prev, tempFile]);

        // Upload the file
        const response = await uploadApi.uploadFile(file);
        
        if (response.success && response.data) {
          // Replace temp file with real one
          setUploadedFiles(prev => prev.map(f => 
            f.id === tempFile.id ? response.data! : f
          ));
        } else {
          // Update temp file with error
          setUploadedFiles(prev => prev.map(f => 
            f.id === tempFile.id 
              ? { ...f, status: 'error' as const, error: response.error || 'Upload failed' }
              : f
          ));
        }
      } catch (error) {
        console.error('Upload error:', error);
        // Remove temp file on error
        setUploadedFiles(prev => prev.filter(f => !f.id.startsWith('temp-')));
      }
    }
    
    setLoading(false);
  };

  const handleDeleteFile = async (fileId: string) => {
    try {
      const response = await uploadApi.deleteFile(fileId);
      if (response.success) {
        setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
      }
    } catch (error) {
      console.error('Failed to delete file:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Upload Files
          </h1>
          <p className="text-muted-foreground">
            Upload documents, images, and other files to enhance your chat experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div>
            <Card className="mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Upload New Files
              </h2>
              <FileUpload
                onFileUpload={handleFileUpload}
                acceptedTypes={[
                  'image/*',
                  'application/pdf',
                  'text/*',
                  'application/msword',
                  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                  'application/vnd.ms-excel',
                  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                ]}
                maxSize={50 * 1024 * 1024} // 50MB
                multiple={true}
                loading={loading}
              />
            </Card>
          </div>

          {/* File List Section */}
          <div>
            <UploadProgress 
              files={uploadedFiles} 
              onDeleteFile={handleDeleteFile}
            />
          </div>
        </div>

        {/* Upload Tips */}
        <Card className="mt-8">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Upload Tips
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div>
              <h4 className="font-medium text-foreground mb-2">Supported Formats</h4>
              <ul className="space-y-1">
                <li>• Images (JPG, PNG, GIF, SVG)</li>
                <li>• Documents (PDF, DOC, DOCX)</li>
                <li>• Spreadsheets (XLS, XLSX)</li>
                <li>• Text files (TXT, MD, JSON)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">File Limits</h4>
              <ul className="space-y-1">
                <li>• Maximum file size: 50MB</li>
                <li>• Multiple files allowed</li>
                <li>• Drag and drop supported</li>
                <li>• Automatic file validation</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
