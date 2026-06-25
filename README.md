# Ubuntu Connect — Powered by Google Gemini (Free)

AI-powered human connection. Zuri (Matchmaker) + Amani (Relationship Coach).
Starting in Nairobi, Kenya.

---

## Deploy in 3 Steps (Free, No Card Required)

### Step 1 — Get Free Gemini API Key
1. Go to https://aistudio.google.com
2. Sign in with your Google account
3. Click "Get API Key" → "Create API key in new project"
4. Copy the key (starts with `AIza...`)

### Step 2 — Put Code on GitHub
1. Go to https://github.com → create free account
2. Click "+" → "New repository" → name: `ubuntu-connect` → Create
3. Click "uploading an existing file"
4. Drag ALL files from this unzipped folder into the upload area
5. Click "Commit changes"

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com → "Sign Up with GitHub"
2. Click "Add New Project" → Import `ubuntu-connect`
3. BEFORE clicking Deploy → click "Environment Variables"
4. Add:
   - Name:  GEMINI_API_KEY
   - Value: paste your AIza... key
5. Click "Add" → then "Deploy"
6. Wait 60 seconds → your live URL appears 🎉

### Connect Your Domain
In Vercel: Settings → Domains → Add `connect.ubuntu.africa`
In your domain DNS: Add CNAME record → name: connect → value: cname.vercel-dns.com

### Embed in WordPress/Elementor
Drag an HTML widget onto your page and paste:

<iframe
  src="https://connect.ubuntu.africa"
  width="100%"
  height="750px"
  frameborder="0"
  style="border-radius:16px; border:none;"
></iframe>

---

"Umuntu ngumuntu ngabantu" — UBUNTU.AFRICA
