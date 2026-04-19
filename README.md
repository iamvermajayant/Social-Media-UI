# Social Media Web App

A modern, production-ready social media web application built with React, Tailwind CSS, and Magic UI components.

## Features

### 🔐 Authentication
- User registration and login
- JWT token-based authentication
- Protected routes
- Auto-logout on token expiration

### 📱 Core Features
- **Feed**: View all posts with infinite scroll
- **Post Management**: Create, edit, delete posts
- **Likes System**: Like/unlike posts with optimistic updates
- **Comments**: Add, edit, delete comments on posts
- **Profile**: View user profile with posts and follower stats
- **Follow System**: Follow/unfollow users

### 🎨 UI/UX
- Clean, modern design inspired by Twitter/Instagram
- Fully responsive (mobile + desktop)
- Loading states and skeleton screens
- Empty states for better UX
- Toast notifications
- Smooth animations and transitions

## Tech Stack

- **Frontend**: React 18 (JSX)
- **Styling**: Tailwind CSS
- **UI Components**: Magic UI
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **State Management**: Context API
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components
│   ├── post/           # Post-related components
│   └── comment/        # Comment-related components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── context/            # React Context providers
├── services/           # API service layer
├── utils/              # Utility functions and constants
└── layouts/            # Layout components
```

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd social-media-app
```

2. Install dependencies
```bash
npm install
```

3. Create environment file
```bash
cp .env.example .env
```

4. Update the API URL in `.env`
```
VITE_API_URL=http://localhost:5000
```

5. Start the development server
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## API Endpoints

The app expects the following API endpoints:

### Authentication
- `POST /api/auth/signup` - Register user
- `POST /api/auth/signin` - Login user  
- `POST /api/auth/signout` - Logout user
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Likes
- `POST /api/likes/:postId` - Like post
- `DELETE /api/likes/:postId` - Unlike post
- `GET /api/likes/:postId` - Get post likes

### Comments
- `GET /api/comments/:postId` - Get post comments
- `POST /api/comments/:postId` - Create comment
- `PUT /api/comments/:id` - Update comment
- `DELETE /api/comments/:id` - Delete comment

### Follow System
- `POST /api/follow/:userId` - Follow user
- `DELETE /api/follow/:userId` - Unfollow user
- `GET /api/follow/:userId/followers` - Get user followers
- `GET /api/follow/:userId/following` - Get user following

## Key Features

### Optimistic Updates
- Likes are updated immediately in the UI
- Reverted if the API call fails
- Provides smooth user experience

### Error Handling
- Global error handling via Axios interceptors
- Toast notifications for errors
- Automatic token refresh/logout on 401

### Responsive Design
- Mobile-first approach
- Adaptive navigation (header on desktop, bottom tabs on mobile)
- Touch-friendly interactions

### Performance
- Skeleton loading states
- Efficient re-renders with proper key props
- Debounced search (if implemented)

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License