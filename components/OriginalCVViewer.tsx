"use client";

interface OriginalCVViewerProps {
  originalContent: string;
  anonymizedContent: string;
  fileName: string;
}

export default function OriginalCVViewer({ originalContent, anonymizedContent, fileName }: OriginalCVViewerProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          Original CV Content
        </h3>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          File: {fileName}
        </span>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Original Content */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-gray-900 dark:text-gray-100">
              📄 Original Content
            </h4>
            <span className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 px-2 py-1 rounded-full text-xs">
              Contains Personal Info
            </span>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 max-h-96 overflow-y-auto">
            <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300 font-mono">
              {originalContent}
            </pre>
          </div>
        </div>

        {/* Anonymized Content */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-gray-900 dark:text-gray-100">
              🔒 Anonymized Content
            </h4>
            <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 px-2 py-1 rounded-full text-xs">
              Personal Info Removed
            </span>
          </div>
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 max-h-96 overflow-y-auto">
            <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300 font-mono">
              {anonymizedContent}
            </pre>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 dark:text-blue-200 mb-2">
          🔍 What was removed or anonymized?
        </h4>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>• <strong>Names:</strong> Replaced with [CANDIDATE NAME]</li>
          <li>• <strong>Email addresses:</strong> Replaced with [EMAIL]</li>
          <li>• <strong>Phone numbers:</strong> Replaced with [PHONE]</li>
          <li>• <strong>Addresses:</strong> Replaced with [ADDRESS]</li>
          <li>• <strong>Personal websites:</strong> Replaced with [WEBSITE]</li>
          <li>• <strong>Social profiles:</strong> Replaced with [LINKEDIN]</li>
        </ul>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => {
            const element = document.createElement('a');
            const file = new Blob([originalContent], { type: 'text/plain' });
            element.href = URL.createObjectURL(file);
            element.download = `original_${fileName}.txt`;
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);
          }}
          className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          Download Original
        </button>
        
        <button
          onClick={() => {
            const element = document.createElement('a');
            const file = new Blob([anonymizedContent], { type: 'text/plain' });
            element.href = URL.createObjectURL(file);
            element.download = `anonymized_${fileName}.txt`;
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);
          }}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          Download Anonymized
        </button>
      </div>
    </div>
  );
}

