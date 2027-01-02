# StackFlow — Stack Overflow Clone with Appwrite

A full-stack developer Q&A platform inspired by Stack Overflow, built with **Next.js 15**, **Appwrite**, and **TypeScript**: ask questions with markdown, answer and comment, vote, search, and build reputation.

**Live:** https://stackoverflow-appwrite-three.vercel.app

## ✨ Features

- 🔐 **Authentication** — email/password sign-up and login with Appwrite Auth, session-aware header with clear login/logout states
- ❓ **Ask & edit questions** — markdown editor, tags, and image attachments
- 💬 **Answers & comments** — threaded discussion on every question
- ⬆️ **Voting** — upvote/downvote questions and answers (one vote per user, toggleable)
- 🔍 **Search & pagination** — find questions by keyword, browse paged results
- 👤 **User profiles** — activity, questions, answers and votes per user
- 📊 **Reputation** — points earned from community votes
- 📱 **Responsive dark UI** — Tailwind CSS 4, mobile-friendly header and layouts

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15.5 (App Router), React 19, TypeScript |
| Backend | Appwrite (Auth, Databases, Storage) via `appwrite` + `node-appwrite` |
| Styling | Tailwind CSS 4, Radix UI, Framer Motion |
| State | Zustand |
| Deployment | Vercel |

## 🚀 Getting Started

Prerequisites: Node.js 18+, and an [Appwrite](https://cloud.appwrite.io/) project with Auth enabled, a database with the collections this app expects (users, questions, answers, comments, votes), and a storage bucket for attachments.

```bash
git clone https://github.com/shivkantx/stackoverflow-appwrite.git
cd stackoverflow-appwrite
npm install
cp .env.example .env.local   # then fill in your own values
npm run dev
```

Open http://localhost:3000.

## 🔑 Environment Variables

Names only — see [`.env.example`](.env.example). Never commit real values; the API key stays server-side (set it in Vercel for production).

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_APPWRITE_HOST_URL` | Appwrite endpoint (e.g. the regional cloud endpoint) |
| `NEXT_PUBLIC_APPWRITE_PROJECT_ID` | Appwrite project ID |
| `APPWRITE_API_KEY` | Appwrite server API key (server only) |

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build (Turbopack) |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## 📁 Project Structure

```text
src/
├── app/
│   ├── (auth)/        # Login / register
│   ├── api/           # Answer & vote route handlers
│   ├── components/    # Header, footer, hero, latest questions
│   ├── questions/     # List, search, ask, question detail
│   └── users/         # Profiles
├── components/        # Question/answer/comment UI, vote buttons, markdown editor
├── lib/               # Appwrite client setup
├── models/            # Appwrite collection helpers
├── store/             # Zustand auth store
└── utils/             # Shared helpers
```

## 👨‍💻 Author

**Shiv Kant** — [@shivkantx](https://github.com/shivkantx)
