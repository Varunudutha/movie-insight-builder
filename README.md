# Movie Insight Builder

### 1️⃣ Project Overview
Movie Insight Builder is a full-stack dashboard designed to provide comprehensive intelligence on any title using its IMDb ID. The application aggregates high-fidelity metadata, cast profiles, and real audience reviews into a unified, glassmorphic interface. It features a deterministic, local NLP engine that performs sentiment analysis on review content to classify audience reception and calculate confidence metrics without external model dependencies.


This implementation focuses on functionality, clean architecture, deployment readiness, and maintainability, aligning with the assignment evaluation criteria.


---

### 2️⃣ Setup Instructions

#### Prerequisites
- Node.js (v18+)
- npm or yarn

#### Installation & Development
```bash
# 1. Clone the repository
git clone <repository-url>
cd ai-movie-insight-builder

# 2. Install dependencies
npm install

# 3. Configure Environment Variables
# Create a .env.local file in the root and add your API keys:
OMDB_API_KEY="your_omdb_key_here"
TMDB_API_KEY="your_tmdb_key_here"

# 4. Run the development server
npm run dev
```
The application will be available at `http://localhost:3000`.

#### Production Build
To verify the production-ready bundle, run:
```bash
npm run build
npm start
```

---

### 3️⃣ Tech Stack Rationale

- **Next.js (App Router):** Utilized for its robust server-side rendering (SSR) capabilities and integrated API routes. This allows for a secure, unified codebase where frontend and backend logic coexist seamlessly.
- **TypeScript:** Enforced across the project to provide strict type safety for API responses and component props, significantly reducing runtime errors and improving codebase documentation.
- **Tailwind CSS:** Used for efficient, utility-first styling. It ensures a high-performance UI with minimal CSS bloat and supports rapid development of responsive layouts.
- **Framer Motion:** Integrated for declarative, high-performance animations. It adds professional polish (e.g., spring-based confidence gauges and entrance effects) without compromising core performance.
- **OMDb & TMDB APIs:** Selected as authoritative data sources for movie metadata and community-driven reviews, ensuring accurate and up-to-date information for a production-level experience.
- **Local Sentiment Engine (`sentiment` package):** Chosen over external LLM APIs (like OpenAI) to provide deterministic, cost-free, and low-latency analysis. This approach ensures the application remains functional without internet-based model access and avoids the complexity of token management.
- **Server-Side API Routes:** Implemented to proxy all third-party requests. This architectural choice keeps API keys secure within the server environment and prevents exposure to the client-side browser.

---

### 4️⃣ Assumptions & Edge Case Handling

- **IMDb ID Format:** Valid IMDb IDs are assumed to follow the standard `tt` prefix followed by 7 or 8 digits. A client-side regular expression (`/^tt\d{7,8}$/`) validates input before any API calls are initiated.
- **No Reviews Handling:** If a movie has zero audience reviews, the backend returns a `hasReviews: false` flag. The UI is designed to hide sentiment charts and display a neutral, user-friendly fallback message.
- **No Trailer Handling:** The application assumes that not all titles have YouTube-hosted trailers. The UI conditionally renders a "Trailer not available" status instead of a broken player to maintain layout integrity.
- **English-Language Analysis:** The local NLP engine operates on an AFINN-based English word list. Analysis is optimized for English reviews; non-English reviews are classified as neutral.
- **Data Persistence:** No user data is stored or persisted in a database. All analysis is performed on-the-fly and processed in-memory during the request lifecycle.
- **Asset Fallbacks:** In cases where title-specific imagery is missing from OMDb, the application utilizes placeholder assets to ensure the visual structure remains consistent.
