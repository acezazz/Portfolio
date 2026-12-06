# Visitor counter setup

The counter counts approximately one visit per browser per 24 hours using a cookie. It is a visit count, not an exact count of unique people: cleared cookies, different devices, bots, and direct requests can change the total. The browser sends no personal profile information to the counter.

1. Create a Supabase project that you control.
2. In its SQL Editor, run `docs/visitor-counter.sql`. This creates a counter table and function in the project; inspect the SQL before running it.
3. Create `.env.local` in the Next.js project root with:

   SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY

   Find these values in your Supabase project settings. The service role key is a secret: do not commit it, share it, or use a `NEXT_PUBLIC_` prefix. The existing `.gitignore` ignores `.env.local`.
4. Restart `npm run dev`. On Vercel, configure the same environment variables for the deployment and redeploy. The counter remains hidden until the server can reach the configured database.

The server-only endpoint uses the service role to call the SQL function; normal public database roles cannot execute it. A server runtime is required (not a static-only export). The endpoint and cookie do not prevent deliberate inflation; add rate limiting or use a dedicated analytics product if trustworthy analytics become necessary.
