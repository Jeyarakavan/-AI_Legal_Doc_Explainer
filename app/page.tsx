'use client';

import { useState } from 'react';
import { FileText, Brain, MessageCircle, Shield, Zap } from 'lucide-react';
import FileUpload from '@/components/FileUpload';
import AnalysisResults from '@/components/AnalysisResults';
import QuestionAnswer from '@/components/QuestionAnswer';
import { LegalAnalysis, QAResponse } from '@/lib/gemini';

export default function Home() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<LegalAnalysis | null>(null);
  const [documentText, setDocumentText] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze document');
      }

      setAnalysis(data.analysis);
      setDocumentText(data.documentText);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze document');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAskQuestion = async (question: string): Promise<QAResponse> => {
    const response = await fetch('/api/ask', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        question,
        documentText,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to answer question');
    }

    return data.answer;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <FileText className="h-8 w-8 text-primary-600" />
                <h1 className="text-xl font-bold text-gray-900">
                  AI Legal Doc Explainer
                </h1>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                CodeStorm.AI
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Shield className="h-4 w-4" />
                <span>Secure & Private</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">
              Understand Your Legal Documents with AI
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Upload your contracts, leases, or legal agreements and get instant analysis in plain English. 
              Identify key obligations, spot red flags, and ask questions about any clause.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="flex items-center space-x-3">
                <Brain className="h-6 w-6 text-primary-200" />
                <span className="text-sm">AI-Powered Analysis</span>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle className="h-6 w-6 text-primary-200" />
                <span className="text-sm">Interactive Q&A</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-primary-200" />
                <span className="text-sm">Instant Results</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Upload & Q&A */}
          <div className="lg:col-span-1 space-y-6">
            {/* File Upload */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Upload Your Document
              </h3>
              <FileUpload 
                onFileSelect={handleFileSelect} 
                isLoading={isAnalyzing}
              />
            </div>

            {/* Q&A Section */}
            {documentText && (
              <QuestionAnswer
                documentText={documentText}
                onAskQuestion={handleAskQuestion}
              />
            )}
          </div>

          {/* Right Column - Analysis Results */}
          <div className="lg:col-span-2">
            {isAnalyzing && (
              <div className="card">
                <div className="flex items-center justify-center space-x-3">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                  <span className="text-lg font-medium text-gray-700">
                    Analyzing your document...
                  </span>
                </div>
                <p className="text-sm text-gray-500 text-center mt-2">
                  This may take a few moments depending on the document size.
                </p>
              </div>
            )}

            {error && (
              <div className="card">
                <div className="flex items-center space-x-3 text-danger-600">
                  <Shield className="h-5 w-5" />
                  <h3 className="text-lg font-semibold">Error</h3>
                </div>
                <p className="text-gray-700 mt-2">{error}</p>
                <button
                  onClick={() => setError(null)}
                  className="mt-4 btn-secondary"
                >
                  Try Again
                </button>
              </div>
            )}

            {analysis && (
              <AnalysisResults analysis={analysis} />
            )}

            {!isAnalyzing && !analysis && !error && (
              <div className="card">
                <div className="text-center py-12">
                  <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Ready to analyze your document?
                  </h3>
                  <p className="text-gray-500">
                    Upload a PDF legal document to get started with the analysis.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-sm text-gray-500">
              Built for CodeStorm.AI Challenge - AI Legal Document Analyzer
            </p>
            <p className="text-xs text-gray-400 mt-2">
              This tool is for educational purposes only. Always consult with a qualified attorney for legal advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
