# CLI Exam CBT Simulation 🚂

**Chief Loco Inspector (CLI) परीक्षा CBT सिमुलेशन**

A comprehensive Computer Based Test simulation for Indian Railways Chief Loco Inspector examination preparation.

## 🌟 Features

- 🎯 **1,447 Bilingual Questions** - Hindi & English MCQs
- ⏱️ **Timed Tests** - 120 minutes for 110 questions
- 📊 **Progress Tracking** - See how many questions you've completed
- 🔄 **Smart Rotation** - Questions don't repeat until you reset
- ❌ **Negative Marking** - -1/3 for wrong answers
- 📈 **Test History** - View all past tests with detailed analysis
- 📱 **Mobile Responsive** - Works on all devices

## 📚 Question Categories

| Category | Questions |
|----------|-----------|
| 3-Phase Loco & MEMU | 760 |
| 3-Phase Loco | 199 |
| Air Brake & Conventional Loco | 100 |
| Operating Rules | 83 |
| Leave Rules | 43 |
| Accident Manual | 34 |
| And more... | ... |
| **TOTAL** | **1,447** |

---

## 🚀 FREE DEPLOYMENT OPTIONS

### Option 1: Vercel (Recommended - Easiest) ⭐

**Step 1: Create GitHub Repository**
1. Go to [github.com](https://github.com) and sign in (or create account)
2. Click "+" → "New repository"
3. Name it `cli-exam-cbt`
4. Keep it Public, click "Create repository"

**Step 2: Upload Files**
1. Extract the zip file on your computer
2. In your new GitHub repo, click "uploading an existing file"
3. Drag and drop ALL files from the `cli-exam-app` folder
4. Click "Commit changes"

**Step 3: Deploy on Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" → "Continue with GitHub"
3. Click "Add New..." → "Project"
4. Find and select your `cli-exam-cbt` repository
5. Click "Deploy"
6. Wait 1-2 minutes for deployment
7. 🎉 Your app is live at: `https://cli-exam-cbt.vercel.app`

**Custom Domain (Optional)**
- In Vercel dashboard → Settings → Domains
- Add your custom domain or use free `.vercel.app` subdomain

---

### Option 2: Netlify (Also Easy)

**Step 1: Prepare Files**
```bash
cd cli-exam-app
npm install
npm run build
```

**Step 2: Deploy**
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Drag and drop the `dist` folder to Netlify
4. Your site is live!

**Or connect to GitHub:**
1. Click "New site from Git"
2. Connect your GitHub repo
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click "Deploy site"

---

### Option 3: GitHub Pages (Free with GitHub)

**Step 1: Update vite.config.js**
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/cli-exam-cbt/'  // Your repo name
})
```

**Step 2: Build and Deploy**
```bash
npm install
npm run build
```

**Step 3: Enable GitHub Pages**
1. Go to your repo → Settings → Pages
2. Source: Deploy from a branch
3. Branch: main, folder: /dist
4. Save

---

### Option 4: Cloudflare Pages (Fast CDN)

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect GitHub
3. Select repository
4. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Deploy!

---

## 💻 Local Development

```bash
# Install dependencies
cd cli-exam-app
npm install

# Run development server
npm run dev

# Open http://localhost:5173
```

## 📱 How It Works

```
┌─────────────────────────────────────────────────┐
│  START SCREEN                                   │
│  ├── Shows: Total Questions (1,447)             │
│  ├── Shows: Questions Completed (Done)          │
│  ├── Shows: Questions Remaining                 │
│  ├── Shows: Completion Percentage               │
│  └── Shows: Tests Remaining                     │
├─────────────────────────────────────────────────┤
│  TEST SCREEN                                    │
│  ├── 110 Random Questions                       │
│  ├── 120 Minutes Timer                          │
│  ├── Mark for Review                            │
│  └── Question Navigator                         │
├─────────────────────────────────────────────────┤
│  RESULT SCREEN                                  │
│  ├── Score with Negative Marking                │
│  ├── Correct/Wrong/Unanswered                   │
│  └── Detailed Answer Review                     │
├─────────────────────────────────────────────────┤
│  HISTORY SCREEN                                 │
│  ├── All Past Tests                             │
│  ├── Expandable Details                         │
│  └── Reset Option                               │
└─────────────────────────────────────────────────┘
```

## 🔧 Customization

### Change Questions Per Test
```javascript
// In App.jsx
const QUESTIONS_PER_TEST = 110;  // Change this
```

### Change Test Duration
```javascript
// In App.jsx
const TEST_DURATION_MINUTES = 120;  // Change this
```

### Add More Questions
Edit `src/questions.js`:
```javascript
{
  "id": 1448,  // Next available ID
  "question": "Your question in Hindi / English",
  "options": ["A", "B", "C", "D"],
  "answer": "A",  // Must match exactly
  "category": "Category Name"
}
```

## 📂 Project Structure

```
cli-exam-app/
├── index.html
├── package.json
├── vercel.json          # Vercel config
├── vite.config.js
├── tailwind.config.js
└── src/
    ├── main.jsx
    ├── App.jsx          # Main application
    ├── index.css        # Styles
    └── questions.js     # Question bank (1,447 MCQs)
```

## 🤝 Contributing

Feel free to:
- Add more questions
- Report bugs
- Suggest improvements

## 📄 License

For educational purposes only.

---

## 🎯 Quick Deploy Summary

| Platform | Difficulty | URL Format | Custom Domain |
|----------|------------|------------|---------------|
| **Vercel** | ⭐ Easiest | `your-app.vercel.app` | ✅ Free |
| **Netlify** | ⭐ Easy | `your-app.netlify.app` | ✅ Free |
| **GitHub Pages** | Medium | `username.github.io/repo` | ✅ Free |
| **Cloudflare** | Easy | `your-app.pages.dev` | ✅ Free |

---

**भारतीय रेल - Indian Railways**  
*CLI परीक्षा की तैयारी के लिए शुभकामनाएं!*  
*Best wishes for your CLI exam preparation!* 🚂
