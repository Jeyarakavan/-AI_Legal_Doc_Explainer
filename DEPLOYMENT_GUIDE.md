# Deployment Guide
## AI Legal Doc Explainer - CodeStorm.AI Challenge

This guide provides step-by-step instructions for deploying the AI Legal Doc Explainer application to various platforms.

## Prerequisites

Before deploying, ensure you have:
- A Google Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
- A GitHub account (for most deployment platforms)
- The application code pushed to a GitHub repository

## Platform-Specific Deployment Instructions

### 1. Vercel (Recommended)

Vercel is the recommended platform for Next.js applications due to its seamless integration and excellent performance.

#### Steps:
1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit for CodeStorm.AI challenge"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with your GitHub account
   - Click "New Project"
   - Import your GitHub repository

3. **Configure Environment Variables**
   - In the Vercel dashboard, go to your project settings
   - Navigate to "Environment Variables"
   - Add the following variable:
     - **Name**: `GEMINI_API_KEY`
     - **Value**: Your Google Gemini API key
   - Select all environments (Production, Preview, Development)

4. **Deploy**
   - Vercel will automatically detect Next.js and deploy
   - The build process will start automatically
   - Your app will be available at `https://your-project-name.vercel.app`

#### Vercel Configuration:
- **Framework Preset**: Next.js (auto-detected)
- **Build Command**: `npm run build` (default)
- **Output Directory**: `.next` (default)
- **Install Command**: `npm install` (default)

### 2. Netlify

Netlify is another excellent option for static site deployment.

#### Steps:
1. **Push to GitHub** (same as Vercel)

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with your GitHub account
   - Click "New site from Git"
   - Choose GitHub and select your repository

3. **Configure Build Settings**
   - **Build command**: `npm run build`
   - **Publish directory**: `out`
   - **Node version**: 18 (or higher)

4. **Add Environment Variables**
   - Go to Site settings > Environment variables
   - Add `GEMINI_API_KEY` with your API key

5. **Configure Next.js for Static Export**
   Add to `next.config.js`:
   ```javascript
   const nextConfig = {
     output: 'export',
     trailingSlash: true,
     images: {
       unoptimized: true
     }
   }
   ```

6. **Deploy**
   - Netlify will build and deploy automatically
   - Your app will be available at `https://your-site-name.netlify.app`

### 3. Railway

Railway is great for full-stack applications with server-side functionality.

#### Steps:
1. **Push to GitHub** (same as above)

2. **Connect to Railway**
   - Go to [railway.app](https://railway.app)
   - Sign up/Login with your GitHub account
   - Click "New Project"
   - Choose "Deploy from GitHub repo"
   - Select your repository

3. **Configure Environment Variables**
   - In your Railway project dashboard
   - Go to "Variables" tab
   - Add `GEMINI_API_KEY` with your API key

4. **Deploy**
   - Railway will automatically detect Next.js
   - Build and deployment will start automatically
   - Your app will be available at the provided Railway URL

### 4. Heroku

Heroku requires additional configuration for Next.js applications.

#### Steps:
1. **Push to GitHub** (same as above)

2. **Create Heroku App**
   ```bash
   # Install Heroku CLI
   npm install -g heroku
   
   # Login to Heroku
   heroku login
   
   # Create new app
   heroku create your-app-name
   ```

3. **Add Buildpacks**
   ```bash
   heroku buildpacks:add --index 1 heroku/nodejs
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set GEMINI_API_KEY=your_api_key_here
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

6. **Open App**
   ```bash
   heroku open
   ```

### 5. DigitalOcean App Platform

DigitalOcean provides a managed platform for containerized applications.

#### Steps:
1. **Push to GitHub** (same as above)

2. **Create App**
   - Go to [DigitalOcean App Platform](https://cloud.digitalocean.com/apps)
   - Click "Create App"
   - Connect your GitHub account
   - Select your repository

3. **Configure App**
   - **Source**: GitHub repository
   - **Branch**: main
   - **Build Command**: `npm run build`
   - **Run Command**: `npm start`
   - **HTTP Port**: 3000

4. **Add Environment Variables**
   - In the app configuration
   - Add `GEMINI_API_KEY` with your API key

5. **Deploy**
   - Click "Create Resources"
   - DigitalOcean will build and deploy your app

## Environment Variables

All deployment platforms require the following environment variable:

```env
GEMINI_API_KEY=your_google_gemini_api_key_here
```

## Build Configuration

The application uses the following build configuration:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

## Post-Deployment Verification

After deployment, verify the following:

1. **Homepage Loads**: The application homepage should load without errors
2. **File Upload Works**: Test uploading a PDF document
3. **AI Analysis Functions**: Verify that document analysis works
4. **Q&A Feature**: Test asking questions about uploaded documents
5. **Mobile Responsiveness**: Check the app on mobile devices
6. **Error Handling**: Test with invalid files and verify error messages

## Troubleshooting

### Common Issues:

1. **Build Failures**
   - Check Node.js version (requires 18+)
   - Verify all dependencies are installed
   - Check for TypeScript errors

2. **API Key Issues**
   - Verify the environment variable is set correctly
   - Check API key permissions and quotas
   - Ensure the key is valid and active

3. **PDF Upload Issues**
   - Check file size limits
   - Verify PDF format compatibility
   - Test with sample documents

4. **Performance Issues**
   - Monitor API response times
   - Check for rate limiting
   - Optimize large document processing

### Debug Commands:

```bash
# Check build locally
npm run build

# Test production build
npm run start

# Check for linting issues
npm run lint

# Verify environment variables
echo $GEMINI_API_KEY
```

## Security Considerations

1. **API Key Protection**
   - Never commit API keys to version control
   - Use environment variables for all sensitive data
   - Rotate API keys regularly

2. **File Upload Security**
   - Validate file types and sizes
   - Implement rate limiting
   - Sanitize user inputs

3. **Data Privacy**
   - Documents are processed in memory only
   - No permanent storage of uploaded files
   - Clear privacy policy for users

## Monitoring and Analytics

Consider implementing:
- Application performance monitoring
- Error tracking and logging
- Usage analytics
- API usage monitoring

## Cost Optimization

1. **API Usage**
   - Monitor Gemini API usage
   - Implement caching where possible
   - Set up usage alerts

2. **Infrastructure**
   - Choose appropriate deployment tier
   - Monitor resource usage
   - Optimize for cost efficiency

## Support and Maintenance

1. **Regular Updates**
   - Keep dependencies updated
   - Monitor for security vulnerabilities
   - Update API integrations as needed

2. **Backup Strategy**
   - Version control for code
   - Environment variable backups
   - Documentation maintenance

---

**Note**: This deployment guide is specifically created for the CodeStorm.AI challenge. For production deployments, additional security, monitoring, and scaling considerations should be implemented.
