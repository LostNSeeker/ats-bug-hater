"use client";

import { useState } from 'react';
import CVUploader from '@/components/CVUploader';
import FormattedCV from '@/components/FormattedCV';
import InternalCVEditor from '@/components/InternalCVEditor';
import { Candidate, AnonymousCandidate, ProcessedCVData } from '@/lib/types';

export default function Home() {
  const [processedCV, setProcessedCV] = useState<ProcessedCVData | null>(null);
  const [activeTab, setActiveTab] = useState<'upload' | 'formatted'>('upload');
  const [isProcessing, setIsProcessing] = useState(false);
  const [anonymousCandidate, setAnonymousCandidate] = useState<AnonymousCandidate | null>(null);
  const [showInternalEditor, setShowInternalEditor] = useState(false);
  const [showCulturalFitQuestions, setShowCulturalFitQuestions] = useState(false);

  const handleCVProcessed = (data: ProcessedCVData) => {
    setProcessedCV(data);
    if (data.extractedData) {
      const anonymous = createAnonymousCandidate(data.extractedData);
      setAnonymousCandidate(anonymous);
    }
    setActiveTab('formatted');
  };

  const handleProcessingStart = () => {
    setIsProcessing(true);
  };

  const handleProcessingEnd = () => {
    setIsProcessing(false);
  };

  const handleSaveInternalCV = () => {
    if (anonymousCandidate) {
      console.log('Saving anonymous CV:', anonymousCandidate);
      // TODO: Implement save to database
      alert('Anonymous CV saved successfully!');
    }
  };

  const handleDeleteInternalCV = () => {
    if (confirm('Are you sure you want to delete this CV?')) {
      setAnonymousCandidate(null);
      setShowInternalEditor(false);
      alert('CV deleted successfully!');
    }
  };

  // Simple function to create anonymous candidate (moved from server-side)
  const createAnonymousCandidate = (candidate: Candidate): AnonymousCandidate => {
    const timestamp = Date.now().toString(36);
    const randomStr = Math.random().toString(36).substring(2, 8);
    const candidateId = `CV-${timestamp}-${randomStr}`.toUpperCase();
    
    return {
      id: candidateId,
      title: candidate.title,
      summary: candidate.summary,
      sectionOrder: candidate.sectionOrder,
      skills: candidate.skills,
      education: candidate.education,
      experience: candidate.experience,
      culturalFitRating: candidate.culturalFitRating,
      linkedinQuestions: candidate.linkedinQuestions,
    };
  };

  const tabs = [
    { id: 'upload', label: 'Upload CV' },
    { id: 'formatted', label: ' Formatted CV' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Advanced CV Processor
              </h1>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Upload and format CVs with AI-powered extraction
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Processing Indicator */}
      {isProcessing && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
              <span className="text-blue-800 dark:text-blue-200 font-medium">
                Processing CV... This may take a few moments.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'upload' | 'formatted')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'upload' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Upload CV
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Upload a CV in PDF, DOC, DOCX, or TXT format. Our AI will extract and format the information.
              </p>
              <CVUploader
                onCVProcessed={handleCVProcessed}
                onProcessingStart={handleProcessingStart}
                onProcessingEnd={handleProcessingEnd}
              />
            </div>
          </div>
        )}

        {activeTab === 'formatted' && processedCV && anonymousCandidate && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Anonymous CV
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 mt-1">
                    ID: {anonymousCandidate.id} • {anonymousCandidate.title}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowCulturalFitQuestions(!showCulturalFitQuestions)}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    {showCulturalFitQuestions ? 'Hide' : 'Show'} Cultural Fit Questions
                  </button>
                  <button
                    onClick={() => setShowInternalEditor(true)}
                    className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Edit CV
                  </button>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200">
                    Personal Info Removed
                  </span>
                </div>
              </div>

              {/* Cultural Fit Questions Section */}
              {showCulturalFitQuestions && anonymousCandidate.linkedinQuestions && anonymousCandidate.linkedinQuestions.length > 0 && (
                <div className="mb-8 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-purple-900 dark:text-purple-100 mb-4">
                    Cultural Fit Assessment Questions
                  </h3>
                  <div className="space-y-4">
                    {anonymousCandidate.linkedinQuestions.map((q) => (
                      <div key={q.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-purple-200 dark:border-purple-700">
                        <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">
                          {q.question}
                        </h4>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                          {q.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <FormattedCV candidate={anonymousCandidate} />
            </div>
          </div>
        )}

        {activeTab === 'formatted' && !processedCV && (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-500 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No CV Processed Yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Upload a CV first to see the formatted version.
            </p>
            <button
              onClick={() => setActiveTab('upload')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Upload CV
            </button>
          </div>
        )}
      </main>

      {/* Internal CV Editor Modal */}
      {showInternalEditor && anonymousCandidate && (
        <InternalCVEditor
          candidate={anonymousCandidate}
          onCandidateChange={setAnonymousCandidate}
          onSave={handleSaveInternalCV}
          onDelete={handleDeleteInternalCV}
          onClose={() => setShowInternalEditor(false)}
        />
      )}
    </div>
  );
}
