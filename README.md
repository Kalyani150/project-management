# Project Management Module

A React.js application for managing projects. It covers the full CRUD set (create, read, update, delete) against a REST API and is styled with Tailwind CSS.
n**Live demo:** https://project-management-ejif-gamma.vercel.app (admin panel: https://project-management-ejif-gamma.vercel.app/admin)

## Features

### Public website (Navbar + Footer)
- **Home** (`/`): landing page with hero, highlights, about, expertise, work process and key sectors
- **Projects** (`/projects`): all projects from the GET API with search and status filters (adding projects is done in the admin panel)
- **Project Details** (`/projects/:id`): opened by clicking a project card; cover image, descriptions, gallery, project information and Previous/Next

### Admin panel (sidebar layout)

The admin panel is not linked from the website. Open it by typing `/admin` after the site address, e.g. http://localhost:5173/admin

- **Projects** (`/admin/projects`): statistics and a table of all projects with View / Edit / Delete actions
- **View Project**: the 👁 icon opens a pop-up with all project details laid out like the form, with Edit and Delete buttons
- **Add Project**: the "Add Project" button opens a pop-up form that submits to the POST API
- **Edit Project** (`/admin/projects/:id/edit`): pre-filled form that submits to the PUT API
- **Delete**: asks for confirmation, then calls the DELETE API

### Everywhere
- Form validation with errors on each field
- Toast messages for success and error, loading states, and retry on errors
- Responsive layout built with Tailwind CSS

## Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- Native `fetch` API

## API Endpoints

Base URL: `https://backend-nhs9.onrender.com/api/projects`

The app calls `/api/projects` on its own origin. Vercel (`vercel.json`) and the Vite dev server (`vite.config.js`) proxy `/api/*` to the backend, because the backend only allows cross-origin requests from `http://localhost:5173`.

| Action         | Method | Endpoint        |
| -------------- | ------ | --------------- |
| Get all        | GET    | `/getprojects`  |
| Add project    | POST   | `/addprojects`  |
| Update project | PUT    | `/:id`          |
| Delete project | DELETE | `/:id`          |

> The backend is hosted on Render's free tier, so the first request may take up to a minute while the server wakes up.

## Project Structure

```
src/
├── api/projectApi.js          # All API calls (GET, POST, PUT, DELETE)
├── hooks/useProjects.js       # Loads projects with loading / error / refresh state
├── layouts/
│   ├── PublicLayout.jsx       # Navbar + page + Footer
│   └── AdminLayout.jsx        # Admin sidebar + page
├── components/
│   ├── Navbar.jsx, Footer.jsx, AdminSidebar.jsx
│   ├── ProjectCard.jsx        # Public project card
│   ├── ProjectForm.jsx        # Shared add/edit form with validation
│   ├── AddProjectModal.jsx    # Pop-up "Add New Project" form (POST)
│   ├── ProjectViewModal.jsx   # Admin pop-up "Project Details" (read-only form layout)
│   ├── Feedback.jsx           # Spinner, skeletons, error state, status badge, confirm dialog
│   └── Icons.jsx              # Inline SVG icons
├── context/                   # Toast (success / error) messages
├── pages/
│   ├── Home.jsx               # /
│   ├── Projects.jsx           # /projects
│   ├── ProjectDetails.jsx     # /projects/:id
│   ├── NotFound.jsx
│   └── admin/
│       ├── AdminProjects.jsx  # /admin/projects
│       └── EditProject.jsx    # /admin/projects/:id/edit
├── utils/                     # Validation rules, display helpers
├── App.jsx                    # Routes
└── main.jsx
```

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

Other scripts:

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build
npm run lint      # lint with oxlint
```
