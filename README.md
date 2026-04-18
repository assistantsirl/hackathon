# Helpline Central

A comprehensive, professional helpline management platform built with Next.js, React, and modern web technologies.

## Features

- **User Authentication**: Secure login and signup with form validation and loading states
- **Dashboard Management**: Full CRUD operations for helpline contacts with local storage persistence
- **Modal Interactions**: Add and edit helplines through polished modal dialogs
- **Resource Hub**: Educational articles and guides for mental health and support
- **About Section**: Detailed information about the platform's mission and impact
- **Contact Form**: User inquiries and support requests
- **Responsive Design**: Seamless experience across all devices
- **Smooth Animations**: Page transitions and interactive elements powered by Framer Motion
- **Professional UI**: Dark theme with gradient backgrounds, icons, and polished components
- **SEO Optimized**: Meta tags and structured content for search engines

## Tech Stack

- **Frontend**: Next.js 14, React 18
- **Styling**: CSS with custom properties and responsive design
- **Animations**: Framer Motion for smooth transitions
- **Icons**: React Icons for consistent iconography
- **State Management**: React hooks with localStorage persistence
- **Deployment**: Ready for Vercel, Netlify, or any Node.js host

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

## Pages

- `/` - Landing page with navigation
- `/login` - User authentication
- `/signup` - Account creation
- `/dashboard` - Main helpline management interface
- `/contact` - Contact form and support info
- `/about` - Platform information and mission
- `/resources` - Educational content and guides

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

## Project Structure

```
pages/
  _app.js          # App wrapper with animations and meta tags
  index.js         # Landing page
  login.js         # Authentication
  signup.js        # Registration
  dashboard.js     # Main dashboard with CRUD
  contact.js       # Contact page
  about.js         # About page
  resources.js     # Resources page
styles/
  globals.css      # Global styles and responsive design
README.md          # Project documentation
package.json       # Dependencies and scripts
```

## Key Features

### Dashboard
- Add, edit, delete helpline contacts
- Status cycling (Ready → Active → Live → Ready)
- Search and filter functionality
- Modal-based editing for better UX
- Local storage persistence

### Authentication
- Form validation with real-time feedback
- Loading states during submission
- Simulated API calls with redirects

### Resources
- Categorized educational content
- Hover effects and smooth transitions
- External link integration

## Contributing

We welcome contributions! Please feel free to submit issues and pull requests.

## License

MIT License