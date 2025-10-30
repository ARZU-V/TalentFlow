# TalentFlow

TalentFlow is a comprehensive frontend talent management ecosystem, built with **React**, **TypeScript**, and **Vite**. This high-fidelity application simulates a modern HR platform, empowering human resources teams to manage requisitions, evaluate candidates, and streamline the complete talent acquisition workflow with precision and efficiency.

## Core Capabilities

### Functional Modules

* **Job Requisition Management**: Architect, publish, and maintain job postings, detailing specific role requirements and tracking statuses.
* **Applicant Lifecycle Tracking**: Monitor and manage the end-to-end candidate pipeline, from initial application to final decision.
* **Dynamic Assessment Engine**: Construct multi-stage, customizable assessments utilizing a wide variety of question formats.
* **Instant Preview & Validation**: Immediately review and test assessment flows from the candidate's perspective prior to deployment.
* **Candidate Performance Analytics**: Collate, review, and evaluate applicant submissions and performance data.
* **HR Analytics Dashboard**: Visualize key performance indicators (KPIs) and essential hiring metrics on a centralized dashboard.

### Sophisticated Functionality

* **Dynamic Question Branching**: Implement conditional logic to intelligently show or hide assessment questions based on a candidate's previous responses.
* **Real-time Input Validation**: Ensure data integrity with client-side validation rules that provide immediate user feedback.
* **Responsive, Mobile-First Architecture**: Guarantees a seamless and accessible user experience across all devices, from desktop to mobile.
* **High-Fidelity API Mocking**: Leverages MSW (Mock Service Worker) to intercept requests and simulate a complete backend, enabling full application functionality without a live server.
* **Local Data Persistence**: Utilizes Dexie.js as a robust wrapper for IndexedDB, enabling persistent, complex client-side storage of application state.

---
### Supported Assessment Modules

* Single Choice (Radio)
* Multiple Choice (Checkbox)
* Short Text Response
* Long Text (Paragraph) Response
* Numeric Input
* File Upload


## Technology & Architecture

### Core Frontend & Build

* **React 19.1.1**: Powering the component-based UI with the latest concurrent features.
* **TypeScript 5.8.3**: Enforcing strict type safety and improving developer experience across the codebase.
* **Vite 7.1.2**: Next-generation build tooling providing instant HMR and optimized production builds.
* **React Router DOM 7.9.0**: Handling all client-side routing and navigation.
* **Tailwind CSS 4.1.13**: A utility-first CSS framework for rapid, responsive UI development.

### Data & State

* **Dexie 4.2.0**: A minimalist wrapper for IndexedDB, managing all client-side persistent storage.
* **MSW 2.11.2**: Mock Service Worker for seamless API mocking at the network level.
* **Axios 1.12.1**: A promise-based HTTP client for all data-fetching operations.

### Component Library & UX

* **Radix UI**: Providing accessible, unstyled component primitives for building the design system.
* **Lucide React**: A clean and consistent icon library.
* **React Hot Toast**: Delivering sleek and simple user notifications.
* **Class Variance Authority (CVA)**: Managing component variants and styles effectively.

### Tooling & Developer Experience

* **ESLint**: Enforcing code quality and style consistency.
* **TypeScript ESLint**: Integrating TypeScript-specific linting rules.
* **Faker.js**: Generating realistic seed data for development and testing.
---
## Application Workflows

### Candidate Journey

1.  **Discovery**: `Landing Page` → `Browse Jobs` → `View Job Details`
2.  **Application**: `Click Apply` → `Fill Application Form` → `Submit Application`
3.  **Engagement**: `Receive Confirmation Email` → (Optional) `Complete Assessment`
4.  **Progression**: `View Application Status` → `Interview Scheduling`

### HR Management Flow

1.  **Strategy**: `Access HR Dashboard` → `Review Hiring Metrics` → `Identify Staffing Needs`
2.  **Requisition**: `Create New Job Posting` → `Define Role Requirements` → `Publish Job`
3.  **Screening**: `Monitor Incoming Applications` → `Review Candidate Profiles`
4.  **Evaluation**: `Build Assessment` → `Link to Job Posting` → `Evaluate Submissions`
5.  **Decision**: `Manage Candidate Pipeline` → `Conduct Interviews` → `Make Hiring Decision`

### Assessment Creation Process

1.  **Structure**: `Open Assessment Builder` → `Create Sections` (e.g., "Technical", "Cognitive") → `Add Questions`
2.  **Configuration**: `Select Question Type` (e.g., text, multiple choice) → `Set Validation Rules` → `Implement Conditional Logic`
3.  **Deployment**: `Preview Assessment Flow` → `Test Conditional Logic` → `Publish Assessment`
4.  **Execution**: `Attach Published Assessment to Job` → `Candidates Complete` → `Review Results`

## 📂 Project Structure

The project follows a feature-driven, modular directory structure designed for scalability and maintainability.

```
src/
├── components/           # Shared and feature-specific React components
│   ├── common/           # Application-wide components (e.g., JobCard, Skeleton)
│   ├── HrDashboard/      # Components specific to the HR Dashboard module
│   ├── Jobs/             # Components for job listing and details
│   ├── layout/           # Structural components (Header, Sidebar, HrLayout)
│   ├── sections/         # Components for the public-facing landing page
│   └── ui/               # Atomic, unstyled UI primitives (Button, Card, Logo)
├── pages/                # Top-level route components (views)
│   ├── AssessmentBuilder.tsx
│   ├── AssessmentPreview.tsx
│   ├── ...
│   └── Landing.tsx
├── services/             # Houses all business logic, data-fetching, and state
│   ├── db/               # Dexie.js (IndexedDB) schema and service layer
│   ├── mocks/            # MSW (Mock Service Worker) handlers and definitions
│   └── seed/             # Database seeding scripts (Faker.js)
├── types/                # Global TypeScript interfaces and type definitions
├── utils/                # Shared helper functions and constants (e.g., formatters)
└── main.tsx              # Application entry point and root provider
```

---

## 🚀 Getting Started

### Prerequisites

* **Node.js**: v18.0.0 or higher
* **Package Manager**: `npm` or `yarn`

### Local Development

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd talentflow
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:5173` (or the next available port).

### Core NPM Scripts

```bash
npm run dev      # Starts the Vite development server with HMR
npm run build    # Compiles and minifies the application for production
npm run preview  # Serves the production build locally for verification
npm run lint     # Executes ESLint to analyze code for style and errors
```

---

## 🏛️ Architectural Overview

### Frontend

* A modular, component-based architecture using **React 19**.
* **Full TypeScript coverage** ensures type safety, scalability, and an improved developer experience.
* A responsive, mobile-first UI built with the **Tailwind CSS** utility-first framework.

### Data & State Management

* A **high-fidelity mock backend** powered by **MSW (Mock Service Worker)**, intercepting network requests to simulate a real API.
* Persistent client-side storage via **Dexie.js** (an IndexedDB wrapper) to enable a robust, stateful, offline-capable experience.
* Database seeding with **Faker.js** for generating realistic development and testing data.

### Routing

* Client-side navigation and view management handled by **React Router DOM v7**.
* Features **protected routes** and **nested layouts** to create distinct application areas (e.g., the secure HR Dashboard vs. public-facing job boards).

---

## 💡 Key Technical Decisions & Rationale

**Why React 19?**

* Leverages **concurrent rendering** and **automatic batching** for superior UI performance, responsiveness, and reduced jank.
* Utilizes new hooks and APIs (like `use`) to streamline asynchronous data fetching and state management, reducing boilerplate.

**Why Vite over Create React App?**

* Provides **near-instant HMR** (Hot Module Replacement) and server start times by leveraging native ES modules during development.
* Employs an **optimized build process** using Rollup, resulting in smaller, more efficient production bundles.

**Why Dexie (IndexedDB) over localStorage?**

* Offers **scalable storage** for large, complex datasets, far exceeding `localStorage`'s 5-10MB limit.
* Enables **powerful querying capabilities** (e.g., indexing, complex `where` clauses) essential for managing relational application data.
* Provides a robust foundation for building **offline-first functionality**.

**Why MSW over JSON Server?**

* **Network-level API mocking** provides a truly environment-agnostic solution that works across development, testing, and even production builds for debugging.
* Allows for the simulation of **complex API logic**, including realistic error states (e.g., 4xx/5xx), auth flows, and response delays.

**Why Tailwind CSS?**

* A **utility-first approach** enables rapid, consistent UI development without leaving the HTML/TSX, eliminating context-switching.
* **Just-in-Time (JIT) compilation** purges all unused styles, ensuring a minimal CSS footprint in production.
* Facilitates a **highly customizable and enforceable design system** via the `tailwind.config.js` file.

---

## 🛠️ Troubleshooting & Resolutions

1.  **SPA Routing on Deployment (Vercel)**
    * **Problem**: Refreshing a nested route (e.g., `/jobs/123`) resulted in a platform 404 error.
    * **Resolution**: Implemented rewrite rules in `vercel.json` to direct all non-asset requests to `index.html`, allowing React Router to handle the route.

2.  **MSW Worker Import Errors (Production)**
    * **Problem**: The dynamic `mockServiceWorker.js` script could fail to import in a production environment.
    * **Resolution**: Implemented conditional logic to gracefully disable MSW if the worker fails to initialize, allowing the application to run without mock data.

3.  **React Hydration Errors in `<select>` Elements**
    * **Problem**: Nesting non-text elements (like `<span>` for styling) inside an `<option>` tag caused React hydration mismatches.
    * **Resolution**: Refactored all `<option>` elements to contain only plain text values, managing complex state separately within the component.

4.  **Stale Assessment List on Navigation**
    * **Problem**: The list of assessments (e.g., at `/assessments`) did not automatically update after a new one was created and the user navigated back.
    * **Resolution**: Implemented data re-fetch triggers using `react-router` location change listeners and browser "window focus" events to ensure data freshness.

---

## 🌐 Deployment & Hosting

### Vercel (Recommended)

This project is optimized for Vercel. Simply connect your GitHub repository for zero-configuration, continuous deployment. The included `vercel.json` file automatically handles all SPA routing.

### Other Platforms (Netlify, S3)

* **Netlify**: Create a `_redirects` file in the `public/` directory with the following rule:
    ```
    /* /index.html 200
    ```
* **AWS S3 + CloudFront**: Configure the S3 bucket for static website hosting and set the CloudFront distribution's error document to `index.html` (with a 200 OK response) to handle client-side routing.

---

## 🗺️ Roadmap & Future Scope

### Planned Feature Enhancements

* **Authentication**: Implement full user authentication (e.g., JWT or OAuth) and role-based access control (RBAC) to distinguish between candidates, HR, and admins.
* **Real-time Collaboration**: Integrate WebSockets (e.g., via `socket.io`) to allow multiple HR users to edit an assessment simultaneously.
* **Advanced Reporting**: Build a dedicated analytics module for visualizing candidate performance, time-to-hire, and hiring funnel velocity.
* **Notifications**: Add email and in-app notifications for key events (e.g., new candidate application, assessment completion).
* **PWA Conversion**: Add a service worker and web manifest to make the application fully installable and offline-capable.

### Technical & Architectural Improvements

* **Comprehensive Test Coverage**: Build out a full testing suite using Vitest and React Testing Library for unit, integration, and E2E tests.
* **Error Handling**: Implement React Error Boundaries at the route and component level to gracefully handle and report runtime errors.
* **Internationalization (i18n)**: Refactor all UI text to use a library like `i18next` to support multiple languages.
* **Accessibility (a11y)**: Conduct a full accessibility audit and remediate issues to ensure WCAG compliance.
* **Theme**: Add a dark mode / light mode theme toggle.