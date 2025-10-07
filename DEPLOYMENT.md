# CodeMate Deployment Guide

## Project Overview

CodeMate is an AI-powered development companion built with Next.js 14, featuring:
- AI chatbot "Nova" powered by Gemini API
- Code file analysis and debugging assistance
- User authentication system
- Dashboard with analytics
- Blog/articles section
- Admin panel

## Tech Stack

- **Frontend**: Next.js 14, TailwindCSS, Framer Motion
- **AI**: Google Gemini API
- **Styling**: Dark futuristic theme with neon purple and cyan
- **Font**: Space Grotesk

## Environment Variables

Copy `.env.example` to `.env` and configure the following:

```env
# Supabase (Optional - for future database integration)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key

# Gemini AI (Required for chatbot)
GEMINI_API_KEY=your_gemini_api_key

# Stripe (Optional - for payments)
STRIPE_SECRET_KEY=sk_test_your_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key

# JWT (For future authentication)
JWT_SECRET=your_random_secret_string
```

## Getting Your API Keys

### Gemini API Key (Required)
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and add it to your `.env` file

### Stripe API Keys (Optional)
1. Visit [Stripe Dashboard](https://dashboard.stripe.com/register)
2. Create an account or log in
3. Navigate to Developers → API Keys
4. Copy test mode keys for development

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the recommended platform as it's built by the Next.js team.

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Configure environment variables (copy from `.env`)
   - Click "Deploy"

3. **Add Environment Variables**
   - Go to Project Settings → Environment Variables
   - Add all variables from your `.env` file
   - Redeploy the project

### Option 2: Render

1. **Create New Web Service**
   - Visit [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

2. **Configure Build Settings**
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Environment: Node

3. **Add Environment Variables**
   - Add all variables from your `.env` file
   - Click "Create Web Service"

### Option 3: Netlify

1. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify init
   netlify deploy --prod
   ```

2. **Or via Netlify Dashboard**
   - Visit [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder
   - Add environment variables in Site Settings

## Build Commands

- **Development**: `npm run dev`
- **Build**: `npm run build`
- **Start**: `npm start`
- **Lint**: `npm run lint`
- **Type Check**: `npm run typecheck`

## Features Overview

### 1. Home Page
- Animated landing page with feature showcase
- Call-to-action buttons
- Dark futuristic design with neon effects

### 2. Authentication (UI Only - No Backend)
- Login page (`/auth/login`)
- Register page (`/auth/register`)
- Ready for backend integration

### 3. Chat Interface (`/chat`)
- Real-time chat with Nova AI assistant
- File upload for code analysis
- Conversation history
- Powered by Gemini API

### 4. Dashboard (`/dashboard`)
- User statistics and analytics
- Recent conversations
- Recent file uploads
- Project insights

### 5. Articles (`/articles`)
- Developer tutorials and guides
- Search functionality
- Category filtering

### 6. Admin Panel (`/admin`)
- User management
- Article management
- Payment tracking
- Analytics overview

## API Routes

### POST `/api/chat`
Chat with Nova AI assistant using Gemini API

**Request Body:**
```json
{
  "messages": [
    { "role": "user", "content": "Your message" }
  ],
  "conversationId": "unique-id"
}
```

### POST `/api/upload`
Upload and analyze code files

**Request:** FormData with file

**Response:**
```json
{
  "filename": "file.js",
  "analysis": "AI analysis result"
}
```

## Folder Structure

```
/app
  /api
    /chat         # Chat API endpoint
    /upload       # File upload endpoint
  /auth
    /login        # Login page
    /register     # Register page
  /chat           # Chat interface
  /dashboard      # User dashboard
  /articles       # Blog articles
  /admin          # Admin panel
/components
  /ui             # shadcn/ui components
  navbar.tsx      # Navigation bar
  footer.tsx      # Footer
/lib
  utils.ts        # Utility functions
```

## Troubleshooting

### Gemini API Not Working
- Verify your API key is correct in `.env`
- Check you haven't exceeded the free tier limits
- Ensure the key has appropriate permissions

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`
- Check for TypeScript errors: `npm run typecheck`

### Styling Issues
- Ensure TailwindCSS is properly configured
- Check that `globals.css` is imported in `layout.tsx`
- Clear browser cache

## Next Steps

1. **Add Database Integration**
   - Connect Supabase for data persistence
   - Implement user authentication with Supabase Auth
   - Store conversations and file uploads

2. **Implement Real Authentication**
   - Set up JWT authentication
   - Add protected routes
   - Implement session management

3. **Add Stripe Payments**
   - Configure Stripe checkout
   - Create subscription plans
   - Handle webhooks

4. **Enhance Features**
   - Add more AI capabilities
   - Implement real-time collaboration
   - Add code editor integration

## Support

For issues or questions:
- Check the documentation
- Review error logs in console
- Ensure all environment variables are set correctly

## License

MIT License - Feel free to use this project for learning and development.
