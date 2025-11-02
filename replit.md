# Duck Gallery - Highly Animated Website

## Overview
A highly animated, interactive website featuring random duck images from the random-d.uk API. Inspired by sharyap.com's design with draggable modals, smooth animations, and playful interactions, but with a custom duck-themed color palette.

## Tech Stack
- PHP 8.2 (Backend)
- Vanilla JavaScript (Interactions & API calls)
- CSS3 (Animations & styling)

## Features
- Random duck image display from random-d.uk API
- Draggable modal windows
- Smooth CSS animations throughout
- Interactive navigation with animated icons
- Duck gallery with JPG/GIF filtering
- HTTP status code duck images
- Auto-refresh functionality

## Color Scheme
Duck-themed palette (different from reference):
- Primary: Warm yellows and oranges (#FFB84D, #FF8C42)
- Secondary: Duck bill orange (#FF6B35)
- Accent: Sky blue (#4A90E2)
- Background: Soft cream (#FFF8E7)
- Text: Dark brown (#3D2817)

## Project Status
**✅ COMPLETED** - All features implemented and tested

## Key Features Implemented
1. **Random Duck Display** - Fetches and displays random duck images from the API with JPG/GIF toggle
2. **Duck Gallery** - Browse complete collection with filtering (JPG/GIF) and lazy loading
3. **Animated GIFs Gallery** - Dedicated section for duck GIFs
4. **HTTP Status Ducks** - Fun duck images representing HTTP status codes (200, 404, 418, etc.)
5. **Draggable Modals** - All content sections in draggable, repositionable windows
6. **Smooth Animations** - CSS3 animations for navigation cards, modals, images, and page elements
7. **PHP API Proxy** - Server-side proxy to handle API requests and avoid CORS issues
8. **Error Handling** - User-friendly error messages and fallbacks

## Technical Implementation
- **index.php** - Main page with semantic HTML structure
- **styles.css** - Custom CSS with keyframe animations and duck-themed color palette
- **script.js** - Vanilla JavaScript for interactivity, API calls, and draggable modals
- **api.php** - PHP proxy for random-d.uk API with secure SSL verification

## Security & Best Practices
- SSL certificate verification enabled
- Proper error handling with user-facing messages
- Cache control headers for fresh content
- Responsive design for different screen sizes

## Recent Changes
- 2025-11-02: Initial project setup with PHP 8.2
- 2025-11-02: Created project structure and color scheme
- 2025-11-02: Implemented all core features (random duck, gallery, HTTP codes, draggable modals)
- 2025-11-02: Added PHP API proxy to resolve CORS issues
- 2025-11-02: Fixed SSL security vulnerability and added error handling
- 2025-11-02: All features tested and verified working
