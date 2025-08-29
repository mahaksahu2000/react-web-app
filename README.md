# React Posts App

Features implemented to match the wireframe / requirements:

- Fetch posts from https://jsonplaceholder.typicode.com/posts
- Show 6 cards per page with pagination controls (Prev/Next and page numbers)
- Remove (red cross) removes a post and the view pulls next item to maintain 6 cards if available
- Direct page click jumps to that page
- Uses React Context for application state
- Shows 'Loading...' for 5 seconds on startup
- View Toggle button toggles card design (compact vs regular)
- 'We are Listening' opens a feedback form (modal). The form validates and resets after submit

## Run locally

1. Install dependencies:
   ```
   npm install
   ```
2. Start dev server:
   ```
   npm run dev
   ```

This project uses Vite. The sample is minimal and intended as a starter that matches the task requirements.

