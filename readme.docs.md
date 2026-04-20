# LendWise Project Documentation

## 1. Project Overview

`LendWise` is a full-stack MERN application for community book lending. The idea is simple:

- A user can create an account.
- A user can post books they own.
- Posted books go through admin review before becoming public.
- Other users can browse approved books and request to borrow them.
- The platform uses a credit system:
  - Borrowing a book costs credits.
  - Lending a book earns credits.
- Admins can review books, feature books, adjust user credits, and suspend users.
- The codebase also includes a subscription-ready model so premium functionality can be connected later through environment credentials.

This project is designed as a fresh MERN rebuild of the original app flow seen on `booklooop.base44.app`.

## 2. What MERN Means

`MERN` is a common full-stack JavaScript stack:

- `MongoDB`
  - A NoSQL database used to store users, books, requests, subscriptions, and transactions.
- `Express.js`
  - A backend framework for Node.js used to build REST APIs.
- `React`
  - A frontend library used to build the browser UI.
- `Node.js`
  - The JavaScript runtime used to run the server and tooling.

In this project:

- `MongoDB` stores the application data.
- `Express` provides the API routes under `/api`.
- `React` renders the web app pages.
- `Node.js` runs both the backend server and frontend tooling.

## 3. High-Level Architecture

The project is split into two main applications:

- `client/`
  - The React frontend
- `server/`
  - The Express backend

The root project also contains:

- `package.json`
  - Root scripts to run both apps together
- `.env`
  - Real environment file where credentials will be pasted
- `.env.example`
  - Example template for environment values
- `README.md`
  - Short quick-start guide
- `readme.docs.md`
  - This detailed documentation file

### Request flow

The app works like this:

1. A browser opens the React frontend.
2. React sends requests to backend endpoints such as `/api/auth/login` or `/api/books`.
3. Express receives the request.
4. Middleware checks authentication and permissions when needed.
5. Controllers process the request logic.
6. Mongoose models talk to MongoDB.
7. The backend returns JSON.
8. React updates the UI based on the response.

## 4. Monorepo Structure

This repo uses a simple monorepo style. That means both frontend and backend live in the same root project.

### Root

- [package.json](/c:/Users/adars/Desktop/project_final/package.json)
  - Defines workspace packages and root scripts.
- [.env](/c:/Users/adars/Desktop/project_final/.env)
  - Stores runtime values like Mongo connection string, JWT secret, and upload settings.
- [.env.example](/c:/Users/adars/Desktop/project_final/.env.example)
  - Safe example of required variables.
- [README.md](/c:/Users/adars/Desktop/project_final/README.md)
  - Short project intro and run instructions.

### Backend

- [server/src/index.js](/c:/Users/adars/Desktop/project_final/server/src/index.js)
  - Starts the server, connects to MongoDB, and seeds an admin if configured.
- [server/src/app.js](/c:/Users/adars/Desktop/project_final/server/src/app.js)
  - Creates the Express app, attaches middleware, routes, and error handlers.

### Frontend

- [client/src/main.jsx](/c:/Users/adars/Desktop/project_final/client/src/main.jsx)
  - React entry point.
- [client/src/App.jsx](/c:/Users/adars/Desktop/project_final/client/src/App.jsx)
  - Defines the frontend routes and route guards.

## 5. Technology Stack

## Backend stack

- `Node.js`
  - Runs the backend JavaScript.
- `Express`
  - Handles routing and HTTP server behavior.
- `Mongoose`
  - Object data mapper for MongoDB.
- `bcryptjs`
  - Hashes passwords securely before storing them.
- `jsonwebtoken`
  - Creates and verifies JWT tokens for auth.
- `cors`
  - Allows frontend and backend to talk across origins in development.
- `multer`
  - Handles image upload parsing.
- `morgan`
  - Logs HTTP requests.
- `dotenv`
  - Loads environment variables from `.env`.
- `cookie-parser`
  - Included for cookie parsing support if needed later.

## Frontend stack

- `React`
  - Builds reusable UI components.
- `React Router`
  - Handles page routing without full page reloads.
- `Vite`
  - Fast frontend dev server and production bundler.
- `Vitest`
  - Test runner for frontend tests.
- `Testing Library`
  - Helps test React components from a user perspective.

## Development tooling

- `concurrently`
  - Runs server and client dev commands together from the root.
- `nodemon`
  - Restarts the Node server automatically when backend files change.

## 6. Environment Variables

The project uses the root [`.env`](/c:/Users/adars/Desktop/project_final/.env) file for runtime configuration.

### Current variables

- `PORT`
  - Port used by the backend server.
- `MONGODB_URI`
  - MongoDB connection string.
- `JWT_SECRET`
  - Secret key used to sign and verify JSON Web Tokens.
- `CLIENT_URL`
  - Allowed frontend origin for CORS.
- `UPLOAD_PROVIDER`
  - Current upload strategy. The code is prepared for provider-based uploads, with local uploads enabled now.
- `UPLOAD_DIR`
  - Local directory name used for stored uploads on the server.
- `CLOUDINARY_CLOUD_NAME`
  - Placeholder for future Cloudinary integration.
- `CLOUDINARY_API_KEY`
  - Placeholder for future Cloudinary integration.
- `CLOUDINARY_API_SECRET`
  - Placeholder for future Cloudinary integration.
- `PAYMENT_PROVIDER`
  - Selected payment vendor placeholder. Current default is `stripe`.
- `STRIPE_SECRET_KEY`
  - Placeholder for Stripe secret key.
- `STRIPE_WEBHOOK_SECRET`
  - Placeholder for Stripe webhook secret.
- `STRIPE_PRICE_ID`
  - Placeholder for a Stripe plan or product price ID.
- `ADMIN_EMAIL_SEED`
  - If provided, an admin user can be created automatically at startup.
- `ADMIN_PASSWORD_SEED`
  - Password for the seeded admin account.
- `BORROW_CREDIT_COST`
  - Credits deducted when a user successfully borrows a book.
- `LEND_CREDIT_REWARD`
  - Credits awarded to the owner when a borrow request is accepted.
- `RETURN_CREDIT_REWARD`
  - Optional reward when a book is marked returned.

### Why `.env` matters

Environment variables let you keep sensitive or deployment-specific values outside the source code. That includes:

- secrets
- database URLs
- payment credentials
- service provider keys

This makes the app safer and easier to configure for local, staging, and production environments.

## 7. Backend Architecture

The backend uses a layered structure:

- `config`
  - app configuration and database connection
- `models`
  - MongoDB schemas
- `controllers`
  - request-handling business logic
- `routes`
  - endpoint definitions
- `middleware`
  - shared request checks like auth and error handling
- `services`
  - reusable service logic like uploads and credit updates
- `utils`
  - helper functions and utilities

## 8. Backend Config Files

### [server/src/config/env.js](/c:/Users/adars/Desktop/project_final/server/src/config/env.js)

This file loads environment variables and normalizes them into one `env` object.  
Why this matters:

- centralizes config access
- avoids repeating `process.env` all over the code
- converts string values into numbers where needed

### [server/src/config/db.js](/c:/Users/adars/Desktop/project_final/server/src/config/db.js)

This file connects the app to MongoDB using Mongoose.  
It also throws an error if `MONGODB_URI` is missing.

## 9. Backend Models and Data Design

Models describe the shape of the database documents.

### [server/src/models/User.js](/c:/Users/adars/Desktop/project_final/server/src/models/User.js)

Represents the main account identity.

Fields:

- `fullName`
  - User’s display name
- `email`
  - Unique login identity
- `passwordHash`
  - Hashed password, never stored as plain text
- `role`
  - Either `user` or `admin`

### [server/src/models/UserProfile.js](/c:/Users/adars/Desktop/project_final/server/src/models/UserProfile.js)

Stores profile and platform-state data that sits beside the main user.

Fields:

- `user`
  - Reference to the `User`
- `avatarUrl`
  - Optional profile image
- `location`
  - Optional location field
- `bio`
  - Optional description
- `credits`
  - Current borrowing credits
- `isSuspended`
  - Whether the user is blocked from certain actions

Why separate `User` and `UserProfile`:

- keeps core auth data separate from profile/platform data
- makes future extensions cleaner

### [server/src/models/Book.js](/c:/Users/adars/Desktop/project_final/server/src/models/Book.js)

Represents a posted book.

Fields:

- `owner`
  - Reference to the user who posted the book
- `title`
  - Book title
- `author`
  - Book author
- `genre`
  - Book genre/category
- `condition`
  - Physical condition of the book
- `description`
  - Listing description
- `photos`
  - Array of uploaded image URLs
- `isFeatured`
  - Whether admin marked the book as featured
- `reviewStatus`
  - Book moderation and circulation status
- `currentBorrower`
  - User currently borrowing it, if any

#### Book statuses

- `pending_review`
  - Just posted, waiting for admin approval
- `available`
  - Approved and open for borrow requests
- `borrowed`
  - Currently lent out
- `rejected`
  - Rejected by admin and not publicly visible

### [server/src/models/BorrowRequest.js](/c:/Users/adars/Desktop/project_final/server/src/models/BorrowRequest.js)

Represents a request from one user to borrow a specific book.

Fields:

- `book`
  - Requested book
- `borrower`
  - User asking to borrow
- `owner`
  - Book owner
- `message`
  - Optional borrower note
- `status`
  - Request lifecycle state

#### Borrow request statuses

- `pending`
  - Waiting for owner decision
- `accepted`
  - Owner approved and the book is now borrowed
- `declined`
  - Owner rejected the request
- `returned`
  - Borrow cycle completed

### [server/src/models/CreditTransaction.js](/c:/Users/adars/Desktop/project_final/server/src/models/CreditTransaction.js)

Tracks changes to a user’s credit balance.

Fields:

- `user`
  - The user whose balance changed
- `amount`
  - Positive or negative credit value
- `type`
  - Reason category for the change
- `description`
  - Human-readable explanation
- `relatedBook`
  - Optional related book
- `relatedBorrowRequest`
  - Optional related request

#### Credit transaction types

- `borrow`
  - Credits spent by borrower
- `lend_reward`
  - Credits awarded to lender
- `return_reward`
  - Optional reward when book is returned
- `admin_adjustment`
  - Manual admin change
- `subscription`
  - Reserved for premium/subscription-related credit events

### [server/src/models/Subscription.js](/c:/Users/adars/Desktop/project_final/server/src/models/Subscription.js)

Prepared for future premium features.

Fields:

- `user`
  - The subscribed user
- `plan`
  - `free` or `premium`
- `status`
  - Subscription state
- `provider`
  - Payment provider name
- `providerCustomerId`
  - External customer identifier
- `providerSubscriptionId`
  - External subscription identifier
- `renewsAt`
  - Renewal date
- `isPremiumUnlocked`
  - Boolean gate for premium benefits

This model exists even though checkout is not live yet, so payment integration can be added without redesigning the data layer.

## 10. Backend Middleware

Middleware runs during request processing before the controller finishes the request.

### [server/src/middleware/auth.js](/c:/Users/adars/Desktop/project_final/server/src/middleware/auth.js)

Contains three important access-control functions:

- `requireAuth`
  - Verifies the JWT token from the `Authorization` header
  - Loads the current user and profile
  - Attaches them to `req.user`
- `requireAdmin`
  - Ensures current user is an admin
- `requireActiveUser`
  - Blocks suspended users from sensitive actions

### [server/src/middleware/errorHandler.js](/c:/Users/adars/Desktop/project_final/server/src/middleware/errorHandler.js)

Contains:

- `notFound`
  - Returns JSON `404` for missing routes
- `errorHandler`
  - Returns clean JSON errors instead of crashing the server

## 11. Backend Utility Files

### [server/src/utils/apiError.js](/c:/Users/adars/Desktop/project_final/server/src/utils/apiError.js)

A small custom error class that stores an HTTP status code with an error message.

### [server/src/utils/asyncHandler.js](/c:/Users/adars/Desktop/project_final/server/src/utils/asyncHandler.js)

Wraps async route handlers so thrown errors go to Express error middleware correctly.

### [server/src/utils/jwt.js](/c:/Users/adars/Desktop/project_final/server/src/utils/jwt.js)

Contains:

- `signToken`
  - Creates a JWT token
- `verifyToken`
  - Validates a JWT token

### [server/src/utils/seedAdmin.js](/c:/Users/adars/Desktop/project_final/server/src/utils/seedAdmin.js)

If `ADMIN_EMAIL_SEED` and `ADMIN_PASSWORD_SEED` are provided, this creates:

- an admin `User`
- a matching `UserProfile`
- a premium `Subscription`

This makes local setup easier for testing admin features.

## 12. Backend Services

### [server/src/services/uploadService.js](/c:/Users/adars/Desktop/project_final/server/src/services/uploadService.js)

Handles local image storage with `multer`.

Current behavior:

- creates the upload folder if it does not exist
- stores uploaded images under `server/uploads`
- generates public URLs for saved images

Why it is called a service:

- upload behavior is isolated from controller logic
- easier to swap local upload with a cloud provider later

### [server/src/services/creditService.js](/c:/Users/adars/Desktop/project_final/server/src/services/creditService.js)

Centralizes balance updates and transaction logging.

Current behavior:

- increments or decrements credits in `UserProfile`
- creates a `CreditTransaction` record

Why this is important:

- keeps credit updates consistent
- avoids duplicating balance logic across multiple controllers

## 13. Backend Controllers

Controllers contain the actual business logic for each route group.

### [server/src/controllers/authController.js](/c:/Users/adars/Desktop/project_final/server/src/controllers/authController.js)

Handles authentication.

Functions:

- `register`
  - Creates user account
  - hashes password using `bcryptjs`
  - creates `UserProfile`
  - creates a starter `Subscription`
  - returns JWT token and user data
- `login`
  - checks email and password
  - returns JWT token and normalized user data
- `me`
  - returns the authenticated user’s current profile data

### [server/src/controllers/bookController.js](/c:/Users/adars/Desktop/project_final/server/src/controllers/bookController.js)

Handles book listing and shelf data.

Functions:

- `listBooks`
  - public browse endpoint
  - supports text search
  - supports genre filter
  - supports featured filter
  - optionally supports listing current user’s own books
- `getBook`
  - returns one book in detail
  - includes owner info
  - includes active request info for current user
- `createBook`
  - creates a new listing with `pending_review`
- `getShelf`
  - returns current user’s personal dashboard data:
    - owned books
    - borrowed requests
    - incoming requests
    - profile

### [server/src/controllers/borrowRequestController.js](/c:/Users/adars/Desktop/project_final/server/src/controllers/borrowRequestController.js)

Handles lending workflow.

Functions:

- `createBorrowRequest`
  - validates book availability
  - blocks self-borrow
  - checks user credits
  - prevents duplicate active requests
- `respondToBorrowRequest`
  - owner can accept, decline, or mark returned
  - on `accepted`:
    - book becomes `borrowed`
    - borrower loses credits
    - owner gains lending reward credits
  - on `returned`:
    - book becomes `available`
    - optional return reward is applied
- `listBorrowRequests`
  - returns requests where current user is either borrower or owner

### [server/src/controllers/creditController.js](/c:/Users/adars/Desktop/project_final/server/src/controllers/creditController.js)

Contains:

- `getTransactions`
  - returns current user’s credit history

### [server/src/controllers/adminController.js](/c:/Users/adars/Desktop/project_final/server/src/controllers/adminController.js)

Handles admin moderation and management.

Functions:

- `getDashboard`
  - returns pending books, all books, users, profiles, and subscriptions
- `reviewBook`
  - approves or rejects pending books
- `toggleFeatured`
  - switches featured state on a book
- `toggleSuspended`
  - suspends or unsuspends a user profile
- `adjustCredits`
  - manually adds or removes credits from a user
- `updateSubscription`
  - updates subscription state

### [server/src/controllers/uploadController.js](/c:/Users/adars/Desktop/project_final/server/src/controllers/uploadController.js)

Contains:

- `uploadImages`
  - processes uploaded files
  - returns public URLs

## 14. Backend Routes

Routes connect URLs to controllers.

### [server/src/routes/authRoutes.js](/c:/Users/adars/Desktop/project_final/server/src/routes/authRoutes.js)

Endpoints:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### [server/src/routes/bookRoutes.js](/c:/Users/adars/Desktop/project_final/server/src/routes/bookRoutes.js)

Endpoints:

- `GET /api/books`
- `GET /api/books/shelf/me`
- `GET /api/books/:id`
- `POST /api/books`

### [server/src/routes/borrowRequestRoutes.js](/c:/Users/adars/Desktop/project_final/server/src/routes/borrowRequestRoutes.js)

Endpoints:

- `GET /api/borrow-requests`
- `POST /api/borrow-requests`
- `PATCH /api/borrow-requests/:id/respond`

### [server/src/routes/creditRoutes.js](/c:/Users/adars/Desktop/project_final/server/src/routes/creditRoutes.js)

Endpoints:

- `GET /api/credits/transactions`

### [server/src/routes/adminRoutes.js](/c:/Users/adars/Desktop/project_final/server/src/routes/adminRoutes.js)

Endpoints:

- `GET /api/admin/dashboard`
- `PATCH /api/admin/books/:id/review`
- `PATCH /api/admin/books/:id/featured`
- `PATCH /api/admin/users/:userId/suspended`
- `POST /api/admin/users/:userId/credits`
- `PATCH /api/admin/subscriptions/:userId`

### [server/src/routes/uploadRoutes.js](/c:/Users/adars/Desktop/project_final/server/src/routes/uploadRoutes.js)

Endpoints:

- `POST /api/uploads`

## 15. Authentication System

Authentication is based on `JWT` which stands for `JSON Web Token`.

### What a JWT is

A JWT is a signed token that the server issues after successful login or signup.  
The client stores the token and sends it back with future requests in the `Authorization` header.

Format:

```txt
Authorization: Bearer <token>
```

### Auth flow in this project

1. User signs up or logs in.
2. Backend validates credentials.
3. Backend signs a JWT using `JWT_SECRET`.
4. Backend returns the token to the frontend.
5. Frontend stores the token in `localStorage` under `lendwise_token`.
6. Future API calls attach that token automatically.
7. Backend middleware verifies the token and loads the user.

### Password hashing

Passwords are not stored directly.  
Instead:

- `bcryptjs` hashes the password during registration
- login compares the entered password against the stored hash

This is a core security practice.

### Role-based access

The app has two roles:

- `user`
- `admin`

Admin-only access is enforced by `requireAdmin`.

### Suspension logic

Even if a suspended user is still authenticated, `requireActiveUser` can block them from actions like:

- posting books
- making borrow requests
- responding to certain request actions

## 16. Frontend Architecture

The frontend is a React SPA.  
`SPA` means `Single Page Application`, where route changes happen in the browser without a full server-rendered page reload.

### Frontend entry

### [client/src/main.jsx](/c:/Users/adars/Desktop/project_final/client/src/main.jsx)

This file:

- renders the React app
- wraps it with `BrowserRouter`
- wraps it with `AuthProvider`
- loads global styles

### [client/src/App.jsx](/c:/Users/adars/Desktop/project_final/client/src/App.jsx)

This file defines page routes:

- `/`
- `/browse`
- `/auth`
- `/post-book`
- `/book/:id`
- `/my-shelf`
- `/admin`

It also applies:

- `ProtectedRoute` for logged-in pages
- `AdminRoute` for the admin panel

## 17. Frontend Auth State

### [client/src/context/AuthContext.jsx](/c:/Users/adars/Desktop/project_final/client/src/context/AuthContext.jsx)

This is the main frontend auth state manager.

It stores:

- `user`
- `loading`
- `isAuthenticated`

It exposes:

- `login`
- `register`
- `logout`

### What a React Context is

React Context is a way to share state across many components without passing props manually through every level.

In this project, auth state is global, so Context is a good fit.

### Initial auth check

When the app loads:

- it checks `localStorage` for `lendwise_token`
- if a token exists, it calls `/api/auth/me`
- if valid, it restores the session
- if invalid, it clears the token

## 18. Frontend API Layer

The frontend keeps API calls in dedicated files.

### [client/src/api/http.js](/c:/Users/adars/Desktop/project_final/client/src/api/http.js)

This is the shared request helper.

Responsibilities:

- prefixes paths with `/api`
- attaches JWT token automatically
- sets JSON headers
- supports `FormData` for uploads
- throws clean errors when requests fail

### Other frontend API modules

- [client/src/api/auth.js](/c:/Users/adars/Desktop/project_final/client/src/api/auth.js)
  - auth calls
- [client/src/api/books.js](/c:/Users/adars/Desktop/project_final/client/src/api/books.js)
  - book and shelf calls
- [client/src/api/borrowRequests.js](/c:/Users/adars/Desktop/project_final/client/src/api/borrowRequests.js)
  - borrow workflow calls
- [client/src/api/credits.js](/c:/Users/adars/Desktop/project_final/client/src/api/credits.js)
  - credit history calls
- [client/src/api/admin.js](/c:/Users/adars/Desktop/project_final/client/src/api/admin.js)
  - admin actions
- [client/src/api/uploads.js](/c:/Users/adars/Desktop/project_final/client/src/api/uploads.js)
  - image uploads

## 19. Frontend Route Guards

### [client/src/components/ProtectedRoute.jsx](/c:/Users/adars/Desktop/project_final/client/src/components/ProtectedRoute.jsx)

Purpose:

- blocks access to pages that require login
- redirects guests to `/auth`

Used for:

- `/post-book`
- `/my-shelf`

### [client/src/components/AdminRoute.jsx](/c:/Users/adars/Desktop/project_final/client/src/components/AdminRoute.jsx)

Purpose:

- blocks access unless the user exists and has role `admin`

Used for:

- `/admin`

## 20. Frontend Layout and Shared UI

### [client/src/layout/Layout.jsx](/c:/Users/adars/Desktop/project_final/client/src/layout/Layout.jsx)

This is the shared shell around all pages.

Includes:

- sticky top navigation
- route links
- auth actions
- footer
- user credit display

### Shared components

- [client/src/components/BookCard.jsx](/c:/Users/adars/Desktop/project_final/client/src/components/BookCard.jsx)
  - reusable book preview card
- [client/src/components/SectionTitle.jsx](/c:/Users/adars/Desktop/project_final/client/src/components/SectionTitle.jsx)
  - reusable page section heading block

## 21. Frontend Pages

### [client/src/pages/HomePage.jsx](/c:/Users/adars/Desktop/project_final/client/src/pages/HomePage.jsx)

Purpose:

- hero section
- featured books
- credit system summary
- main calls to action

### [client/src/pages/BrowsePage.jsx](/c:/Users/adars/Desktop/project_final/client/src/pages/BrowsePage.jsx)

Purpose:

- list available books
- support search
- support genre filtering

### [client/src/pages/PostBookPage.jsx](/c:/Users/adars/Desktop/project_final/client/src/pages/PostBookPage.jsx)

Purpose:

- allow authenticated user to create a listing
- upload optional photos
- submit book for admin review

### [client/src/pages/BookDetailPage.jsx](/c:/Users/adars/Desktop/project_final/client/src/pages/BookDetailPage.jsx)

Purpose:

- show full book information
- show owner details
- allow eligible users to create a borrow request

### [client/src/pages/MyShelfPage.jsx](/c:/Users/adars/Desktop/project_final/client/src/pages/MyShelfPage.jsx)

Purpose:

- personal dashboard for the logged-in user
- show owned books
- show borrowed books
- show incoming requests
- show credit transactions

### [client/src/pages/AdminPage.jsx](/c:/Users/adars/Desktop/project_final/client/src/pages/AdminPage.jsx)

Purpose:

- review pending books
- feature and unfeature books
- suspend and unsuspend users
- add or remove credits

### [client/src/pages/AuthPage.jsx](/c:/Users/adars/Desktop/project_final/client/src/pages/AuthPage.jsx)

Purpose:

- login mode
- register mode
- form state and validation errors

## 22. Frontend Styling

### [client/src/styles/global.css](/c:/Users/adars/Desktop/project_final/client/src/styles/global.css)

This file contains the full global visual system.

Design direction in this build:

- warm paper-like background
- library-inspired brown and amber palette
- rounded cards
- serif-first look
- responsive layouts for desktop and mobile

### Important CSS concepts used

- `:root`
  - Stores CSS custom properties like colors and shadows
- `grid`
  - Used for layout sections such as hero, cards, and forms
- `flex`
  - Used for alignment rows like nav, tab bars, and buttons
- `media query`
  - Adjusts layouts on smaller screens

## 23. Upload System

The project currently uses local server-side storage.

### How upload works

1. User chooses images in `Post Book`.
2. Frontend sends `FormData` to `/api/uploads`.
3. `multer` processes the upload.
4. Images are saved in `server/uploads`.
5. Backend returns public URLs.
6. Those URLs are stored in the book document.

### Why this design is useful

- easy to run locally
- no third-party account required initially
- cloud upload can be added later using the provider placeholders in `.env`

## 24. Credit System

Credits are the platform economy.

### Current rules

- Borrowing a book costs `BORROW_CREDIT_COST`
- Accepting a borrow request rewards the owner with `LEND_CREDIT_REWARD`
- Returning a book can reward based on `RETURN_CREDIT_REWARD`
- Admin can manually adjust credits

### Where balances are stored

- current balance: `UserProfile.credits`
- history log: `CreditTransaction`

### Why transaction logs matter

Without transaction logs, you only know the final balance.  
With transaction logs, you can explain how the balance changed over time.

## 25. Admin System

Admins have elevated control over the platform.

### Admin capabilities in this project

- review pending books
- reject books
- feature or unfeature books
- suspend or unsuspend users
- add or remove credits
- manage subscription state

### Why moderation exists

Book moderation helps keep the public catalog cleaner and more trustworthy.

## 26. Subscription and Payment Readiness

Payment checkout is not fully active yet, but the system is prepared for it.

### What is already implemented

- `Subscription` model
- admin-facing subscription update path
- payment provider env placeholders
- premium unlock boolean

### What is not yet implemented

- real Stripe checkout session flow
- webhook event processing
- billing UI
- premium feature-specific screens

This means the codebase is `payment-ready`, not `payment-complete`.

## 27. Security Notes

Important security choices already in place:

- passwords are hashed with `bcryptjs`
- protected routes require JWT tokens
- admin routes require admin role
- suspended users can be blocked from sensitive actions
- environment secrets are kept outside code

Areas that can be improved later for production hardening:

- refresh tokens
- rate limiting
- stronger input validation library
- CSRF strategy if cookies are introduced later
- audit logging
- image content validation

## 28. Testing

### Backend

Current backend tests live in:

- [server/tests/app.test.js](/c:/Users/adars/Desktop/project_final/server/tests/app.test.js)

What is covered now:

- health route works
- unknown routes return 404 JSON

### Frontend

Current frontend tests live in:

- [client/src/__tests__/ProtectedRoute.test.jsx](/c:/Users/adars/Desktop/project_final/client/src/__tests__/ProtectedRoute.test.jsx)

What is covered now:

- guest users are redirected away from protected pages

### Test setup

- [client/src/__tests__/setup.js](/c:/Users/adars/Desktop/project_final/client/src/__tests__/setup.js)
  - configures `jest-dom` matchers for Vitest

## 29. Scripts

### Root scripts

From [package.json](/c:/Users/adars/Desktop/project_final/package.json):

- `npm run dev`
  - runs client and server together
- `npm run dev:server`
  - runs only backend
- `npm run dev:client`
  - runs only frontend
- `npm run build`
  - builds frontend production bundle
- `npm test`
  - runs server and client tests

### Server scripts

From [server/package.json](/c:/Users/adars/Desktop/project_final/server/package.json):

- `npm --prefix server run dev`
- `npm --prefix server start`
- `npm --prefix server test`

### Client scripts

From [client/package.json](/c:/Users/adars/Desktop/project_final/client/package.json):

- `npm --prefix client run dev`
- `npm --prefix client run build`
- `npm --prefix client run preview`
- `npm --prefix client test`

## 30. Local Development Setup

### Step 1

Fill in [`.env`](/c:/Users/adars/Desktop/project_final/.env)

At minimum you should set:

- `MONGODB_URI`
- `JWT_SECRET`

Recommended for admin access:

- `ADMIN_EMAIL_SEED`
- `ADMIN_PASSWORD_SEED`

### Step 2

Install dependencies:

```bash
npm install
```

### Step 3

Run the app:

```bash
npm run dev
```

### Step 4

Open:

- frontend: `http://localhost:5173`
- backend API: `http://localhost:5000/api`

## 31. Deployment Considerations

For deployment, you would typically:

- host the React frontend on a static platform or Node-compatible frontend host
- host the Express API on a Node server or cloud platform
- use a managed MongoDB instance
- set production `.env` values securely in the hosting platform

Important production needs:

- production MongoDB URI
- strong JWT secret
- correct `CLIENT_URL`
- persistent upload provider
- HTTPS

## 32. Common Terms Explained

### API

`API` means `Application Programming Interface`.  
In this project, it mainly refers to the backend endpoints the frontend calls.

### REST API

A style where URLs and HTTP verbs represent actions on resources.

Examples:

- `GET /api/books`
- `POST /api/auth/login`
- `PATCH /api/admin/books/:id/review`

### Endpoint

A specific URL in the backend API.

### Middleware

Reusable code that runs during request handling before the final controller response.

### Controller

The function that contains the main business logic for a route.

### Model

A schema-backed representation of database data.

### Schema

The structure and rules for stored data.

### JWT

Signed token used for stateless authentication.

### Hashing

A one-way transformation used to store passwords safely.

### CORS

Cross-Origin Resource Sharing.  
A browser security rule that controls whether one origin can talk to another.

### SPA

Single Page Application.  
The frontend changes views without a full browser reload.

### State

The data a component or app currently holds and uses to render UI.

### Context

A React feature for sharing state globally.

### Props

Inputs passed from one React component to another.

### FormData

A browser API used to send files and form fields together.

### Mongoose populate

A feature that replaces reference IDs with the related full document data.

## 33. Current Limitations

This build is functional, but a few areas are intentionally lightweight:

- validation is mostly manual and can be made stricter
- payment checkout is not live yet
- backend test coverage is minimal
- frontend tests are minimal
- no refresh token/session rotation system yet
- local uploads are better for development than long-term production

## 34. Suggested Next Improvements

- add schema validation with `zod` or `joi`
- add refresh tokens
- add paginated browse API
- add email notifications for borrow requests
- add real Stripe checkout and webhook processing
- add cloud image uploads
- add richer admin analytics
- add more automated tests for borrowing and moderation flows

## 35. Final Summary

This project is a complete MERN foundation for a community book-lending platform.

It already includes:

- full frontend and backend separation
- JWT authentication
- role-based admin authorization
- MongoDB models for core domain entities
- moderated book listing flow
- borrow request lifecycle
- credit tracking
- upload support
- premium-ready subscription data model
- testing and build setup

If someone joins this project fresh, the main idea to remember is:

`React shows the app, Express runs the logic, MongoDB stores the data, JWT protects the users, and the credit system drives the lending workflow.`
