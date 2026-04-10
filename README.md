# ManuTrack - Industrial Manufacturing Frontend

A comprehensive React/Next.js frontend application for manufacturing and industrial management.

## Features

- **Dashboard**: Overview of production, equipment, and inventory metrics
- **Inventory Management**: Track raw materials and components with low stock alerts
- **Production Management**: Monitor production lines and manufacturing jobs
- **Equipment Management**: Track equipment health and maintenance schedules
- **Orders Management**: Manage customer orders and order tracking
- **Analytics & Reports**: Comprehensive performance metrics and insights
- **User Management**: Control access and permissions
- **Settings**: Configure system preferences and security

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom React components
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/
│   ├── dashboard/       # Main dashboard page
│   ├── inventory/       # Inventory management
│   ├── production/      # Production tracking
│   ├── equipment/       # Equipment monitoring
│   ├── orders/          # Order management
│   ├── analytics/       # Reports and analytics
│   ├── users/           # User management
│   ├── settings/        # System settings
│   ├── layout.tsx       # Root layout with sidebar
│   └── page.tsx         # Home (redirects to dashboard)
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx  # Navigation sidebar
│   │   └── Header.tsx   # Top header
│   └── ui/
│       └── index.tsx    # Reusable UI components
└── globals.css          # Global styles
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Available Pages

- `/dashboard` - Main dashboard with KPIs and overview
- `/inventory` - Inventory management and tracking
- `/production` - Production line monitoring and job tracking
- `/equipment` - Equipment status and maintenance
- `/orders` - Customer order management
- `/analytics` - Detailed analytics and reports
- `/users` - User and role management
- `/settings` - System configuration and preferences

## Key Components

### Layout Components
- **Sidebar**: Navigation menu with active route highlighting
- **Header**: Search bar and user actions

### UI Components
- **Card**: Container for content sections
- **StatCard**: Display statistics with trends
- **Table**: Responsive data table
- **Button**: Multi-variant button component
- **Badge**: Status indicators with variants

## Navigation

The application features an intuitive sidebar navigation that shows active routes. All pages are organized by functional area for easy access.

## Customization

### Adding New Pages

1. Create a new folder under `src/app/[page-name]/`
2. Add `page.tsx` file
3. Update sidebar menu in `src/components/layout/Sidebar.tsx`

### Styling

- Global styles: `src/app/globals.css`
- Tailwind CSS configuration: `tailwind.config.ts`
- Component-level styling: Inline Tailwind classes

## API Integration

The current implementation uses mock data. To integrate with a backend:

1. Create API service files in `src/services/`
2. Replace mock data with API calls
3. Add state management (Redux, Context API, or Zustand)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

- Images are optimized using Next.js Image component
- Code splitting is automatic with App Router
- CSS is minified in production builds

## License

This project is built for manufacturing and industrial clients.

## Support

For issues or questions, please refer to the [Next.js documentation](https://nextjs.org/docs) or create an issue in the repository.

