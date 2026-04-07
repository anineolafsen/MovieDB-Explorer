# T36 MOVIES

T36 Movies is a simple film-explorer application that allows users to browse a wide collection of movies, view details such as ratings and genres, and interact with the content. Users can submit their own ratings, compare them with the overall average, and filter the movie list based on criteria like genre, release year, and more. The goal of the application is to provide an intuitive and accessible way to discover and explore movies through a clean and responsive interface.

The appilcation is deployed on the VM for team 36: http://it2810-36.idi.ntnu.no/project2. <br />
T36 Movies is developed for the IT2810 Web Development course at NTNU.


## Table of Contents
## Table of Contents
- [T36 Movies](#t36-movies)
- [Table of Contents](#table-of-contents)
- [How to Run The Application](#how-to-run-the-application)
  - [Run backend locally](#run-backend-locally)
  - [Run cypress E2E testing](#run-cypress-e2e-testing)
  - [Run Unit and Component testing](#run-unit-and-component-testing)
- [Features](#features)
  - [Search](#search)
  - [Filtering system](#filtering-system)
  - [Light and Dark mode](#light-and-dark-mode)
  - [Rate Movies](#rate-movies)
  - [Log-in](#log-in)
- [Tech Stack](#tech-stack)
  - [Frontend](#frontend)
  - [Backend](#backend)
  - [REST API](#rest-api)
- [Folder Structure](#folder-structure)
- [API/Schema-documentation](#apischema-documentation)
- [Testing](#testing)
- [Accessibility](#accessibility)
  - [Keyboard navigation](#keyboard-navigation)
  - [ARIA labels & semantic HTML](#aria-labels--semantic-html)
  - [Color, contrast & dark mode](#color-contrast--dark-mode)
  - [Screen reader friendliness](#screen-reader-friendliness)
  - [Automated accessibility checks](#automated-accessibility-checks)
- [The Use of AI-Tools](#the-use-of-ai-tools)
- [Known Issues](#known-issues)
  - [Cypress setup status](#cypress-setup-status)
  - [Comment system for UI](#comment-system-for-ui)
  - [View Rated Movies](#view-rated-movies)
  - [Type Safety in GraphQL Resolvers](#type-safety-in-graphql-resolvers)
  - [Resolver refactoring attempt](#resolver-refactoring-attempt)
- [Collaboration methods](#collaboration-methods)
  - [Live Share](#live-share)
  - [Git workflow](#git-workflow)
  - [Group Challanges](#group-challanges)
- [Authors](#authors)


## How to Run The Application

To start the project, use the following terminal commands:

```bash
cd frontend
npm install
npm run dev
```
(This runs frontend on your local machine and fetches data from our VM-backend over HTTP)

Open this url in your browser, to view the web application --> 
http://localhost:5173/

Page not loading? Ensure you are connected to a NTNU- network: Directly or by VPN

### Run backend locally

If you want to run backend from your local computer, you need to have an access URI to the database (MONGODB_URI).
If you have an access URI, follow these steps to run backend locally:

1. Open backend/.env and insert a MONGODB_URI string (save file)
2. Open frontend/.env and set VITE_API_URL=http://localhost:3001/graphql (save file)
3. Start backend: 
    ```bash
    cd backend
    npm install
    npm run dev
    ```
4. Start frontend:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

The locally running application can be reached on --> 
http://localhost:5173/

### Run cypress E2E testing:
1. Run frontend:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
2. Then, in a separate terminal:
    ```bash
    npx cypress open
    ```
- This opens the Cypress test runner, where you can execute and inspect end-to-end tests.

### Run Unit and Component testing
1. ```bash
    npm test
    ```
2. ```bash
    npm run test:ui
    ```
3. ```bash
    npm run test:cov
    ```

## Features
### **Search**
Users can search for movies by title. The search is not live — users must press Enter to perform a search. This ensures fewer unnecessary requests and better performance.

### **Filtering system**  
Users can narrow down the movie list using several filters:
- **Year range** - Users can filter movies by release year using an interactive slider.  
    - The slider allows the two handles to **cross over each other** without breaking the filtering logic.  
    - When the handles cross, the selected start and end years automatically **swap** so that the left value is always treated as the minimum year and the right as the maximum year.
- **Genres** – Filter by selected genres  
- **Rating** – Filter by minimum average rating  

### **Light and Dark mode**
The app supports both light and dark mode.

### **Rate Movies**  
- Logged-in users can rate movies from 0–5.  
- The UI displays both the user’s rating and the global average rating.
- The group selected movie rating as the main form of user interaction. 
- NB! See the [Comment system for UI](#comment-system-for-ui) under the [Known Issues](#known-issues) section for more details.


### **Log-in**
Users can create an account and log in to access personalized features. Once authenticated, they can rate movies and see their own rating displayed alongside the global average. 
- NB! See the [View Rated Movies](#view-rated-movies) under the [Known Issues](#known-issues) section for more details.


## Tech Stack
### Frontend
- [**React**](https://react.dev/) -> component UI
- [**Typescript**](https://www.typescriptlang.org/docs/) -> type safety
- [**TailwindCSS**](https://v2.tailwindcss.com/docs) -> fast styling
- [**Material UI**](https://mui.com/material-ui/) -> ready-made components
- [**Apollo Client**](https://www.apollographql.com/docs/react) -> cache + queries


### Backend
- [**Node.js**](https://nodejs.org/docs/latest/api/)
- [**Apollo Server**](https://www.apollographql.com/docs/apollo-server/getting-started) -> integrates GraphQL easily
- [**Express.js**](https://expressjs.com/) -> simple server
- [**MongoDB**](https://mui.com/material-ui/) -> flexible schema
   - [**MongoDB Compass**](https://www.mongodb.com/try/download/compass) -> MongoDB Compass is a graphical user interface that lets you visually explore, query, and manage your MongoDB databases without using the command line.
   - [**Mongoose**](https://mongoosejs.com/docs/) -> schema modeling
- [**GraphQL**](https://graphql.org/learn/)

### REST API
- [**The Movie Database**](https://www.themoviedb.org/).
- The Movie DB matched our data needs best, and was therefore used during development to seed the database with movies. It aligned well with the parameters and structure we required, making it easy to populate MongoDB before switching fully to GraphQL for the actual application logic.

## Folder Structure
- The folder structure (as of now). MANGLER OPPDATERT STRUKTUR PÅ MAPPENE


```plaintext
frontend/
└──cypress/
  └── e2e/  
└── src/                     
    ├── assets/             
    ├── components/         
    ├── context/            
    ├── graphql/            
    │   ├── queries/
    │   ├── mutations/
    │   └── queryInterface.ts
    ├── hooks/              
    ├── pages/              
    ├── utils/              
    ├── App.tsx             
    ├── main.tsx           
    └── index.css           
                   
```

```plaintext
backend/
└── src/                     
    ├── graphql/             
    │   ├── typeDefs.ts      
    │   ├── resolvers.ts     
    │   ├── movieResolvers.ts
    │   ├── userResolvers.ts
    │   ├── genreResolvers.ts
    │   └── utils/           
    │
    ├── models/             
    │   ├── Movie.ts
    │   ├── Rating.ts
    │   └── User.ts
    │
    ├── db.ts                
    ├── index.ts             
    └── seed.ts              
 ```

## API/Schema-documentation
In this project, we have implemented a GraphQL API for movies, users, ratings and genres.
The API exposes queries for fetching movies (with filtering, sorting and pagination), searching titles, retrieving genres, authentication and user information.
Mutations allow the client to create/update/delete movies, rate movies, and register or log in a user.

## Testing
- **End-to-End testing (Cyrpess and Istanbul)**:
  - We use Cypress for end-to-end (E2E) tests that simulate real user interactions, such as navigating between pages, searching, filtering, and rating movies.
  - Istanbul is integrated with Cypress to collect code coverage, helping us see which parts of the application are done by the E2E tests.

- **Unit and Component testing (Vitest)**:**
  - Core UI components are tested in isolation to verify that they render correctly, handle props as expected, and respond to user interactions.
  - This helps catch regressions early before they affect full user flows.
 
- **Linting and formatting**
  - ESLint is used to enforce consistent code style and catch common issues in the codebase. 
  - Prettier is used for automatic code formatting, ensuring a consistent look and feel across all files.
  - NB! Still need more testing
 
- **Manual API testing (Apollo Sandbox)**
  - Apollo Sandbox was used to manually test and verify GraphQL queries and mutations during development.

## Accessibility
We aimed to make T36 Movies usable for as many people as possible by focusing on basic accessibility features in both design and implementation.

### Keyboard navigation
- The application can be navigated using only the keyboard.
- Interactive elements like buttons, links, filters and forms are reachable via the default tab order.
- Focus styles are visible, so users can see **where** they are on the page while tabbing.

### ARIA labels & semantic HTML
- We use semantic HTML elements where possible (e.g. `<header>`, `<main>`, `<nav>`, `<button>`) instead of only `<div>`s.
- ARIA attributes such as `aria-label` and `aria-expanded` are added on components.
- This helps screen readers better understand the structure and purpose of interactive elements.

### Color, contrast & dark mode
- The design is built around a limited color palette with readable contrast between text and background.
- Both **light** and **dark** mode are supported, which can improve readability in different environments and for users with light sensitivity.

### Screen reader friendliness
- Important UI elements (navigation, filters, movie cards) are given clear text labels or headings.
- Movie titles and buttons use descriptive text, so actions like “Rate movie” are understandable when read aloud.
- Dynamic updates such as filter changes are reflected in the movie list without unexpected page reloads, reducing confusion.

### Automated accessibility checks
- We have used tools such as **Lighthouse** during development to catch common accessibility issues (missing alt-text, low contrast, missing landmarks, etc.).
- Any critical issues reported by these tools were either fixed or noted for future improvement.

![alt text](image-1.png)


## The Use of AI-Tools
We used ChatGPT as a helper for both coding and writing during the project. It was mainly used to look over drafts, spot mistakes, and suggest improvements. All AI suggestions were treated as optional, and we always reviewed the changes ourselves before using them. If something was unclear, we discussed it together in the group. We were careful not to share any sensitive information (like NTNU usernames or computer names) by removing or replacing them before asking for help. All suggestions were checked with, and anything that didn’t follow good coding practices was rewritten before being committed.

For a more in depth explanation about how AI was used in this project, see our [AI Usage Documentation](./AI_USAGE.md).

## Known issues

### **Cypress setup status**
- Cypress, Istanbul coverage, and the full test environment were configured successfully.  
- Our original plan included writing several end-to-end tests for search, filtering, rating, navigation, and user authentication.  
- However, due to limited time near the deadline — as well as unforeseen events outside the project — we were only able to complete the setup and not the final test implementations. 
- The project is therefore ready for E2E test development, with all infrastructure already in place.

### **Comment system for UI**
- A comment system was initially planned, but was excluded due to time limitations so we could focus on delivering a complete and reliable rating experience.

### **View Rated Movies**
- We originally planned to include a “My Ratings” page showing an overview of all movies a user has rated, but this feature was not completed in time for the deadline.

### **Type Safety in GraphQL Resolvers**
We are aware that several of the GraphQL resolver files currently use `any` or `unknown`, which is not fully type-safe. Due to limited time, we were not able to refactor these types properly. With more time, we would have introduced shared interfaces and stronger TypeScript typing across all resolver arguments and return values.

### **Resolver refactoring attempt**
The group attempted to refactor the large `resolver.ts` file by splitting it into multiple modular resolver files.  
Overall, this restructuring worked very well and resulted in a much cleaner and more maintainable backend architecture.

However, we encountered a late-stage issue involving the `rateMovie` mutation, which we did not have time to fully resolve before the deadline. A nearly complete solution — with all other resolvers functioning correctly — is available in a pending pull request.

You can review our proposed approach here:  
**Pull Request:** [91-split-resolver-into-separate-resolver-files](https://git.ntnu.no/IT2810-H25/T36-Project-2/pull/114)

The team genuinely believes this refactoring improves the backend structure significantly, and we would appreciate if the attempt is taken into consideration.


## Collaboration methods
### **Live Share**
- We used VS Code Live Share for pair programming, especially in the early stages of backend development. It helped us solve setup issues together and ensured that everyone understood the codebase before moving on to individual tasks.

### **Git workflow** 
- We followed a simple Git workflow where all new work was developed in feature branches and merged into the `dev` branch first. This ensured that `main` always stayed stable and deployable, while `dev` functioned as a safe integration branch. Only after features were tested and verified in `dev` did we merge them into `main`, helping us avoid breaking the production-ready version of the project.

### Group Challanges
- Throughout the project period, the group encountered several challenges that affected both workflow and progress. Early in the semester, we were introduced to a new group member who later withdrew from the course, which required us to reorganize tasks and adjust our workload. In addition, periods of illness and other personal circumstances (will be described in the individual notes) also impacted availability and consistency. Despite this, the group continuously adapted, redistributed tasks, and worked to deliver a functional and complete project within the given timeframe.

## Authors:
- [@sofiakam](https://git.ntnu.no/sofiakam)
- [@anineo](https://git.ntnu.no/anineo)
- [@endremor](https://git.ntnu.no/endremor)
