npm run dev
# CodeMate - AI Dev Companion

> Your AI-powered development companion for coding, debugging, and file analysis

![CodeMate](https://img.shields.io/badge/Next.js-14-black)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)
![Gemini AI](https://img.shields.io/badge/Gemini-API-purple)

## Features

- **Nova AI Assistant** - Intelligent chatbot powered by Google Gemini API
- **Code Analysis** - Upload and analyze code files with AI-driven insights
- **Dark Futuristic UI** - Beautiful neon purple and cyan theme
- **Dashboard** - Track your coding progress and analytics
- **Articles** - Developer tutorials and best practices
- **Admin Panel** - Manage users, content, and payments
- **Authentication UI** - Ready-to-use login and registration pages

## Quick Start

1. **Clone and Install**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   ```
   Add your Gemini API key to `.env`:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: TailwindCSS + Custom Neon Theme
- **Animation**: Framer Motion
- **AI**: Google Gemini API
- **UI Components**: shadcn/ui
- **Font**: Space Grotesk
- **Language**: TypeScript

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── chat/       # Gemini chat endpoint
│   │   └── upload/     # File upload & analysis
│   ├── auth/
│   │   ├── login/      # Login page
│   │   └── register/   # Registration page
│   ├── chat/           # Chat interface
│   ├── dashboard/      # User dashboard
│   ├── articles/       # Blog articles
│   └── admin/          # Admin panel
├── components/
│   ├── ui/             # UI components (shadcn)
│   ├── navbar.tsx      # Navigation
│   └── footer.tsx      # Footer
└── lib/
    └── utils.ts        # Utilities
```

## Getting Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with Google account
3. Click "Create API Key"
4. Copy and add to `.env`

## Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm start          # Start production server
npm run lint       # Run ESLint
npm run typecheck  # Check TypeScript types
```

## Features in Detail

### Nova AI Chat
- Real-time conversations with AI
- Context-aware responses
- Conversation history
- File upload integration

### Code Analysis
- Upload JavaScript, TypeScript, Python files
- Get AI-powered code reviews
- Receive optimization suggestions
- Identify bugs and security issues

### Dashboard
- Usage statistics
- Recent conversations
- File upload history
- Project insights

### Admin Panel
- User management
- Article management
- Payment tracking
- Analytics overview

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:
- Vercel (Recommended)
- Render
- Netlify

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini API key | Yes |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | No |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key | No |
| `STRIPE_SECRET_KEY` | Stripe secret key (test) | No |
| `JWT_SECRET` | JWT secret for auth | No |

## API Endpoints

### POST `/api/chat`
Chat with Nova AI

**Request:**
```json
{
  "messages": [{"role": "user", "content": "Hello"}],
  "conversationId": "id"
}
```

### POST `/api/upload`
Upload code file for analysis

**Request:** FormData with file

## Future Enhancements

- Database integration with Supabase
- Real authentication system
- Stripe payment integration
- Real-time collaboration
- Code editor integration
- More AI models support

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## License

MIT License - See LICENSE file for details

## Support

Having issues? Check:
- Environment variables are set correctly
- Gemini API key is valid
- Node.js version is compatible (16+)
- All dependencies are installed

---

Built with ❤️ using Next.js and Gemini AI
