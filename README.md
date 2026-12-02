# TaskFlow – Project Management System

TaskFlow is a web-based project management application built with React and TypeScript. It helps users organize projects, manage tasks using a Kanban board, manage team members, and monitor project progress through a dashboard.

## Features

### Authentication
- User registration and login.
- Mock authentication using LocalStorage.
- Protected routes.

### Project Management
- Create, view, edit, and delete projects.
- Search projects by name.
- Filter projects by status and priority.
- Assign team members to projects.

### Task Management
- Create, edit, and delete tasks.
- Organize tasks using a Kanban board.
- Manage task statuses:
  - To Do
  - In Progress
  - Done
- Assign team members to tasks.
- Set task priorities and due dates.

### Team Members
- Add, view, edit, and delete team members.
- Prevent deletion of members assigned to projects or tasks.

### Dashboard
- Display total projects.
- Display total tasks.
- Display completed tasks.
- Display overdue tasks.
- Show the five most recent projects.
- Show the five nearest upcoming tasks.

### Additional Features
- Form validation using Yup.
- Success notifications after operations.
- Empty states when no data is available.
- Responsive design for desktop, tablet, and mobile screens.
- Data persistence using LocalStorage.

## Technologies Used

- React.js
- TypeScript
- HTML5
- CSS3
- Tailwind CSS
- React Router DOM
- React Hook Form
- Yup
- @hookform/resolvers
- Lucide React
- Vite
- LocalStorage

## Installation and Setup

### Prerequisites
- Node.js compatible with the installed Vite version.
- npm.

### 1. Clone the repository

```bash
git clone https://github.com/Hesham-Hamed-eng/Task-Flow.git
```

### 2. Navigate to the project directory

```bash
cd Task-Flow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Run ESLint

```bash
npm run lint
```

### 6. Build for production

```bash
npm run build
```

## Data Storage

TaskFlow uses mock data and browser LocalStorage for data persistence.

No backend server or external database is required.

## Project Structure

```text
src/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── projects/
│   ├── tasks/
│   └── members/
├── pages/
├── context/
├── data/
├── hooks/
├── schemas/
├── types/
├── utils/
├── App.tsx
├── main.tsx
└── index.css
```

## Application Routes

| Route | Description |
|---|---|
| `/login` | Login page |
| `/register` | Registration page |
| `/` | Dashboard |
| `/projects` | Projects list |
| `/projects/new` | Create a project |
| `/projects/:id` | Project details and tasks |
| `/projects/:id/edit` | Edit a project |
| `/members` | Team members |
| `/profile` | User profile |
| `*` | Not Found page |

## Screenshots

Application screenshots will be added here.

## Project Repository

[TaskFlow – GitHub Repository](https://github.com/Hesham-Hamed-eng/Task-Flow)