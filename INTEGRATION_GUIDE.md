# Connecting Landing Page to Dashboard

## Overview
The TalentHub360 project consists of two separate applications:
- **Landing Page**: Next.js app in `/frontend` (runs on port 3000)
- **Dashboard**: Vite React app in `/dashboard` (runs on port 5173)

## Running Both Applications

### 1. Start the Dashboard
```bash
cd dashboard
npm run dev
```
The dashboard will be available at `http://localhost:5173`

### 2. Start the Landing Page
```bash
cd frontend
npm run dev
```
The landing page will be available at `http://localhost:3000`

## Navigation Links

The landing page now includes direct links to the dashboard:

### Navbar
- **Dashboard** button → Links to `/recruiter` (Recruiter Dashboard Home)

### Hero Section
- **Start Hiring Now** button → Links to `/recruiter/marketplace` (Candidate Discovery)
- **See How it Works** button → Scrolls to process section on landing page

## Dashboard Entry Points

Users can access the dashboard through these URLs:

| URL | Persona | Description |
|-----|---------|-------------|
| `http://localhost:5173/recruiter` | Recruiter | Main recruiter dashboard |
| `http://localhost:5173/recruiter/marketplace` | Recruiter | Browse candidates |
| `http://localhost:5173/admin` | Admin | Internal admin dashboard |

## Demo Flow

### Recommended Demo Path:
1. **Landing Page** (`localhost:3000`)
   - Show the product vision and value proposition
   - Click "Start Hiring Now"

2. **Marketplace** (`localhost:5173/recruiter/marketplace`)
   - Browse masked candidate profiles
   - Click "View Profile" on any candidate

3. **Candidate Profile** (Masked State)
   - Show the privacy-first approach
   - Click "Unlock Profile"

4. **Candidate Profile** (Unlocked State)
   - Show full candidate details
   - Demonstrate "Schedule Interview" action

5. **Use Demo Switcher** (Top-right button)
   - Toggle to Admin view
   - Show internal management tools

6. **Admin Dashboard** (`localhost:5173/admin`)
   - Show platform metrics
   - Navigate to Verifications or Recruiters

## Production Deployment

For production, you'll need to:

1. **Update URLs**: Replace `localhost:5173` with your production dashboard URL
2. **Deploy Separately**:
   - Landing page → Vercel/Netlify
   - Dashboard → Vercel/Netlify (as separate deployment)
3. **Configure CORS**: If needed for API calls between apps

### Environment Variables

Create `.env.local` in `/frontend`:
```
NEXT_PUBLIC_DASHBOARD_URL=https://dashboard.talenthub360.com
```

Then update the links to use:
```typescript
href={`${process.env.NEXT_PUBLIC_DASHBOARD_URL}/recruiter`}
```

## Notes

- Links open in new tabs (`target="_blank"`) to preserve landing page session
- Dashboard is standalone and doesn't require authentication for demo
- Both apps can run simultaneously on different ports
