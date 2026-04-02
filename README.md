# TalentHub360

**The All-In-One Recruitment OS for German Employers.**

TalentHub360 is a B2B SaaS platform designed to streamline international recruitment from India to Germany. It combines a powerful recruitment dashboard with modular placement services.

## Project Structure

This is a **Next.js 14+** application using the App Router.
The backend has been decoupled/removed for this landing page MVP.

```bash
frontend/
├── app/                  # Next.js App Router pages
├── components/
│   ├── landing/          # Landing page specific components (Hero, Features, etc.)
│   ├── layout/           # Shared layout components (Navbar, Footer)
│   └── ui/               # Shadcn UI reusable components
└── public/               # Static assets
```

## Getting Started

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser.

4.  **Build for production:**
    ```bash
    npm run build
    ```

## Key Features

-   **SaaS Dashboard**: Centralized hub for pipeline management.
-   **Modular Add-ons**: Toggleable services for Healthcare, Ausbildung, University, and Skilled Workers.
-   **Compliance**: Built-in adherence to German labor laws and GDPR.

## Tech Stack

-   **Framework**: Next.js 14 (TypeScript)
-   **Styling**: Tailwind CSS
-   **UI Library**: Shadcn UI (Radix Primitives)
-   **Icons**: Lucide React
