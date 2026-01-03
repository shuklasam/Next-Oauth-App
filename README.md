Next.js Auth App with NextAuth.js (TypeScript) ✨
[
[
[
[

A Next.js TypeScript application demonstrating authentication with NextAuth.js using:

Credentials provider (Email/Password login)

Google OAuth provider

JWT Cookie-based session management

Client-side rendering (pages/index.tsx)

Server-side rendering (pages/ssr.tsx)

✨ Features
✅ Credentials login (custom email/password)

✅ Google OAuth 2.0 integration

✅ Protected routes with session checks

✅ JWT + Cookie session management

✅ Client-side auth (/) - useSession() hook

✅ Server-side auth (/ssr) - getServerSession()

✅ TypeScript end-to-end typing

✅ MongoDB + Mongoose backend

✅ Responsive UI with Material-UI

📱 Demo Routes
Route	Rendering Type	Authentication Method
/	Client-side	useSession() hook
/ssr	Server-side	getServerSession()
/api/auth/signin	NextAuth	Built-in signin page
/api/auth/signout	NextAuth	Logout
🚀 Quick Start
1. Clone the Repository
bash
git clone https://github.com/shuklasam/Next-Oauth-App.git
cd Next-Oauth-App
npm install
2. Environment Setup
Create .env.local file (automatically Gitignored ✅):

bash
cp .env.example .env.local
3. Add Your Secrets to .env.local
text
# MongoDB Connection
MONGODB_URI="mongodb+srv://username:password@cluster0.mongodb.net/authdb"

# NextAuth Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-here-use-openssl-rand-hex-32"

# Google OAuth (Optional)
GOOGLE_CLIENT_ID="your-google-client-id.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
Note: .env.local contains client secrets, MongoDB URL, etc. and is automatically excluded from Git by Next.js .gitignore.
​

4. Run Development Server
bash
npm run dev
🌐 Open http://localhost:3000

🛠️ Project Structure
text
├── pages/
│   ├── api/auth/[...nextauth].ts     # NextAuth handlers
│   ├── index.tsx                     # Client-side auth (useSession)
│   ├── ssr.tsx                       # Server-side auth (getServerSession)
│   └── _app.tsx                      # SessionProvider
├── lib/
│   ├── dbconnect.ts                  # Cached MongoDB connection
│   └── auth.ts                       # NextAuth config
├── models/
│   └── User.ts                       # Mongoose schema
├── components/
│   └── Signup.tsx                    # Auth forms (MUI)
├── .env.local                        # Secrets (Gitignored ✅)
└── .env.example                      # Template (Committed)
🔐 Authentication Flow
text
Frontend (Client-side)    → useSession() → Real-time updates
Frontend (Server-side)    → getServerSession() → SSR data
Backend (API Routes)      → NextAuth handlers → MongoDB
Database                  → User collection → Sessions
📚 Tech Stack
Category	Technology
Framework	Next.js 14 + TypeScript
Authentication	NextAuth.js v4 (JWT + Cookies)
Database	MongoDB Atlas + Mongoose
UI	Material-UI + Responsive Design
Styling	CSS Modules / Tailwind
🌟 Implementation Highlights
Client-side (pages/index.tsx)
tsx
const { data: session, status } = useSession();
if (status === "loading") return <Loading />;
if (!session) return <SignIn />;
return <Dashboard session={session} />;
Server-side (pages/ssr.tsx)
tsx
export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions);
  if (!session) redirect("/api/auth/signin");
  return { props: { session } };
}
🔍 Testing Checklist
 Credentials: test@example.com / password123

 Google OAuth: Configure credentials in .env.local

 Session persistence: Refresh pages, check cookies

 Protected routes: Access /ssr without login

 Hot reload safe: MongoDB connection caching

🚀 Deployment
Vercel (Recommended)
bash
npm install -g vercel
vercel --prod
Vercel Environment Variables (Dashboard → Settings):

text
MONGODB_URI=...
NEXTAUTH_URL=https://your-app.vercel.app
NEXTAUTH_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
🔧 Development Scripts
bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # TypeScript linting
