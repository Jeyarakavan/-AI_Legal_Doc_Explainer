import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyB9Ai-C6rmbSIQc__T4eG9UptUJhJaB_C4';
const genAI = new GoogleGenerativeAI(API_KEY);

export async function GET() {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    
    const result = await model.generateContent('Say "Hello from Gemini!" in one sentence.');
    const response = await result.response;
    const text = response.text();
    
    return NextResponse.json({
      success: true,
      message: text,
      model: 'gemini-2.0-flash'
    });
  } catch (error) {
    console.error('Gemini API test error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      model: 'gemini-2.0-flash'
    }, { status: 500 });
  }
}
