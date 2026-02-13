# Deployment Guide for Eqcord

## Important Warning: Vercel & Socket.io

This project uses a custom Socket.io server integrated with Next.js API routes (`src/pages/api/socket/io.ts`).
**Vercel Serverless Functions do NOT support long-running WebSocket connections.**

If you deploy this project to Vercel:
- The website (UI, Auth, Database calls) will work.
- **Real-time Chat and DMs will likely FAIL** or be extremely unreliable (falling back to polling, which Vercel may also kill).

### Recommended Alternatives

For a fully functional app with Real-time features, consider deploying to:
- **Railway**: Supports persistent Node.js servers (ideal for Socket.io).
- **Render**: Similar to Railway, easy to setup.
- **Heroku**: Classic option for Node apps.
- **VPS (DigitalOcean/Hetzner)**: Full control, run via Docker or PM2.

---

## Deploying to Vercel (If you still want to)

If you just want to host the UI and don't mind broken chat, or if you plan to host the socket server separately:

1.  **Push to GitHub**: Ensure your code is in a GitHub repository.
2.  **Import to Vercel**: 
    - Go to Vercel Dashboard.
    - "Add New" -> "Project" -> Select your repo.
3.  **Environment Variables**:
    You MUST add the following variables in Vercel Project Settings:
    
    - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: (From Clerk Dashboard)
    - `CLERK_SECRET_KEY`: (From Clerk Dashboard)
    - `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`
    - `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`
    - `DATABASE_URL`: **Must be a cloud database connection string** (e.g., Neon.tech, Supabase, Railway Postgres). Do NOT use `file:./dev.db` or local localhost URLs.
    - `NEXT_PUBLIC_SITE_URL`: `https://eqcord.vercel.app` (or your custom domain)

4.  **Database Migration**:
    - Build setting command overrides might be needed to run `prisma generate` and `prisma db push` during build.
    - Add to Build Command: `npx prisma generate && next build`
    - You may need to run migrations manually via CLI against your cloud DB before deployment:
      `DATABASE_URL="your_cloud_connection_string" npx prisma db push`

5.  **Deploy**: Click Deploy.

## Deploying to Railway (Recommended)

1.  Login to Railway.app.
2.  "New Project" -> "Deploy from GitHub repo".
3.  Add **PostgreSQL** database service (Railway provides it easily).
4.  Configure Variables:
    - `DATABASE_URL`: Railway will provide this from the Postgres service.
    - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: (From Clerk Dashboard)
    - `CLERK_SECRET_KEY`: (From Clerk Dashboard)
    - `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`
    - `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`
    - `NEXT_PUBLIC_SITE_URL`: Your Railway domain (e.g., `https://eqcord-production.up.railway.app`) or custom domain.

5.  Railway runs a persistent server, so Socket.io will work out of the box!

### Setting up `orbitalclient.com` on Railway

1.  Go to your Project in Railway.
2.  Navigate to **Settings** -> **Domains**.
3.  Click **Custom Domain** and enter `orbitalclient.com`.
4.  Railway will provide an **A Record** (IP Address) or **ALIAS/CNAME**.

**DNS Configuration (at your specific domain registrar):**

| Type | Name | Value | Proxy Status |
| :--- | :--- | :--- | :--- |
| **A** | `@` (root) | `75.2.3.4` (Example: Use the IP Railway gives you) | DNS Only (if using Cloudflare) |
| **CNAME** | `www` | `orbitalclient.com` | DNS Only |

*Note: If you use Cloudflare, make sure to set the Proxy Status to "DNS Only" (Grey Cloud) initially to let Railway verify the SSL certificate. You can turn it back to "Proxied" (Orange Cloud) later if Railway supports it, but "DNS Only" is safer for verification.*

5.  Wait for verification. Railway will auto-provision SSL.
6.  Update your Vercel/Railway Environment Variable `NEXT_PUBLIC_SITE_URL` to `https://orbitalclient.com`.
