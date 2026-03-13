# Cybabot - Deployment Guide

This guide will walk you through deploying Cybabot to production.

## Prerequisites

- Node.js 18+
- Supabase account
- Grok API key (xAI) or OpenAI API key
- Polygon.io or Alpha Vantage API key (optional, for market data)
- Vercel account

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Enter project details:
   - Name: `cybabot`
   - Database Password: Create a strong password
   - Region: Choose closest to your users
4. Wait for project to be created (2-3 minutes)

## Step 2: Set Up Supabase Database

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy the contents of `supabase/schema.sql`
3. Paste and run the SQL script
4. Verify tables were created in **Table Editor**

## Step 3: Configure Authentication

1. Go to **Authentication** → **Providers**
2. Enable **Google** provider:
   - Click Google and enter your Google OAuth credentials
   - Or use Email/Magic Link for simpler setup

## Step 4: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New..." → "Project"
3. Import your GitHub repository (or deploy from ZIP)
4. Configure environment variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
GROK_API_KEY=your_grok_api_key
OPENAI_API_KEY=your_openai_api_key
POLYGON_API_KEY=your_polygon_api_key
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

5. Click "Deploy"

## Step 5: Configure Redirect URLs

In Supabase dashboard:
1. Go to **Authentication** → **URL Configuration**
2. Add your Vercel URL:
   - Site URL: `https://your-app.vercel.app`
   - Redirect URLs: `https://your-app.vercel.app/auth/callback`

## Step 6: Verify Deployment

1. Open your Vercel URL
2. Test the landing page loads
3. Try logging in with Google or email
4. Navigate to the dashboard
5. Test the AI chat by typing a trading idea

## Optional: Set Up CrewAI Backend

For production use with the full 5-agent system, deploy a CrewAI backend:

1. Create a Python project with CrewAI
2. Define the 5 agents (Hypothesis Designer, Data Scout, Backtesting Agent, Performance Analysis, Notebook Assembler)
3. Deploy to Railway, Render, or Fly.io
4. Update the API route to call your CrewAI backend

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role (for admin operations) |
| `GROK_API_KEY` | No* | xAI Grok API key |
| `OPENAI_API_KEY` | No* | OpenAI API key (fallback) |
| `ANTHROPIC_API_KEY` | No | Anthropic Claude key |
| `POLYGON_API_KEY` | No | Polygon.io for market data |
| `ALPHA_VANTAGE_API_KEY` | No | Alpha Vantage for market data |
| `NEXT_PUBLIC_APP_URL` | Yes | Your app's URL |

*At least one AI API key is required.

## Troubleshooting

### "Module not found" errors
Run `npm install` locally and ensure all dependencies are in `package.json`

### Authentication issues
- Verify redirect URLs in Supabase
- Check Supabase anon key is correct

### AI not responding
- Verify API keys are set in Vercel
- Check API key has credits available

### Database errors
- Run schema.sql in Supabase SQL Editor
- Check RLS policies are enabled

## Production Checklist

- [ ] SSL/HTTPS enabled (automatic with Vercel)
- [ ] Environment variables configured
- [ ] Authentication working
- [ ] Database tables created
- [ ] Templates seeded
- [ ] Custom domain configured (optional)
- [ ] Analytics added (optional)

## Support

- Discord: https://discord.gg/cybabot
- Email: support@cybabot.dev

## License

MIT License - See LICENSE file for details.
