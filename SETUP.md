# CM Transmission — Local Setup Guide

## 1. Install dependencies

```powershell
cd "e:\CM Transmission\The Website"
npm install
```

Packages installed: `next`, `react`, `framer-motion`, `@supabase/supabase-js`, `twilio`, `resend`, `lucide-react`, `react-lottie-player`, `tailwindcss`.

## 2. Environment variables

Copy the example file and fill in your keys:

```powershell
copy .env.local.example .env.local
```

Edit `.env.local` with real values from Supabase, Twilio, and Resend dashboards.

## 3. Supabase database

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. Copy **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
4. Copy **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` (never expose client-side).

## 4. Twilio SMS

1. Create account at [twilio.com](https://www.twilio.com).
2. Buy a phone number with SMS capability.
3. Set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER`.
4. Set `SHOP_OWNER_PHONE=+12147833487` (or your mobile).

## 5. Resend email

1. Create account at [resend.com](https://resend.com).
2. Verify your sending domain.
3. Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` (must use verified domain).

## 6. Run dev server in Cursor

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 7. Production build

```powershell
npm run build
npm start
```

Deploy to Vercel and add the same env vars in the project settings.
