# Anime Search App

A modern, feature-rich anime search application built with React, TypeScript, Redux, and Material-UI. This project was created as part of the YoPrint coding test.

## Features

### Core Functionality ✅
- **Instant Search**: Search anime with 250ms debouncing for optimal performance
- **Server-Side Pagination**: Navigate through search results with proper pagination
- **Anime Details**: View comprehensive information about each anime
- **Responsive Design**: Fully responsive across all device sizes
- **Dark/Light Mode**: Toggle between dark and light themes
- **Type-Safe**: Full TypeScript implementation with minimal use of `any`

### Bonus Implementation 🎉

#### UX Enhancements
- **Creative UI**: Custom Material-UI theme with smooth animations and transitions
- **Skeleton Loaders**: Elegant loading states for all async operations
- **Empty States**: Helpful messaging for no results, no search, and error states
- **Mobile Responsive**: Optimized layout for mobile, tablet, and desktop
- **Smooth Transitions**: Card hover effects, page transitions, and animations
- **Favorites System**: Bookmark your favorite anime (persisted in localStorage) with dedicated favorites page
- **Scroll to Top**: Floating button that appears on scroll for easy navigation
- **Badge Counter**: Real-time favorite count displayed in header

#### Technical Excellence
- **Error Handling**: Comprehensive error handling for:
  - Network failures
  - API rate limiting (429 errors)
  - Invalid responses
  - Request cancellation
- **Error Boundaries**: React Error Boundaries to catch and display errors gracefully
- **Race Condition Handling**: Automatic request cancellation for in-flight requests
- **Request Debouncing**: 250ms debounce with AbortController for request cancellation
- **Performance Optimization**: Efficient re-rendering with React.memo and proper hook usage

#### Additional Features
- **Advanced Filtering**: Filter by type, status, rating, genres, and score
- **Sorting Options**: Sort by title, score, popularity, and more
- **Character Display**: View main characters for each anime
- **Recommendations**: Discover similar anime
- **Trailer Integration**: Direct links to YouTube trailers
- **Detailed Information**: Synopsis, genres, themes, studios, and more

## Tech Stack

- **React 19**: Latest React with hooks
- **TypeScript**: Strict type safety throughout
- **Redux Toolkit**: Modern Redux with RTK Query
- **React Router**: Client-side routing
- **Material-UI v7**: Modern UI component library
- **Axios**: HTTP client with interceptors
- **Vite**: Fast build tool and dev server
- **Vitest**: Unit testing framework

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install
```

### Running the Application

```bash
# Development server (runs on port 4000)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:4000`

### Running Tests

```bash
# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Layout.tsx
│   ├── AnimeCard.tsx
│   ├── AnimeCardSkeleton.tsx
│   ├── SearchBar.tsx
│   ├── EmptyState.tsx
│   ├── ScrollToTop.tsx
│   └── ErrorBoundary.tsx
├── pages/           # Page components
│   ├── SearchPage.tsx
│   ├── DetailPage.tsx
│   └── FavoritesPage.tsx
├── store/           # Redux store configuration
│   ├── index.ts
│   ├── searchSlice.ts
│   ├── animeSlice.ts
│   ├── favoritesSlice.ts
│   ├── themeSlice.ts
│   └── filtersSlice.ts
├── services/        # API services
│   └── jikanApi.ts
├── types/           # TypeScript type definitions
│   ├── anime.types.ts
│   ├── api.types.ts
│   └── app.types.ts
├── hooks/           # Custom React hooks
│   ├── useAppDispatch.ts
│   ├── useAppSelector.ts
│   └── useDebouncedSearch.ts
├── utils/           # Utility functions
│   ├── theme.ts
│   └── debounce.ts
└── tests/           # Test files
    └── setup.ts
```

## API

This application uses the [Jikan API](https://docs.api.jikan.moe/) - a free, open-source REST API for MyAnimeList data.

## Code Quality

- **ESLint**: Configured with React and TypeScript rules
- **Type Safety**: Comprehensive TypeScript coverage
- **Best Practices**: Following React and Redux best practices
- **Clean Code**: Well-organized, documented code
- **Error Handling**: Comprehensive error handling throughout

## Performance Optimizations

- Debounced search to reduce API calls
- Request cancellation for race condition prevention
- Lazy loading of images
- Optimized re-rendering with proper React patterns
- Code splitting ready (can be enabled in vite.config.ts)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created for the YoPrint coding test.

## Author

**Adam Suchi Hafizullah**
- LinkedIn: [linkedin.com/in/ashafizullah](https://www.linkedin.com/in/ashafizullah/)
- Year: 2025
- Company: YoPrint Coding Test

## Acknowledgments

- [Jikan API](https://jikan.moe/) for providing the anime data
- [Material-UI](https://mui.com/) for the component library
- [Redux Toolkit](https://redux-toolkit.js.org/) for state management
