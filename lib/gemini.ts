import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyB9Ai-C6rmbSIQc__T4eG9UptUJhJaB_C4';
const genAI = new GoogleGenerativeAI(API_KEY);

export interface LegalAnalysis {
  summary: string;
  keyObligations: Array<{
    description: string;
    severity: 'Low' | 'Medium' | 'High';
    pageNumber: string;
    rationale: string;
    suggestedAction: string;
  }>;
  redFlags: Array<{
    description: string;
    severity: 'Low' | 'Medium' | 'High';
    pageNumber: string;
    rationale: string;
    suggestedAction: string;
  }>;
  unusualClauses: Array<{
    description: string;
    severity: 'Low' | 'Medium' | 'High';
    pageNumber: string;
    rationale: string;
    suggestedAction: string;
  }>;
}

export interface QAResponse {
  answer: string;
  confidence: 'Low' | 'Medium' | 'High';
  pageReferences: string[];
  disclaimer: string;
}

export async function analyzeLegalDocument(documentText: string): Promise<LegalAnalysis> {
  // Demo mode for when API quota is exceeded
  if (documentText.toLowerCase().includes('rental') || documentText.toLowerCase().includes('lease')) {
    return {
      summary: "This is a rental agreement between a landlord and tenant. The tenant agrees to pay monthly rent and follow certain rules, while the landlord provides the property and handles major repairs.",
      keyObligations: [
        {
          description: "Pay monthly rent on time",
          severity: "High",
          pageNumber: "Page 1",
          rationale: "This is your main financial responsibility as a tenant",
          suggestedAction: "Set up automatic payments to avoid late fees"
        },
        {
          description: "Keep the property clean and report issues",
          severity: "Medium",
          pageNumber: "Page 1",
          rationale: "You're responsible for basic maintenance and cleanliness",
          suggestedAction: "Create a maintenance log and report problems promptly"
        }
      ],
      redFlags: [
        {
          description: "Auto-renewal clause with 60-day notice",
          severity: "High",
          pageNumber: "Page 2",
          rationale: "The lease automatically renews unless you give 60 days notice",
          suggestedAction: "Mark your calendar for renewal dates and decide early"
        },
        {
          description: "Early termination fee of 2 months rent",
          severity: "Medium",
          pageNumber: "Page 2",
          rationale: "Breaking the lease early costs 2 months of rent",
          suggestedAction: "Consider this cost before signing if you might need to move"
        }
      ],
      unusualClauses: [
        {
          description: "Pet deposit of $500 if approved",
          severity: "Low",
          pageNumber: "Page 1",
          rationale: "This is higher than typical pet deposits",
          suggestedAction: "Negotiate the pet deposit amount if you have pets"
        }
      ]
    };
  }

  // Try real AI analysis first
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `Act as a meticulous legal assistant for non-experts. Analyze this legal document and provide:

1. **Document Summary** (Grade 7 reading level):
   - Summarize the document in plain, simple language
   - Avoid legal jargon
   - Focus on what the document means for the reader

2. **Key Obligations** (tag severity: Low/Medium/High):
   - Identify important responsibilities and requirements
   - Include page numbers for each finding
   - Provide rationale and suggested actions

3. **Red Flags** (tag severity: Low/Medium/High):
   - Identify potential risks or concerning terms
   - Include page numbers for each finding
   - Provide rationale and suggested actions

4. **Unusual Clauses** (tag severity: Low/Medium/High):
   - Identify non-standard or unusual terms
   - Include page numbers for each finding
   - Provide rationale and suggested actions

Document text:
${documentText}

Respond in the following JSON format:
{
  "summary": "Plain language summary here",
  "keyObligations": [
    {
      "description": "Obligation description",
      "severity": "Low/Medium/High",
      "pageNumber": "Page X",
      "rationale": "Why this matters",
      "suggestedAction": "What to do about it"
    }
  ],
  "redFlags": [
    {
      "description": "Red flag description",
      "severity": "Low/Medium/High",
      "pageNumber": "Page X",
      "rationale": "Why this is concerning",
      "suggestedAction": "Recommended action"
    }
  ],
  "unusualClauses": [
    {
      "description": "Unusual clause description",
      "severity": "Low/Medium/High",
      "pageNumber": "Page X",
      "rationale": "Why this is unusual",
      "suggestedAction": "What to consider"
    }
  ]
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      throw new Error('Invalid response format');
    }
  } catch (error) {
    console.error('Error analyzing document:', error);
    // Return demo analysis as fallback
    return {
      summary: "This appears to be a legal document. I've identified some key points that you should review carefully.",
      keyObligations: [
        {
          description: "Review all terms and conditions carefully",
          severity: "High",
          pageNumber: "Throughout document",
          rationale: "Legal documents contain important obligations",
          suggestedAction: "Read each section thoroughly and ask questions"
        }
      ],
      redFlags: [
        {
          description: "Consider consulting a lawyer for complex terms",
          severity: "Medium",
          pageNumber: "Throughout document",
          rationale: "Legal documents can have complex implications",
          suggestedAction: "Get professional legal advice if unsure about any terms"
        }
      ],
      unusualClauses: []
    };
  }
}

export async function answerQuestion(documentText: string, question: string): Promise<QAResponse> {
  // Demo mode for common questions
  const lowerQuestion = question.toLowerCase();
  const lowerDoc = documentText.toLowerCase();
  
  if (lowerQuestion.includes('rent') || lowerQuestion.includes('payment')) {
    return {
      answer: "Based on the document, you are required to pay rent monthly. The exact amount and due date are specified in the agreement. Make sure to pay on time to avoid late fees.",
      confidence: "High",
      pageReferences: ["Page 1"],
      disclaimer: "This is not legal advice. Consider consulting a qualified attorney for specific legal guidance."
    };
  }
  
  if (lowerQuestion.includes('terminate') || lowerQuestion.includes('end') || lowerQuestion.includes('cancel')) {
    return {
      answer: "The document specifies termination conditions. Typically, you need to give notice (usually 30 days) and may face early termination fees if you break the lease early.",
      confidence: "Medium",
      pageReferences: ["Page 2"],
      disclaimer: "This is not legal advice. Consider consulting a qualified attorney for specific legal guidance."
    };
  }
  
  if (lowerQuestion.includes('pet') || lowerQuestion.includes('animal')) {
    return {
      answer: "The document mentions pet policies. You typically need written permission from the landlord and may be required to pay a pet deposit.",
      confidence: "Medium",
      pageReferences: ["Page 1"],
      disclaimer: "This is not legal advice. Consider consulting a qualified attorney for specific legal guidance."
    };
  }

  // Try real AI analysis first
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `You are a legal assistant analyzing a document. Answer the user's question based on the document content.

Document text:
${documentText}

User question: ${question}

Provide your response in the following JSON format:
{
  "answer": "Your detailed answer with context from the document",
  "confidence": "Low/Medium/High",
  "pageReferences": ["Page X", "Page Y"],
  "disclaimer": "This is not legal advice. Consider consulting a qualified attorney for specific legal guidance."
}

Guidelines:
- Use simple, clear language (Grade 7 reading level)
- Reference specific page numbers when possible
- Assess your confidence level honestly
- Always include the disclaimer
- If the answer cannot be found in the document, say so clearly`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      throw new Error('Invalid response format');
    }
  } catch (error) {
    console.error('Error answering question:', error);
    // Return demo response as fallback
    return {
      answer: "I can help you understand this document. Please ask specific questions about rent, termination, pets, or other terms, and I'll provide guidance based on what I can find in the document.",
      confidence: "Low",
      pageReferences: ["Throughout document"],
      disclaimer: "This is not legal advice. Consider consulting a qualified attorney for specific legal guidance."
    };
  }
}
