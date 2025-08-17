# AI Legal Doc Explainer - CodeStorm.AI Challenge

An AI-powered legal document analyzer that simplifies complex legal documents for non-experts. Built for the CodeStorm.AI challenge, this application uses Google's Gemini AI to provide plain-language summaries, identify key obligations, spot red flags, and answer user questions about legal documents.

## 🚀 Features

### Core Functionality
- **PDF Document Upload**: Drag-and-drop interface for uploading legal documents
- **AI-Powered Analysis**: Comprehensive document analysis using Gemini AI
- **Plain Language Summaries**: Grade 7 reading level explanations
- **Red Flag Detection**: Identifies potential risks and concerning terms
- **Interactive Q&A**: Ask specific questions about your document
- **Confidence Scoring**: AI provides confidence levels for its responses
- **Page References**: All findings include specific page numbers

### Analysis Categories
- **Document Summary**: Plain language overview of the document
- **Key Obligations**: Important responsibilities and requirements
- **Red Flags**: Potential risks and concerning terms
- **Unusual Clauses**: Non-standard or unusual terms

### User Experience
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Real-time Processing**: Instant analysis and Q&A responses
- **Severity Indicators**: Color-coded risk levels (Low/Medium/High)
- **Mobile Responsive**: Works seamlessly on all devices
- **Error Handling**: Graceful error handling and user feedback

## 🛠️ Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icons
- **React Hooks**: State management

### Backend
- **Next.js API Routes**: Server-side API endpoints
- **Google Gemini AI**: Advanced language model for document analysis
- **PDF Processing**: Document text extraction

### Development
- **ESLint**: Code linting
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Google Gemini API key

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-legal-doc-explainer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

### Project Structure
```
ai-legal-doc-explainer/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── analyze/       # Document analysis endpoint
│   │   └── ask/          # Q&A endpoint
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── components/            # React components
│   ├── FileUpload.tsx    # File upload component
│   ├── AnalysisResults.tsx # Analysis display
│   └── QuestionAnswer.tsx # Q&A interface
├── lib/                   # Utility libraries
│   └── gemini.ts         # Gemini AI integration
├── public/               # Static assets
└── package.json          # Dependencies
```

### Key Components

#### FileUpload Component
- Drag-and-drop file upload
- PDF validation
- Loading states
- File preview

#### AnalysisResults Component
- Structured display of analysis
- Severity-based color coding
- Page reference tracking
- Actionable insights

#### QuestionAnswer Component
- Interactive Q&A interface
- Confidence scoring
- Page references
- Example questions

### API Endpoints

#### `/api/analyze` (POST)
- Accepts PDF file upload
- Returns comprehensive analysis
- Includes document summary, obligations, red flags

#### `/api/ask` (POST)
- Accepts question and document text
- Returns AI-generated answer with confidence
- Includes page references and disclaimers

## 🎯 How It Works

1. **Document Upload**: User uploads a PDF legal document
2. **Text Extraction**: Document is converted to text for analysis
3. **AI Analysis**: Gemini AI processes the document and provides:
   - Plain language summary
   - Key obligations with severity levels
   - Red flags and risks
   - Unusual clauses
4. **Interactive Q&A**: Users can ask specific questions about the document
5. **Results Display**: Analysis is presented with clear visual indicators

## 🔧 Configuration

### Gemini AI Integration
The application uses Google's Gemini AI for document analysis. The API key is configured in `lib/gemini.ts`:

```typescript
const API_KEY = 'your_gemini_api_key';
const genAI = new GoogleGenerativeAI(API_KEY);
```

### Customization
- **Severity Levels**: Modify severity thresholds in analysis prompts
- **UI Colors**: Update Tailwind CSS classes in `tailwind.config.js`
- **Analysis Categories**: Extend analysis types in `lib/gemini.ts`

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
- **Netlify**: Configure build settings for Next.js
- **Railway**: Use Node.js environment
- **Heroku**: Add buildpacks for Next.js

## 📊 Performance

- **Fast Loading**: Optimized Next.js build
- **Responsive Design**: Mobile-first approach
- **Error Handling**: Graceful fallbacks
- **Caching**: Next.js built-in caching

## 🔒 Security

- **Client-side Validation**: File type and size validation
- **API Rate Limiting**: Implement rate limiting for production
- **Environment Variables**: Secure API key storage
- **Input Sanitization**: Sanitize user inputs

## 🧪 Testing

### Manual Testing
1. Upload sample PDF documents
2. Test Q&A functionality
3. Verify error handling
4. Check mobile responsiveness

### Sample Documents
The application includes sample contract text for testing when PDF parsing fails.

## 📈 Future Enhancements

- **Document Comparison**: Compare multiple documents
- **Export Reports**: Generate PDF/Markdown reports
- **User Accounts**: Save analysis history
- **Advanced PDF Parsing**: Better text extraction
- **Multi-language Support**: International document analysis
- **Legal Database Integration**: Compare with standard clauses

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is built for the CodeStorm.AI challenge and is for educational purposes only.

## ⚠️ Disclaimer

This application is for informational purposes only and should not be considered as legal advice. Always consult with a qualified attorney for specific legal guidance. The AI analysis may not capture all legal nuances and should be used as a starting point for understanding your document.

## 🏆 CodeStorm.AI Challenge

This project was built for the CodeStorm.AI challenge with the following objectives:
- Demonstrate AI integration capabilities
- Create user-friendly legal document analysis
- Provide actionable insights for non-experts
- Showcase modern web development practices

---

**Built with ❤️ for CodeStorm.AI Challenge**
