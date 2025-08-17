'use client';

import { useState } from 'react';
import { Send, MessageCircle, AlertTriangle } from 'lucide-react';
import { QAResponse } from '@/lib/gemini';

interface QuestionAnswerProps {
  documentText: string;
  onAskQuestion: (question: string) => Promise<QAResponse>;
}

export default function QuestionAnswer({ documentText, onAskQuestion }: QuestionAnswerProps) {
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [answer, setAnswer] = useState<QAResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setAnswer(null);

    try {
      const response = await onAskQuestion(question);
      setAnswer(response);
    } catch (err) {
      setError('Failed to get answer. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'High':
        return 'text-success-600 bg-success-50';
      case 'Medium':
        return 'text-warning-600 bg-warning-50';
      case 'Low':
        return 'text-danger-600 bg-danger-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getConfidenceIcon = (confidence: string) => {
    switch (confidence) {
      case 'High':
        return '🟢';
      case 'Medium':
        return '🟡';
      case 'Low':
        return '🔴';
      default:
        return '⚪';
    }
  };

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-6">
        <MessageCircle className="h-5 w-5 text-primary-500" />
        <h3 className="text-lg font-semibold text-gray-900">Ask Questions About Your Document</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-2">
            Your Question
          </label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g., Can I terminate this contract early? What are the late fees? Who is responsible for repairs?"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 resize-none"
            rows={3}
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={!question.trim() || isLoading}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Ask Question</span>
            </>
          )}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-4 bg-danger-50 border border-danger-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4 text-danger-500" />
            <p className="text-sm text-danger-700">{error}</p>
          </div>
        </div>
      )}

      {answer && (
        <div className="mt-6 space-y-4">
          <div className="border-t pt-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-gray-900">Answer</h4>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">Confidence:</span>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${getConfidenceColor(answer.confidence)}`}>
                  {getConfidenceIcon(answer.confidence)} {answer.confidence}
                </span>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-700 leading-relaxed">{answer.answer}</p>
            </div>

            {answer.pageReferences.length > 0 && (
              <div className="mt-3">
                <p className="text-xs font-medium text-gray-600 mb-1">Page References:</p>
                <div className="flex flex-wrap gap-1">
                  {answer.pageReferences.map((page, index) => (
                    <span
                      key={index}
                      className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded"
                    >
                      {page}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
              <p className="text-xs text-yellow-700">{answer.disclaimer}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="text-sm font-medium text-blue-900 mb-2">Example Questions:</h4>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• "What are my main responsibilities in this contract?"</li>
          <li>• "Can I terminate this agreement early?"</li>
          <li>• "What happens if I miss a payment?"</li>
          <li>• "Who is responsible for maintenance and repairs?"</li>
          <li>• "Are there any automatic renewal clauses?"</li>
        </ul>
      </div>
    </div>
  );
}
