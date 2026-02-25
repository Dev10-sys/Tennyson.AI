# 🤖 Tennyson.AI

> An intelligent conversational AI platform with multiple distinct personalities powered by advanced language models.

## ✨ Overview

Tennyson.AI is a modern web application that provides users with access to multiple unique conversational companions, each with their own personality, speaking style, and areas of expertise. Built with cutting-edge web technologies, it offers a seamless and personalized chat experience with persistent memory across conversations.

## 🎯 Key Features

- **🎭 Multiple AI Personalities** - Interact with distinct AI companions, each with unique traits and expertise
- **💾 Persistent Memory** - Conversations are remembered across sessions using advanced memory systems
- **📁 File Upload Support** - Share images and documents during conversations
- **⚡ Real-time Streaming** - Natural conversation flow with streaming responses
- **📱 Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **✏️ Message Management** - Edit and regenerate messages as needed
- **🔒 Local Storage** - Privacy-focused conversation storage

## 🛠️ Technology Stack

### Frontend

- **Next.js** 15.2 with App Router
- **React** 19
- **TypeScript** 5
- **TailwindCSS** 4.1
- **ShadCN/UI** Components

### Backend & Services

- **Google Gemini** 2.0 API
- **Mem0** for memory management
- **Cloudinary** for media storage
- **Vercel** for deployment

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Dev10-sys/Tennyson.AI.git
cd Tennyson.AI
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

4. Add your API keys to `.env.local`:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
MEM0_API_KEY=your_mem0_key
```

5. Start development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## 📂 Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── src/
│   ├── components/        # React components
│   ├── config/            # Configuration
│   ├── hooks/             # Custom hooks
│   ├── lib/               # Utilities
│   └── types/             # TypeScript types
└── public/                # Static assets
```

## 🔐 Environment Variables

```env
GOOGLE_GENERATIVE_AI_API_KEY    # Google Gemini API key
CLOUDINARY_CLOUD_NAME           # Cloudinary cloud name
CLOUDINARY_API_KEY              # Cloudinary API key
CLOUDINARY_API_SECRET           # Cloudinary API secret
MEM0_API_KEY                    # Mem0 API key
```

## 🌐 Deployment

Deploy on Vercel:

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Add environment variables
4. Deploy

Or use Vercel CLI:

```bash
vercel --prod
```

## 🌍 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 📄 License

MIT License

## 💬 Support

For issues or questions, please open an issue on GitHub.

---

Built with modern web technologies for a seamless conversational experience. ✨
