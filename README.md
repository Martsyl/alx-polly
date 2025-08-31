# ALX Polling App

A modern polling application built with Next.js, TypeScript, and Shadcn UI components.

## Features

- **User Authentication**: Login and registration system
- **Poll Creation**: Create polls with multiple options and voting rules
- **Poll Voting**: Vote on polls with real-time updates
- **Responsive Design**: Modern UI that works on all devices
- **TypeScript**: Full type safety throughout the application

## Project Structure

```
app/
├── (auth)/                    # Authentication pages (route groups)
│   ├── login/
│   │   └── page.tsx          # Login page
│   └── register/
│       └── page.tsx          # Registration page
├── (dashboard)/              # Dashboard pages (route groups)
│   └── ...                   # Future dashboard pages
├── api/                      # API routes
│   ├── auth/
│   │   ├── login/
│   │   │   └── route.ts      # Login API endpoint
│   │   └── register/
│   │       └── route.ts      # Registration API endpoint
│   └── polls/
│       ├── route.ts          # Polls list/create API
│       └── [id]/
│           └── route.ts      # Individual poll API
├── components/               # Reusable components
│   ├── ui/                   # Shadcn UI components
│   │   ├── button.tsx        # Button component
│   │   ├── card.tsx          # Card components
│   │   ├── input.tsx         # Input component
│   │   └── label.tsx         # Label component
│   ├── auth/                 # Authentication components
│   │   ├── login-form.tsx    # Login form component
│   │   └── register-form.tsx # Registration form component
│   └── polls/                # Poll-related components
│       ├── create-poll-form.tsx # Poll creation form
│       └── poll-card.tsx     # Individual poll display
├── hooks/                    # Custom React hooks
│   ├── use-polls.ts          # Polls data management
│   └── use-poll.ts           # Individual poll management
├── lib/                      # Utility functions
│   └── utils.ts              # Common utilities
├── polls/                    # Poll pages
│   ├── page.tsx              # Polls listing page
│   ├── create/
│   │   └── page.tsx          # Create poll page
│   └── [id]/
│       └── page.tsx          # Individual poll page
├── types/                    # TypeScript type definitions
│   └── index.ts              # App-wide types
├── globals.css               # Global styles
├── layout.tsx                # Root layout
└── page.tsx                  # Homepage
```

## Getting Started

1. **Install dependencies** (when PowerShell execution policy allows):
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## Key Components

### Authentication
- `LoginForm`: Handles user login with email/password
- `RegisterForm`: Handles user registration with validation
- API routes for authentication (currently placeholder implementations)

### Polls
- `CreatePollForm`: Form for creating new polls with dynamic options
- `PollCard`: Displays individual polls with voting functionality
- API routes for poll CRUD operations (currently placeholder implementations)

### UI Components
- Built using Shadcn UI patterns with Tailwind CSS
- Responsive design with modern styling
- Accessible components with proper ARIA labels

## Next Steps

1. **Database Integration**: Set up Prisma with a database
2. **Authentication**: Implement NextAuth.js for proper user authentication
3. **Real-time Updates**: Add WebSocket support for live poll updates
4. **User Dashboard**: Create a dashboard for managing user's polls
5. **Advanced Features**: Add poll expiration, sharing, and analytics

## Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Shadcn UI**: Modern component library
- **Radix UI**: Accessible component primitives

## Development Notes

- All API routes currently return mock data
- Authentication is placeholder implementation
- Database integration is planned but not yet implemented
- Components are fully functional with mock data
- TypeScript types are comprehensive and well-defined
