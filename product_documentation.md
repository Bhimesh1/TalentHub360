# TalentHub360 - Product & Design Documentation

## 1. Product Vision

**"Recruitment OS with Service Modules"**

TalentHub360 is not just a placement agency website; it is positioned as a **SaaS Product (Operating System)** for German recruiters.
The core value proposition is the **Dashboard**, which provides control and visibility. The actual placement services (finding a nurse, hiring a trainee) are pitched as "Modular Add-ons" that plug into this OS.

### User Persona
-   **Target**: HR Managers in German Hospitals, Care Homes, and SMEs.
-   **Pain Points**: Complexity of visa process, lack of transparency, messy email threads with agencies.
-   **Solution**: A single dashboard to view candidate pipelines, status, and documents.

## 2. Visual Design System

The design is heavily inspired by modern SaaS tools (e.g., Feedaura, Linear, Reflect).

### Color Palette
-   **Primary Brand**: `Bright Blue (#0271E4)` - Used for calls to action, active states, and primary logos.
-   **Backgrounds**: `Clean White (#FFFFFF)` and `Slate-50 (#F8FAFC)` for subtle separation.
-   **Module Accents** (Pastel Palette):
    -   **Healthcare**: `#F0F9FF` (Blue tint)
    -   **Ausbildung**: `#F0FDF4` (Green tint)
    -   **University**: `#FAF5FF` (Purple tint)
    -   **Skilled Workers**: `#FFF7ED` (Orange tint)

### Typography
-   **Headings**: Bold, tight tracking. Uses distinct hierarchy (H1 for impact, H2/H3 for modules).
-   **Body**: Clean sans-serif (Inter/Geist) with good readability 
-   **Gradient Text**: Used sparingly on H1 and Feature highlights to denote "Premium/Tech" feel.

### UI Components
-   **Bento Grids**: Used for features to break away from boring list views.
-   **Pills/Badges**: Rounded full border radius for status indicators and "New Context" tags.
-   **Glassmorphism**: Subtle use in the Navbar to keep it floating but distinct.

## 3. Component Architecture

### Core Landing Components
-   `NavbarSaaS`: Floating, scroll-aware navigation.
-   `HeroSaaS`: Contains the **High-Fidelity Dashboard Mockup**. This is pure CSS/HTML, no images, allowing for easy editing.
-   `LogoTicker`: Inifinite scroll trusted-by section.
-   `FeatureGrid`: The "Bento" layout for the 4 service modules.
-   `ProcessSaaS`: 4-step linear flow.
-   `FAQ`: Accordion style common questions.
-   `IntegratedFormB2B`: Lead generation form.

## 4. Future Development Guide

### Dashboard Implementation
When building the actual logged-in dashboard:
1.  **Sidebar Navigation**: Matches the Hero Mockup (Dashboard, Candidates, Jobs, Analytics).
2.  **Widgets**:
    -   **Pipeline View**: Kanban board (Applied -> Interview -> Visa -> Hired).
    -   **Candidate Profile**: A detail view with document preview (CV, B2 Certificate).
    -   **Marketplace**: A "Store" view where Recruiters can "Activate" the Ausbildung or Nursing module.

### Backend Strategy
-   The current landing page is static/client-side.
-   Future Backend: Will need Auth (NextAuth/Clerk), Database (Postgres/Prisma), and File Storage (S3/UploadThing) for candidate documents.

### SEO Strategy
-   Create dedicated pages for each module (e.g., `/solutions/nurses`, `/solutions/ausbildung`).
-   Blog section for "German Recruitment Compliance" articles.
