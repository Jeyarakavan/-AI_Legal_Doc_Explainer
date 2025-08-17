'use client';

import { LegalAnalysis } from '@/lib/gemini';
import { AlertTriangle, CheckCircle, Info, AlertCircle } from 'lucide-react';

interface AnalysisResultsProps {
  analysis: LegalAnalysis;
}

export default function AnalysisResults({ analysis }: AnalysisResultsProps) {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'High':
        return <AlertTriangle className="h-5 w-5 text-danger-500" />;
      case 'Medium':
        return <AlertCircle className="h-5 w-5 text-warning-500" />;
      case 'Low':
        return <Info className="h-5 w-5 text-success-500" />;
      default:
        return <Info className="h-5 w-5 text-gray-500" />;
    }
  };

  const getSeverityClass = (severity: string) => {
    switch (severity) {
      case 'High':
        return 'severity-high';
      case 'Medium':
        return 'severity-medium';
      case 'Low':
        return 'severity-low';
      default:
        return 'bg-gray-50 border-l-4 border-gray-500 text-gray-700';
    }
  };

  const renderItems = (items: any[], title: string, icon: React.ReactNode) => {
    if (items.length === 0) {
      return (
        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            {icon}
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          </div>
          <p className="text-gray-500 text-sm">No items found in this category.</p>
        </div>
      );
    }

    return (
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          {icon}
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className={`p-4 rounded-lg ${getSeverityClass(item.severity)}`}>
              <div className="flex items-start space-x-3">
                {getSeverityIcon(item.severity)}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-sm font-medium bg-white px-2 py-1 rounded-full">
                      {item.severity} Risk
                    </span>
                    <span className="text-sm text-gray-600">
                      {item.pageNumber}
                    </span>
                  </div>
                  <p className="text-sm font-medium mb-2">{item.description}</p>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Why this matters:</p>
                      <p className="text-xs">{item.rationale}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Suggested action:</p>
                      <p className="text-xs">{item.suggestedAction}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Document Summary */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <CheckCircle className="h-5 w-5 text-success-500" />
          <h3 className="text-lg font-semibold text-gray-900">Document Summary</h3>
        </div>
        <p className="text-gray-700 leading-relaxed">{analysis.summary}</p>
      </div>

      {/* Key Obligations */}
      {renderItems(
        analysis.keyObligations,
        'Key Obligations',
        <CheckCircle className="h-5 w-5 text-primary-500" />
      )}

      {/* Red Flags */}
      {renderItems(
        analysis.redFlags,
        'Red Flags',
        <AlertTriangle className="h-5 w-5 text-danger-500" />
      )}

      {/* Unusual Clauses */}
      {renderItems(
        analysis.unusualClauses,
        'Unusual Clauses',
        <Info className="h-5 w-5 text-warning-500" />
      )}

      {/* Disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-yellow-800 mb-1">
              Important Disclaimer
            </h4>
            <p className="text-sm text-yellow-700">
              This analysis is for informational purposes only and should not be considered as legal advice. 
              For specific legal guidance, please consult with a qualified attorney. The AI analysis may not 
              capture all legal nuances and should be used as a starting point for understanding your document.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
