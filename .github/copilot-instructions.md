<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Flex Living Reviews Dashboard - Copilot Instructions

This is a Next.js TypeScript project for building a Reviews Dashboard for Flex Living property management.

## Project Context
- **Purpose**: Property manager dashboard to assess and manage guest reviews from Hostaway API
- **Tech Stack**: Next.js 15, TypeScript, Tailwind CSS, App Router
- **Deployment**: Vercel
- **API Integration**: Hostaway Reviews API (Account ID: 61148)

## Key Features to Build
1. **Hostaway API Integration**: `/api/reviews/hostaway` route for fetching and normalizing review data
2. **Manager Dashboard**: Interface for filtering, sorting, and approving reviews
3. **Public Review Display**: Customer-facing page showing approved reviews
4. **Google Reviews Integration**: Research and implementation if feasible

## Code Style Guidelines
- Use TypeScript strict mode
- Follow Next.js App Router patterns
- Use Tailwind CSS for styling
- Implement proper error handling for API routes
- Use modern React patterns (hooks, functional components)
- Ensure responsive design for all components

## Data Structure
- Reviews contain: id, type, status, rating, publicReview, reviewCategory, submittedAt, guestName, listingName
- Implement proper TypeScript interfaces for all data structures
- Normalize data from Hostaway API format for consistent frontend usage

## UI/UX Guidelines
- Modern, clean dashboard design
- Intuitive filtering and sorting options
- Clear approval/selection workflow for managers
- Consistent styling with property management aesthetic
- Mobile-responsive design

## API Requirements
- Must implement `/api/reviews/hostaway` route (will be tested)
- Proper error handling and status codes
- Data validation and normalization
- Rate limiting considerations for external API calls
