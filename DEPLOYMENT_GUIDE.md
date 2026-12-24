# Deployment Guide - Supabase Connectivity

## 🎯 Overview

When you clone this repo, the Supabase connection will NOT work automatically because:
- `.env` file is NOT committed to git (for security)
- Environment variables need to be set in your new environment
- Database migrations may need to be applied

## 📋 Prerequisites

You need:
1. Access to your Supabase project dashboard
2. Supabase project URL and API keys
3. Node.js installed (v18 or higher)

## 🚀 Setup Instructions

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd <your-project-directory>
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Get Your Supabase Credentials

Go to your Supabase project dashboard:
1. Visit: https://supabase.com/dashboard/project/_
2. Go to **Settings** > **API**
3. Copy these values:
   - **Project URL** (looks like: `https://api.example.com`)
   - **anon public key** (long JWT token starting with `eyJ...`)

### Step 4: Create `.env` File

Create a new file called `.env` in the root directory:

```bash
touch .env
```

Add these lines (replace with YOUR actual values):

```env
NEXT_PUBLIC_SUPABASE_URL=https://api.example.com
NEXT_PUBLIC_SUPABASE_ANON_KEY=REDACTED
```

### Step 5: Verify Database Tables

Check if tables exist in your Supabase project:

1. Go to Supabase Dashboard > **Table Editor**
2. Look for these tables:
   - `profiles`
   - `leads`
   - `survey_submissions`
   - `email_sends`
   - `events`

**If tables DON'T exist:**
- The migrations need to be applied
- See "Database Migration" section below

**If tables DO exist:**
- You're good to go! Skip to Step 6

### Step 6: Run the Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

### Step 7: Test the Connection

1. Go to: http://localhost:3000/test-leads
2. Click "Fetch All Data"
3. If you see "Error: ... RLS ..." - that's actually GOOD! It means connection works
4. Complete the quiz on homepage
5. Go back to `/test-leads` - you should see your data

## 🗄️ Database Migration

### Option A: Using Supabase Dashboard (Recommended)

If tables don't exist, apply migrations manually:

1. Go to: Supabase Dashboard > **SQL Editor**
2. Open each migration file from `supabase/migrations/` folder:
   - `20251022131447_create_early_access_submissions.sql`
   - `20251023000000_create_quiz_results.sql`
   - `20251027135507_create_lead_management_schema.sql`
3. Copy the SQL content
4. Paste into SQL Editor
5. Click **Run**
6. Repeat for each migration file

### Option B: Using Supabase CLI

If you have Supabase CLI installed:

```bash
# Install CLI (if not already installed)
npm install -g supabase

# Link to your project
supabase link --project-ref mwnfjrvajywrlzupglxm

# Push migrations
supabase db push
```

## 🌐 Deployment to Production

### Vercel Deployment

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to: https://vercel.com
   - Click "Import Project"
   - Select your GitHub repo
   - Add Environment Variables:
     - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase URL
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your anon key
   - Click "Deploy"

3. **Test Production**
   - Visit your deployed URL
   - Complete the quiz
   - Check Supabase dashboard to see data

### Other Platforms (Netlify, Railway, etc.)

Same process:
1. Connect your GitHub repo
2. Set environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy

## 🔒 Security Best Practices

### DO ✅

- Keep `.env` in `.gitignore` (already done)
- Use environment variables for all sensitive data
- Never commit API keys to git
- Use Supabase RLS policies (already configured)
- Rotate keys if accidentally exposed

### DON'T ❌

- Don't commit `.env` file
- Don't hardcode API keys in source code
- Don't share `.env` file publicly
- Don't use production keys in development

## 🆘 Troubleshooting

### Error: "Failed to fetch"

**Cause:** Supabase credentials are missing or wrong

**Fix:**
1. Check `.env` file exists
2. Verify URL and key are correct
3. Restart dev server: `npm run dev`

### Error: "relation 'leads' does not exist"

**Cause:** Database tables not created

**Fix:**
1. Apply migrations (see "Database Migration" section)
2. Check Supabase dashboard > Table Editor

### Error: "Invalid API key"

**Cause:** Wrong anon key in `.env`

**Fix:**
1. Go to Supabase Dashboard > Settings > API
2. Copy the **anon public** key (not service_role!)
3. Update `.env` file
4. Restart server

### Connection works in Bolt but not locally

**Cause:** Environment variables not set

**Fix:**
1. Create `.env` file with correct credentials
2. Make sure file is in project root
3. Restart dev server

## 📊 Verify Everything Works

Run these checks:

1. ✅ **Environment variables set**
   ```bash
   cat .env
   # Should show your Supabase URL and key
   ```

2. ✅ **Dependencies installed**
   ```bash
   npm list @supabase/supabase-js
   # Should show version 2.x.x
   ```

3. ✅ **Database tables exist**
   - Check Supabase Dashboard > Table Editor
   - Should see: leads, events, survey_submissions, etc.

4. ✅ **App builds successfully**
   ```bash
   npm run build
   # Should complete without errors
   ```

5. ✅ **Connection works**
   - Run dev server
   - Visit /test-leads
   - Click "Fetch All Data"
   - Should connect (even if you get RLS error)

## 🎓 Understanding the Architecture

```
Your App (Next.js)
       ↓
.env file (local)
       ↓
Supabase Client (lib/supabase.ts)
       ↓
Supabase API (https://api.example.com)
       ↓
PostgreSQL Database (your tables)
```

When you clone:
- ❌ `.env` file is NOT copied (security)
- ✅ Code files ARE copied
- ✅ Supabase client setup IS copied (lib/supabase.ts)
- ? Database tables MIGHT exist (depends on when migrations ran)

You need to:
1. Create `.env` with YOUR credentials
2. Ensure database tables exist (run migrations if needed)
3. Install dependencies
4. Run the app

## 📝 Quick Setup Checklist

- [ ] Clone repository
- [ ] Run `npm install`
- [ ] Create `.env` file with Supabase credentials
- [ ] Verify database tables exist in Supabase
- [ ] Run `npm run dev`
- [ ] Test at http://localhost:3000/test-leads
- [ ] Complete quiz to create test data
- [ ] Verify data appears in Supabase dashboard

## 🤝 Team Collaboration

When working with a team:

1. **Share credentials securely:**
   - Use password manager
   - Or use environment variable management tools
   - Never commit `.env` to git

2. **Document the setup:**
   - Share this guide with team
   - Update if credentials change

3. **Use separate Supabase projects:**
   - Development project (team shared)
   - Staging project (for testing)
   - Production project (for live users)

## 🎉 You're Done!

If you followed all steps, your app should now:
- ✅ Connect to Supabase
- ✅ Track anonymous leads
- ✅ Store survey submissions
- ✅ Queue emails
- ✅ Track events

Test the full flow:
1. Complete the quiz → Check /test-leads
2. Submit early access → Check Supabase dashboard
3. Verify all data is properly linked

Need help? Check the troubleshooting section above!
