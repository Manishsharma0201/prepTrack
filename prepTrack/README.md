# PrepTrack – Placement Preparation Tracker

PrepTrack is a responsive web application designed to help students organize, monitor and manage their placement preparation in a centralized workspace.

It combines DSA practice, learning resources, job applications and preparation goals with an interactive analytics dashboard.

## Features

- **Dashboard:** Visualize preparation statistics, progress, upcoming goals and recent activity.
- **DSA Tracker:** Manage coding problems by topic, difficulty, platform and completion status.
- **Learning Tracker:** Organize learning resources and monitor completion progress.
- **Application Tracker:** Track job applications throughout different recruitment stages.
- **Goals Tracker:** Manage preparation goals with deadlines, priorities and completion status.
- **Search and Filters:** Quickly find, filter and organize preparation records.
- **Theme Customization:** Light, dark and system-based appearance settings.
- **Data Persistence:** Retain preparation records and preferences using localStorage.
- **Backup and Restoration:** Export and restore preparation data through validated JSON backups.
- **Responsive Interface:** Designed for desktop, tablet and mobile devices.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| JavaScript | Application logic |
| Redux Toolkit | Centralized state management |
| React Router | Client-side navigation |
| Tailwind CSS | Responsive styling and design system |
| Recharts | Data visualization |
| Lucide React | Interface icons |
| Sonner | Toast notifications |
| localStorage | Client-side data persistence |
| Vite | Development and build tooling |

## Screenshots

### Dashboard

![Dashboard](screenshots/dashboard.png)

### DSA Tracker

![DSA Tracker](screenshots/dsa-tracker.png)

### Dark Mode

![Dark Mode](screenshots/dark-mode.png)

## Project Architecture

The application follows a feature-based architecture with reusable UI components and centralized state management.

```text
src/
├── app/          # Redux store configuration
├── components/   # Shared UI, layout and dashboard components
├── features/     # Feature-specific slices, selectors and forms
├── hooks/        # Reusable custom hooks
├── pages/        # Application pages
├── services/     # Local storage management
├── utils/        # Shared utilities and backup validation
├── App.jsx
└── main.jsx
```

## Technical Highlights

- Feature-based Redux slices for independent preparation modules.
- Memoized selectors for derived statistics and dashboard analytics.
- Reusable components and custom hooks to reduce code duplication.
- Centralized state persistence and storage failure handling.
- Record-level backup validation and duplicate ID detection.
- CSS variable-based design system with persistent theme preferences.
- Accessible confirmation dialogs and form validation.

## Getting Started

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd prepTrack
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Current Limitations

PrepTrack v1 is a client-side application. Data is stored locally in the browser and is not synchronized across devices. Authentication and backend integration are outside the current version's scope.

## Future Enhancements

- User authentication and cloud synchronization.
- Preparation reminders and notifications.
- Advanced preparation analytics.

## Author

Harsh Sharma