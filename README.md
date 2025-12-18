Summary

🏗️ Architecture:

    Frontend: Next.js 16.0.10 with App Router
    Styling: Tailwind CSS v4
    Data Fetching: Apollo Client + GraphQL + REST API
    State Management: SWR for server state
    Language: TypeScript

📱 Key Components:

    Dynamic Routing: /[category] and /[category]/[slug] pages
    Article System: Post cards, full article views, categories
    Navigation: Main menu, search bar, social media links
    Layout: Header, footer with proper structure

🔗 WordPress Integration:

    REST API: /wp-json/wp/v2 endpoint
    GraphQL: /graphql endpoint
    Mock Data: Currently using placeholder data for testing
    Environment Variables: Configurable WordPress URLs

🚀 Available Scripts:

    npm run dev - Development server
    npm run build - Production build
    npm run start - Production server
    npm run lint - Code linting
    ./scripts/auto-pull.sh - Auto-pull and build from GitHub

📊 Current Status:

    ✅ Complete frontend structure
    ✅ Mock data for testing
    ⏳ Ready for WordPress backend connection
    ⏳ Environment configuration needed for production

The project is a complete news website frontend designed to work with a WordPress backend, currently using mock data for development and testing.
