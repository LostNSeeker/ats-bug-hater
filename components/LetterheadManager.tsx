"use client";

import { useState, useEffect, useRef } from 'react';
import { LetterHead } from '@/lib/types';

interface LetterheadManagerProps {
  onLetterheadSelect: (letterhead: LetterHead) => void;
  selectedLetterhead?: LetterHead | null;
}

export default function LetterheadManager({ onLetterheadSelect, selectedLetterhead }: LetterheadManagerProps) {
  const [letterheads, setLetterheads] = useState<LetterHead[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [newLetterhead, setNewLetterhead] = useState({
    companyName: '',
    phone: '',
    email: '',
    website: '',
    address: '',
    logo: ''
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchLetterheads();
  }, []);

  const fetchLetterheads = async () => {
    try {
      const response = await fetch('/api/letterheads');
      const data = await response.json();
      setLetterheads(data.letterheads);
    } catch (error) {
      console.error('Error fetching letterheads:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateLetterhead = async () => {
    if (!newLetterhead.companyName.trim()) return;

    try {
      const response = await fetch('/api/letterheads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLetterhead),
      });

      if (response.ok) {
        const data = await response.json();
        setLetterheads([data.letterhead, ...letterheads]);
        setNewLetterhead({
          companyName: '',
          phone: '',
          email: '',
          website: '',
          address: '',
          logo: ''
        });
        setIsCreating(false);
      }
    } catch (error) {
      console.error('Error creating letterhead:', error);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setNewLetterhead(prev => ({
            ...prev,
            logo: e.target.result as string
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteLetterhead = async (id: string) => {
    try {
      const response = await fetch(`/api/letterheads/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setLetterheads(letterheads.filter(l => l.id !== id));
        if (selectedLetterhead?.id === id) {
          onLetterheadSelect(null as any);
        }
      }
    } catch (error) {
      console.error('Error deleting letterhead:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Company Letterheads
        </h3>
        <button
          onClick={() => setIsCreating(!isCreating)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {isCreating ? 'Cancel' : 'Add New'}
        </button>
      </div>

      {isCreating && (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-4">
            Create New Letterhead
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Company Name *
              </label>
              <input
                type="text"
                value={newLetterhead.companyName}
                onChange={(e) => setNewLetterhead(prev => ({ ...prev, companyName: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder="Enter company name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Phone
              </label>
              <input
                type="text"
                value={newLetterhead.phone}
                onChange={(e) => setNewLetterhead(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder="Phone number"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                value={newLetterhead.email}
                onChange={(e) => setNewLetterhead(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder="company@example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Website
              </label>
              <input
                type="url"
                value={newLetterhead.website}
                onChange={(e) => setNewLetterhead(prev => ({ ...prev, website: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder="https://company.com"
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Address
            </label>
            <textarea
              value={newLetterhead.address}
              onChange={(e) => setNewLetterhead(prev => ({ ...prev, address: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              rows={2}
              placeholder="Company address"
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Logo
            </label>
            <div className="flex items-center gap-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Choose Logo
              </button>
              {newLetterhead.logo && (
                <img
                  src={newLetterhead.logo}
                  alt="Logo preview"
                  className="w-12 h-12 object-contain border border-gray-200 dark:border-gray-600 rounded"
                />
              )}
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleCreateLetterhead}
              disabled={!newLetterhead.companyName.trim()}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Create Letterhead
            </button>
            <button
              onClick={() => setIsCreating(false)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-4">
        {letterheads.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-2m-2 0H9m3 0V9" />
              </svg>
            </div>
            <p>No letterheads created yet.</p>
            <p className="text-sm">Create your first letterhead to get started.</p>
          </div>
        ) : (
          letterheads.map((letterhead) => (
            <div
              key={letterhead.id}
              className={`border rounded-lg p-4 cursor-pointer transition-all ${
                selectedLetterhead?.id === letterhead.id
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
              onClick={() => onLetterheadSelect(letterhead)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  {letterhead.logo && (
                    <img
                      src={letterhead.logo}
                      alt={`${letterhead.companyName} logo`}
                      className="w-12 h-12 object-contain"
                    />
                  )}
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-gray-100">
                      {letterhead.companyName}
                    </h4>
                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      {letterhead.email && <div>📧 {letterhead.email}</div>}
                      {letterhead.phone && <div>📱 {letterhead.phone}</div>}
                      {letterhead.website && <div>🌐 {letterhead.website}</div>}
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteLetterhead(letterhead.id);
                  }}
                  className="text-red-500 hover:text-red-700 transition-colors"
                  title="Delete letterhead"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

