"use client";

import { useState, useRef, useCallback } from 'react';
import { ProcessedCVData } from '@/lib/types';

interface CVUploaderProps {
  onCVProcessed: (data: ProcessedCVData) => void;
  onProcessingStart: () => void;
  onProcessingEnd: () => void;
}

// Client-side file size formatter
function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export default function CVUploader({ onCVProcessed, onProcessingStart, onProcessingEnd }: CVUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [processingStep, setProcessingStep] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, []);

  const handleFileUpload = async (file: File) => {
    if (!file) return;

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (!allowedTypes.includes(file.type)) {
      alert('Please upload a PDF, DOC, DOCX, or TXT file');
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    onProcessingStart();

    try {
      const formData = new FormData();
      formData.append('file', file);

      // Simulate processing steps
      const steps = [
        'Uploading file...',
        'Extracting text with OCR...',
        'Analyzing document structure...',
        'Identifying personal information...',
        'Extracting contact details...',
        'Parsing experience and education...',
        'Identifying skills and competencies...',
        'Generating formatted CV...'
      ];

      let stepIndex = 0;
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 95) {
            clearInterval(progressInterval);
            return prev;
          }
          const newProgress = prev + 12;
          if (newProgress > stepIndex * 12) {
            setProcessingStep(steps[stepIndex]);
            stepIndex++;
          }
          return newProgress;
        });
      }, 800);

      const response = await fetch('/api/upload-cv', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);
      setProcessingStep('Processing complete!');

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const result = await response.json();
      
      if (result.success) {
        onCVProcessed(result.data);
      } else {
        throw new Error(result.error || 'Upload failed');
      }

    } catch (error) {
      console.error('Upload error:', error);
      alert(`Upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
      setProcessingStep('');
      onProcessingEnd();
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Upload Your CV
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Upload your CV in PDF, DOC, DOCX, or TXT format for advanced processing
        </p>
      </div>

      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="space-y-4">
          <div className="text-4xl">📄</div>
          <div>
            <p className="text-lg font-medium text-gray-900 dark:text-white">
              Drag and drop your CV here
            </p>
            <p className="text-gray-500 dark:text-gray-400">or</p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              disabled={isUploading}
            >
              Browse Files
            </button>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Supports PDF, DOC, DOCX, TXT (Max 10MB)
          </p>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        onChange={handleFileSelect}
        className="hidden"
        disabled={isUploading}
      />

      {/* Upload Progress */}
      {isUploading && (
        <div className="mt-6 space-y-4">
          <div className="bg-gray-100 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {processingStep}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {uploadProgress}% complete
            </p>
          </div>
        </div>
      )}

   
    </div>
  );
}

