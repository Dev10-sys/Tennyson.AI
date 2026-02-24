# Tennyson

A next-generation conversational platform featuring multiple distinct personalities powered by advanced language models.

## Overview

Tennyson is a modern web application that provides users with access to thirteen unique conversational companions, each with their own personality, speaking style, and areas of expertise. Built with cutting-edge web technologies, it offers a seamless and personalized chat experience with persistent memory across conversations.

## Key Features

### Multiple Personalities

The platform includes thirteen distinct companions inspired by beloved characters:

- **Hinata** - Gentle and supportive, offers encouragement and emotional support
- **Naruto** - Energetic and determined, never gives up and motivates others
- **Gojo** - Confident mentor with playful wisdom and deep insights
- **Luffy** - Free-spirited and loyal, values friendship above all
- **Zoro** - Disciplined warrior focused on improvement and strength
- **Light** - Strategic genius with analytical thinking and logical approach
- **Senku** - Scientific mind who solves problems through logic and reason
- **Loki** - Clever strategist who sees multiple perspectives
- **Shanks** - Wise mentor with calm and balanced guidance
- **Nami** - Practical and smart with realistic advice
- **Robin** - Knowledgeable and calm with thoughtful insights
- **Goku** - Pure-hearted warrior always seeking improvement
- **JARVIS** - Super intelligent system with efficient problem-solving

### Personalization

- Customize companion names to your preference
- Filter companions by gender (male, female, neutral)
- Switch between companions mid-conversation
- Each companion remembers context from previous interactions

### Advanced Capabilities

- Real-time streaming responses for natural conversation flow
- Multi-format file upload support (images and documents)
- Persistent conversation memory using advanced memory systems
- Message editing and regeneration
- Local conversation storage for privacy
- Responsive design optimized for all devices

## Technology Stack

### Frontend
- Next.js 15.2 with App Router architecture
- React 19 with concurrent features
- TypeScript 5 for type safety
- TailwindCSS 4.1 for modern styling

### Backend Services
- Google Gemini 2.0 for natural language processing
- Mem0 for intelligent memory management
- Cloudinary for media storage and delivery
- Vercel platform for deployment

### UI Components
- ShadCN/UI component library
- Radix UI primitives for accessibility
- Lucide React icon system
- Custom gradient design system

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm package manager
- API keys for required services

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env.local
   ```

4. Add your API keys to `.env.local`:
   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_key_here
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   MEM0_API_KEY=your_mem0_key
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open http://localhost:3000 in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run code linting
- `npm run type-check` - Validate TypeScript types

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── chat/         # Chat endpoint
│   │   ├── memories/     # Memory management
│   │   └── upload/       # File upload
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main application
├── src/
│   ├── components/       # React components
│   │   ├── avatar/      # Avatar system
│   │   ├── chat/        # Chat interface
│   │   ├── common/      # Shared components
│   │   ├── layout/      # Layout components
│   │   └── ui/          # UI primitives
│   ├── config/          # Configuration
│   │   └── avatars.ts   # Avatar definitions
│   ├── lib/             # Utilities
│   ├── types/           # TypeScript types
│   └── hooks/           # Custom React hooks
└── public/              # Static assets
```

## Environment Variables

Required environment variables for deployment:

```env
GOOGLE_GENERATIVE_AI_API_KEY    # Google Gemini API key
CLOUDINARY_CLOUD_NAME           # Cloudinary cloud name
CLOUDINARY_API_KEY              # Cloudinary API key
CLOUDINARY_API_SECRET           # Cloudinary API secret
MEM0_API_KEY                    # Mem0 memory system key
```

## Deployment

The application is optimized for deployment on Vercel:

1. Push your code to a Git repository
2. Import the project in Vercel dashboard
3. Add environment variables in project settings
4. Deploy

Alternatively, use the Vercel CLI:

```bash
vercel --prod
```

## Features in Detail

### Conversation Memory

The platform uses Mem0 to maintain context across conversations. Each companion remembers previous interactions, preferences, and important details shared by users, creating a more personalized and coherent experience.

### File Upload

Users can upload images and documents during conversations. The system supports:
- Images: JPEG, PNG, GIF, WebP
- Documents: PDF, Word, Text, Markdown
- Maximum file size: 10MB

### Avatar System

Each companion has:
- Unique personality traits and speaking style
- Custom system prompts for consistent behavior
- Distinct visual representation with color coding
- Specialized areas of expertise

### Responsive Design

The interface adapts seamlessly to different screen sizes:
- Desktop: Full sidebar with conversation history
- Mobile: Collapsible navigation with touch-optimized controls
- Tablet: Optimized layout for medium screens

## Browser Support

- Chrome/Edge (latest versions)
- Firefox (latest versions)
- Safari (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Code splitting for optimal bundle size
- Lazy loading of components
- Image optimization through Cloudinary
- Efficient rendering with React 19 features
- Streaming responses for immediate feedback

## Security

- Environment variables protected server-side
- Input validation on all endpoints
- File type and size restrictions
- Secure API communication
- HTTPS enforcement in production

## License

MIT License - see LICENSE file for details

## Contributing

Contributions are welcome. Please ensure:
- Code follows existing style guidelines
- TypeScript types are properly defined
- Components are tested
- Documentation is updated

## Support

For issues or questions:
- Check existing documentation
- Review closed issues
- Open a new issue with detailed information

---

Built with modern web technologies and best practices for a seamless conversational experience.
