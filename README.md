# ☕ ShiftMind

> AI-powered café workforce management — built for the DataVita OpenClaw Challenge

ShiftMind is a modern, production-grade web application that solves a real problem for small hospitality businesses: managing employee shifts intelligently. It combines real-time clock-in/out tracking with an AI assistant that answers natural-language questions about attendance, hours, and anomalies.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🕐 Clock In / Out | One-tap shift tracking with live timer |
| 📊 Dashboard | Real-time stats — hours today, week, month |
| 🤖 AI Assistant | Ask questions in plain English about your shifts |
| 🛡 Admin Panel | Full team oversight, error detection, role management |
| 📥 CSV Export | Download shift reports for payroll |
| 🔐 Auth & Roles | Firebase Auth with employee / admin roles |
| 📱 Responsive | Works on mobile, tablet, and desktop |

---

## 🗂 Project Structure

```
shiftmind/
├── index.html              # Employee dashboard (clock in/out, AI chat)
├── css/
│   └── main.css            # Full design system
├── js/
│   └── firebase-config.js  # Firebase + API keys (DO NOT commit real keys)
├── pages/
│   ├── auth.html           # Login / Register
│   └── admin.html          # Admin dashboard
├── firestore.rules         # Firebase security rules
├── firebase.json           # Firebase Hosting config
└── README.md
```

---

## 🚀 Quick Start

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/shiftmind.git
cd shiftmind
```

### 2. Set up Firebase

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project (e.g. `shiftmind`)
3. Enable **Firestore Database** (start in test mode, then apply the rules)
4. Enable **Authentication → Email/Password**
5. Go to **Project Settings → Your Apps → Add Web App**
6. Copy your config into `js/firebase-config.js`:

```js
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "your-project.firebaseapp.com",
  projectId:         "your-project-id",
  storageBucket:     "your-project.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID"
};
```

### 3. Add your OpenAI API key

In `index.html` and `pages/admin.html`, find:
```js
const OPENAI_KEY = window.OPENAI_API_KEY || 'YOUR_OPENAI_KEY';
```
Replace `'YOUR_OPENAI_KEY'` with your key from [platform.openai.com](https://platform.openai.com).

> ⚠️ **Security note:** For production, move API keys to a Firebase Cloud Function — never expose them in client-side code.

### 4. Deploy Firestore rules
```bash
npm install -g firebase-tools
firebase login
firebase init firestore
firebase deploy --only firestore:rules
```

### 5. Deploy to Firebase Hosting
```bash
firebase init hosting
# Public directory: . (root)
# Single page app: No
firebase deploy
```

---

## 👤 Creating an Admin Account

1. Register normally via `/pages/auth.html`
2. In the Firebase Console → Firestore → `users` collection
3. Find your user document and change `role` from `"employee"` to `"admin"`
4. Sign back in — you'll be redirected to the admin dashboard

---

## 🗄 Database Schema

### `users/{uid}`
```json
{
  "uid":         "string",
  "email":       "string",
  "firstName":   "string",
  "lastName":    "string",
  "displayName": "string",
  "role":        "employee | admin",
  "isActive":    true,
  "createdAt":   "ISO date string"
}
```

### `shifts/{shiftId}`
```json
{
  "uid":      "string (user uid)",
  "name":     "string (display name)",
  "date":     "YYYY-MM-DD",
  "clockIn":  "Firestore Timestamp",
  "clockOut": "Firestore Timestamp | null",
  "duration": "number (hours, 2dp) | null",
  "status":   "open | complete"
}
```

---

## 🤖 AI Integration

ShiftMind uses **OpenAI GPT-4o-mini** for its AI assistant. The app:

1. Fetches the user's shift history from Firestore
2. Passes it as context to the AI
3. Lets users ask questions in plain English
4. The AI detects errors (missing clock-outs), summarises hours, spots patterns

**Example questions:**
- "How many hours did I work this week?"
- "Do I have any incomplete shifts?"
- "What's my average shift length this month?"
- *(Admin)* "Who has worked the most hours this week?"
- *(Admin)* "Are there any shifts with missing clock-outs?"

---

## 🛡 Security

- Firebase Auth handles all authentication
- Firestore rules enforce row-level security (employees can only access their own shifts)
- Admins are role-verified server-side via Firestore rules
- No employee can escalate their own role

---

## 🏆 About This Project

Built as an entry for the **DataVita OpenClaw Challenge** — an open competition for the best AI-powered project. This project demonstrates:

- Real-world problem solving (workforce management for SMEs)
- Clean, production-grade code with separation of concerns
- AI integration that adds genuine value (not just a gimmick)
- Secure, scalable architecture using Firebase
- Accessible, responsive UI designed for non-technical users

---

## 📄 Licence

MIT — free to use, modify, and share.
