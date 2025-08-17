import { NextRequest, NextResponse } from 'next/server';
import { answerQuestion } from '@/lib/gemini';

export async function POST(request: NextRequest) {
  try {
    const { question, documentText } = await request.json();
    
    if (!question || !documentText) {
      return NextResponse.json(
        { error: 'Question and document text are required' },
        { status: 400 }
      );
    }

    const answer = await answerQuestion(documentText, question);
    
    return NextResponse.json({
      success: true,
      answer
    });

  } catch (error) {
    console.error('Error in ask route:', error);
    return NextResponse.json(
      { error: 'Failed to answer question' },
      { status: 500 }
    );
  }
}
