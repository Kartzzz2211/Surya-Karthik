# Setup Instructions

This is a React-based dashboard application built with Vite, Tailwind CSS, and shadcn/ui components.

## Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **pnpm** (recommended) or npm

## Installation

1. Navigate to the project directory:
   ```bash
   cd ui-dashboards/dashboard-app
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```
   
   Or if using npm:
   ```bash
   npm install
   ```

## Running the Application

1. Start the development server:
   ```bash
   pnpm run dev
   ```
   
   Or if using npm:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to `http://localhost:5173`

## Building for Production

To build the application for production:

```bash
pnpm run build
```

Or if using npm:
```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
dashboard-app/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── Cards1.jsx    # Step 1: Cards with hardcoded data
│   │   ├── Cards2.jsx    # Step 3: Cards with API data
│   │   ├── Charts.jsx    # Step 4: Bar and pie charts
│   │   ├── Sidebar.jsx   # Navigation sidebar
│   │   ├── Table.jsx     # Step 5: Data table
│   │   └── TablePaginated.jsx # Step 6: Paginated table
│   ├── App.jsx           # Main application component
│   ├── App.css           # Global styles
│   └── main.jsx          # Application entry point
├── package.json
└── vite.config.js
```

## Features Implemented

- **Step 1**: Cards with hardcoded data display
- **Step 2**: Sidebar navigation and routing
- **Step 3**: Responsive product cards with API data
- **Step 4**: Interactive bar and pie charts
- **Step 5**: Data table with loading and error states
- **Step 6**: Paginated table with navigation controls

## Technologies Used

- **React 18** - Frontend framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library
- **Recharts** - Chart library for data visualization
- **React Router** - Client-side routing
- **Lucide React** - Icon library

## API Endpoints

The application consumes the following APIs:

- `http://interview.surya-digital.in/get-products` - Product data for Cards 2
- `http://interview.surya-digital.in/get-people-list` - People data for Table
- `http://interview.surya-digital.in/get-people-list?page=N` - Paginated people data

## Notes

- The application handles loading states and error conditions gracefully
- All designs follow the Figma specifications provided
- The table component handles escaped commas in location data
- Charts include interactive tooltips and hover effects
- The application is fully responsive and works on different screen sizes
