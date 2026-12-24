# Supabase Connectivity - How It Works

## 🔄 Connection Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                      YOUR APPLICATION                            │
│                                                                  │
│  ┌──────────────┐         ┌──────────────┐                     │
│  │  Next.js App │────────▶│  lib/        │                     │
│  │  Components  │         │  supabase.ts │                     │
│  └──────────────┘         └──────┬───────┘                     │
│                                   │                              │
│                                   │ reads                        │
│                                   ▼                              │
│                           ┌──────────────┐                      │
│                           │  .env file   │                      │
│                           │              │                      │
│                           │  URL + KEY   │                      │
│                           └──────────────┘                      │
└─────────────────────────────────┬───────────────────────────────┘
                                  │
                                  │ HTTPS Request
                                  │ (with anon key)
                                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SUPABASE CLOUD                               │
│                                                                  │
│  ┌──────────────┐         ┌──────────────┐                     │
│  │   API Layer  │────────▶│  PostgreSQL  │                     │
│  │  (validates  │         │   Database   │                     │
│  │   anon key)  │         │              │                     │
│  └──────────────┘         └──────────────┘                     │
│                                   │                              │
│                           Your Tables:                           │
│                           • leads                                │
│                           • survey_submissions                   │
│                           • events                               │
│                           • email_sends                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## 📍 Current Setup (In Bolt)

### What's Working Now

✅ **Environment variables are set**
- Location: `.env` file in project root
- Variables:
  - `NEXT_PUBLIC_SUPABASE_URL=https://api.example.com`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...`

✅ **Supabase client is configured**
- File: `lib/supabase.ts`
- Creates connection using environment variables
- Exported as `supabase` singleton

✅ **Database tables exist**
- All 5 tables created via migrations
- RLS policies enabled
- Foreign keys set up correctly

✅ **App is using Supabase**
- ReadinessQuiz component tracks leads
- Early access page tracks signups
- Events are logged
- Email queue is populated

## 🔄 After Cloning (New Environment)

### What WON'T Work

❌ **No `.env` file**
```
Why: .env is in .gitignore (security best practice)
Result: App can't connect to Supabase
Error: "Failed to fetch" or "Invalid API key"
```

❌ **No environment variables**
```
Why: Not in git repository
Result: supabase.ts can't initialize client
Error: undefined URL or key
```

### What WILL Work

✅ **All code files**
- Components
- Helper functions
- Type definitions
- Supabase client setup code

✅ **Database structure** (if using same Supabase project)
- Tables already exist
- Data is preserved
- Migrations don't need to re-run

## 🛠️ Setup Process After Cloning

### Step-by-Step Connection Setup

```bash
# 1. Clone the repo
git clone <your-repo>
cd <project-folder>

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env

# 4. Edit .env with your credentials
nano .env  # or use any text editor

# Add these lines with YOUR values:
NEXT_PUBLIC_SUPABASE_URL=https://api.example.com
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...

# 5. Save and run
npm run dev
```

### Where to Get Credentials

1. **Go to:** https://supabase.com/dashboard
2. **Select** your project
3. **Navigate to:** Settings → API
4. **Copy:**
   - Project URL (under "Project URL")
   - anon public key (under "Project API keys")

### Visual: Where to Find Keys

```
Supabase Dashboard
└── Your Project
    └── Settings (gear icon)
        └── API
            ├── Project URL: https://api.example.com
            └── Project API keys
                ├── anon public (✓ use this)
                └── service_role (❌ don't use in frontend)
```

## 🔐 Security Model

### Environment Variables (.env)

```
┌─────────────────────────────────────┐
│        .env file (LOCAL)            │
│  ─────────────────────────────────  │
│  NOT in git repository              │
│  Each developer has their own copy  │
│  Each environment has its own       │
└─────────────────────────────────────┘

Why it's NOT in git:
• Security: Prevents credential leaks
• Flexibility: Different values per environment
• Best Practice: Industry standard
```

### What's Safe to Commit

✅ **Safe (already in git):**
- `.env.example` (template without real values)
- `lib/supabase.ts` (setup code)
- All React components
- Database migration files (SQL)

❌ **Never commit:**
- `.env` (actual credentials)
- Any file with real API keys
- Service role keys
- Database passwords

## 🌍 Different Environments

### Development (Local)

```
Your Computer
├── .env (your Supabase dev project)
└── npm run dev
    └── Connects to: your-service.example.com
```

### Staging (Team Testing)

```
Vercel/Netlify
├── Environment Variables (Staging Supabase)
└── Deployed App
    └── Connects to: your-service.example.com
```

### Production (Live Users)

```
Vercel/Netlify
├── Environment Variables (Production Supabase)
└── Deployed App
    └── Connects to: your-service.example.com
```

## 🔄 Connection Lifecycle

### 1. App Starts

```javascript
// lib/supabase.ts runs
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Creates client
export const supabase = createClient(supabaseUrl, supabaseKey)
```

### 2. Component Uses Supabase

```javascript
// components/home-v2/ReadinessQuiz.tsx
import { supabase } from '@/lib/supabase'

// Makes request
const { data } = await supabase.from('leads').insert(...)
```

### 3. Request Goes to Supabase

```
HTTP Request
├── URL: https://api.example.com/rest/v1/leads
├── Headers:
│   ├── apikey: eyJ... (anon key)
│   └── Authorization: Bearer eyJ...
└── Body: { lead data }
```

### 4. Supabase Validates

```
Supabase API
├── Validates anon key ✓
├── Checks RLS policies ✓
├── Inserts into PostgreSQL ✓
└── Returns success
```

## 🧪 Testing Connection

### Quick Test (Browser Console)

```javascript
// Check if env variables are loaded
console.log('URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)

// Check localStorage
localStorage.getItem('willcraft_anonymous_id')
```

### Test Database Connection

Visit: `/test-leads` page and click "Fetch All Data"

**Expected Results:**

✅ **Connection working:**
- Shows RLS error (this is GOOD - security is working)
- Or shows data (if you're authenticated)

❌ **Connection broken:**
- Shows "Failed to fetch"
- Console error: "Invalid API key"
- Check your .env file

## 📊 Monitoring Connection

### Check Supabase Dashboard

1. **Go to:** Dashboard → Database → Tables
2. **Verify:** Tables exist (leads, events, etc.)
3. **Check:** Recent data in table rows

### Check Application

1. **Visit:** `/test-leads`
2. **Complete:** Quiz on homepage
3. **Verify:** Data appears in dashboard/Supabase

### Troubleshooting Connection Issues

```
Problem: "Failed to fetch"
├── Check: .env file exists
├── Check: Values are correct (no quotes, no spaces)
├── Check: Server restarted after .env changes
└── Fix: Restart with npm run dev

Problem: "Invalid API key"
├── Check: Using anon key (not service_role)
├── Check: No typos in key
├── Check: Key is for correct project
└── Fix: Copy fresh key from dashboard

Problem: "Table doesn't exist"
├── Check: Migrations were run
├── Check: Connected to correct project
└── Fix: Run migrations in SQL Editor
```

## ✅ Verification Checklist

After cloning and setup:

- [ ] `.env` file created
- [ ] Supabase URL added to .env
- [ ] Supabase anon key added to .env
- [ ] `npm install` completed
- [ ] `npm run dev` starts without errors
- [ ] Can visit localhost:3000
- [ ] localStorage shows anonymous_id
- [ ] Quiz submission works
- [ ] `/test-leads` page loads
- [ ] Database queries work (or show RLS error)

## 🎓 Summary

**Current Setup (Bolt):**
Everything is connected and working. Migrations are applied, tables exist, data is being tracked.

**After Cloning:**
You need to recreate the `.env` file with your Supabase credentials. Everything else is preserved in git.

**The Connection:**
App → .env → Supabase Client → Supabase API → PostgreSQL Database

**Key Point:**
The database and tables still exist in Supabase. You just need to tell your new local app HOW to connect to them (via .env file).
