# 🏗️ ACS Frontend - Modern Edition

**Architectural Constraint Solver** - A stunning, production-ready Next.js 14 frontend with modern design patterns.

## ✨ Features

- 🎨 **Modern UI** - Beautiful, clean design inspired by Vercel, Linear, and Stripe
- ⚡ **Next.js 14** - App Router, Server Components, and Streaming
- 🎭 **Framer Motion** - Smooth animations and transitions
- 🎯 **TypeScript** - Full type safety across the application
- 🌊 **Tailwind CSS** - Custom design system with modern tokens
- 📊 **Recharts** - Interactive data visualizations
- 🔐 **JWT Auth** - Secure authentication with localStorage persistence
- 🎨 **Dark Mode Ready** - Theme system built-in
- 📱 **Fully Responsive** - Mobile-first approach

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and set your backend URL
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Run development server
npm run dev
```

Visit http://localhost:3000

## 📡 Backend Connection

This frontend is **perfectly compatible** with the ACS backend you built earlier.

### Backend Endpoints Used:
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/auth/profile` - Get user profile
- `POST /api/analysis/analyze` - Run feasibility analysis
- `GET /api/project/user/all` - Get all user projects
- `GET /api/project/:id` - Get single project
- `DELETE /api/project/:id` - Delete project
- `GET /api/graphs/project/:id` - Get graph data

### Make Sure Backend Is Running:
```bash
cd acs-backend
npm run dev
# Backend should be on http://localhost:5000
```

## 🎨 Design Philosophy

### Inspiration
- **Vercel** - Clean, minimal, professional
- **Linear** - Sharp, focused, efficient
- **Stripe** - Modern, trustworthy, polished

### Key Design Elements
- Gradient backgrounds
- Soft shadows
- Rounded corners (xl, 2xl, 3xl)
- Smooth transitions
- Glass morphism effects
- Micro-interactions
- Loading skeletons

### Color System
- **Primary**: Indigo (600-700) - Main actions
- **Success**: Green (600) - Positive states
- **Warning**: Yellow (600) - Caution states
- **Danger**: Red (600) - Error states
- **Neutral**: Gray scale - Content

## 📁 Project Structure

```
acs-frontend/
├── app/
│   ├── auth/
│   │   ├── login/         # Login page
│   │   └── signup/        # Signup page
│   ├── dashboard/         # Projects dashboard
│   ├── analysis/
│   │   ├── new/          # New analysis form
│   │   └── [id]/         # Analysis results
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home redirect
│   └── globals.css       # Global styles
├── components/
│   ├── ui/               # Base UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── Badge.tsx
│   ├── layout/           # Layout components
│   │   ├── Navbar.tsx
│   │   └── ProtectedRoute.tsx
│   └── features/         # Feature components
├── lib/
│   ├── api/
│   │   └── client.ts     # API service layer
│   ├── hooks/
│   │   └── useAuth.tsx   # Auth hook & context
│   └── utils.ts          # Utility functions
├── types/
│   └── index.ts          # TypeScript definitions
└── public/               # Static assets
```

## 🔧 Configuration

### Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Tailwind Config
Custom design tokens in `tailwind.config.js`:
- Extended color palette
- Custom shadows
- Animation keyframes
- Custom fonts

## 🎯 Key Pages

### 1. Login (`/auth/login`)
- Email + password authentication
- Form validation
- Error handling
- Beautiful gradient background

### 2. Signup (`/auth/signup`)
- User registration
- Password confirmation
- Instant validation
- Smooth transitions

### 3. Dashboard (`/dashboard`)
- Project grid layout
- Search and filter (ready to add)
- Quick actions
- Empty state handling

### 4. New Analysis (`/analysis/new`)
- Multi-section form
- Real-time validation
- Progress indication
- Auto-save (ready to add)

### 5. Analysis Results (`/analysis/[id]`)
- Tabbed interface
- Conflict alerts
- Strategy cards
- Interactive charts
- Risk dashboard

## 🎨 Component Examples

### Button
```tsx
<Button 
  variant="primary" 
  size="lg"
  isLoading={loading}
  icon={<Plus />}
>
  Create Project
</Button>
```

### Input
```tsx
<Input
  label="Email"
  type="email"
  icon={<Mail />}
  error={errors.email}
  helperText="We'll never share your email"
/>
```

### Card
```tsx
<Card hover glass>
  <CardHeader>
    <CardTitle>Project Name</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Content */}
  </CardContent>
</Card>
```

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Build for Production
```bash
npm run build
npm start
```

### Environment Setup
Set `NEXT_PUBLIC_API_URL` in your deployment platform.

## 🎯 Features Implemented

✅ Modern, clean UI design
✅ JWT authentication flow
✅ Protected routes
✅ Project dashboard
✅ Constraint input form
✅ Analysis results display
✅ Interactive charts
✅ Loading states
✅ Error handling
✅ Toast notifications
✅ Responsive design
✅ TypeScript throughout
✅ API integration
✅ Form validation

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion
- **Charts**: Recharts
- **HTTP**: Axios
- **Notifications**: React Hot Toast
- **Icons**: Lucide React

## 📝 Development Tips

### Adding New Pages
1. Create folder in `app/`
2. Add `page.tsx`
3. Use layout components

### Adding New Components
1. Create in `components/ui/` or `components/features/`
2. Follow existing patterns
3. Use TypeScript interfaces

### Styling Guidelines
- Use Tailwind utilities
- Follow design tokens
- Keep consistent spacing
- Use custom classes sparingly

## 🐛 Troubleshooting

### Backend Connection
- Verify `NEXT_PUBLIC_API_URL` in `.env`
- Check backend is running on port 5000
- Check CORS settings in backend

### Build Errors
- Delete `.next` folder
- Clear `node_modules`
- Run `npm install` again

## 📄 License

MIT

---

**Built with modern best practices and attention to detail** ✨
