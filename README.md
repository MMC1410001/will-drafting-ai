# Acmewill.ai

> **Sanitised reference implementation.** This is a public copy of a private client project. Client, product and people names, hosts, keys and all data are replaced with made-up values; no client data, screenshots or source files are included. Git history starts fresh.


An AI-powered estate planning platform that helps users create comprehensive wills with guidance from Shraddha, an empathetic AI companion.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- A Supabase account and project
- Git

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd acmewill-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   # Copy the example env file
   cp .env.example .env

   # Edit .env and add your Supabase credentials
   # Get them from: https://supabase.com/dashboard/project/_/settings/api
   ```

4. **Apply database migrations**
   - Go to your Supabase Dashboard > SQL Editor
   - Run the SQL files from `supabase/migrations/` in order
   - Or use Supabase CLI: `supabase db push`

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open the app**
   - Visit: http://localhost:3000
   - Test tracking: http://localhost:3000/test-leads

## 📚 Documentation

- **[Deployment Guide](./DEPLOYMENT_GUIDE.md)** - Complete setup instructions
- **[Quick Test Guide](./QUICK_TEST_GUIDE.md)** - 5-minute testing walkthrough
- **[Testing Lead Tracking](./TESTING_LEAD_TRACKING.md)** - Comprehensive testing guide

## 🏗️ Tech Stack

- **Framework:** Next.js 13 (App Router)
- **UI:** React, TailwindCSS, shadcn/ui
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth (Phase 2)
- **Hosting:** Vercel (recommended)

## 📊 Features

### Lead Tracking System
- Anonymous visitor tracking via localStorage
- UTM parameter capture for marketing attribution
- Google Analytics client ID integration
- Complete user journey tracking

### Data Management
- **Leads:** Anonymous and identified user tracking
- **Survey Submissions:** Quiz responses with multi-select support
- **Events:** Page views, button clicks, conversions
- **Email Queue:** Async email sending system

### Security
- Row Level Security (RLS) policies on all tables
- Environment variables for sensitive data
- DPDP Act compliance ready

## 🗂️ Project Structure

```
├── app/                    # Next.js app directory
│   ├── page.tsx           # Homepage with quiz
│   ├── early-access/      # Early access signup page
│   └── test-leads/        # Testing dashboard
├── components/            # React components
│   ├── home-v2/          # Homepage sections
│   └── ui/               # shadcn/ui components
├── lib/                  # Utilities and helpers
│   ├── supabase.ts       # Supabase client
│   ├── lead-tracking.ts  # Lead management functions
│   └── types/            # TypeScript types
├── supabase/
│   └── migrations/       # Database migrations
└── .env.example          # Environment variables template
```

## 🧪 Testing

### Manual Testing

1. **Test Anonymous Tracking**
   - Visit homepage
   - Check localStorage for `willcraft_anonymous_id`

2. **Test Quiz Flow**
   - Complete the "Are You Will-Ready?" quiz
   - Provide email when prompted
   - Check success message

3. **Test Dashboard**
   - Visit `/test-leads`
   - Click "Fetch All Data"
   - Verify lead, events, and survey data

### Database Queries

Check data in Supabase SQL Editor:

```sql
-- View all leads
SELECT * FROM leads ORDER BY first_seen_at DESC LIMIT 10;

-- View survey submissions with lead info
SELECT s.*, l.email
FROM survey_submissions s
JOIN leads l ON l.id = s.lead_id
ORDER BY s.created_at DESC;

-- View events timeline
SELECT e.name, e.occurred_at, l.email
FROM events e
JOIN leads l ON l.id = e.lead_id
ORDER BY e.occurred_at DESC
LIMIT 20;
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

### Other Platforms

Works with any Next.js hosting provider:
- Netlify
- Railway
- AWS Amplify
- Render

Make sure to set the same environment variables.

## 🔒 Security

- `.env` is in `.gitignore` (never commit credentials)
- All database tables have RLS policies enabled
- Anonymous users can only insert their own data
- Authenticated users (admin) can view all data
- Service role required for email sending

## 📈 Database Schema

### Core Tables

- **profiles** - User profiles (Phase 2: auth integration)
- **leads** - Lead tracking with UTM attribution
- **survey_submissions** - Quiz responses
- **email_sends** - Email queue for async processing
- **events** - User behavior analytics

### Relationships

```
leads (1) ──→ (many) survey_submissions
leads (1) ──→ (many) events
leads (1) ──→ (many) email_sends
profiles (1) ──→ (many) leads [Phase 2]
```

## 🛠️ Development

### Build Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Type checking
npm run typecheck

# Linting
npm run lint
```

### Key Files

- `lib/lead-tracking.ts` - Lead management functions
- `lib/supabase.ts` - Supabase client setup
- `lib/types/database.ts` - TypeScript types
- `components/home-v2/ReadinessQuiz.tsx` - Quiz component

## 📝 Environment Variables

Required variables in `.env`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://api.example.com
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
```

Get these from: Supabase Dashboard > Settings > API

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

[Your License Here]

## 🆘 Support

For issues and questions:
1. Check [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
2. Review troubleshooting section
3. Check Supabase dashboard for errors
4. Review browser console for client-side errors

## 🎯 Roadmap

- [x] Lead tracking system
- [x] Survey/quiz functionality
- [x] UTM attribution
- [x] Event tracking
- [x] Email queue
- [ ] Email sending worker
- [ ] User authentication (Phase 2)
- [ ] Profile linking (Phase 2)
- [ ] Admin dashboard
- [ ] Email templates
- [ ] Analytics dashboard

## 📞 Contact

[Your Contact Information]
