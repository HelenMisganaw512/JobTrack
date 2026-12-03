## JobTrack — Internship & Job Application Tracker

JobTrack is a full-stack web application designed to help students and job seekers organize and manage their internship and job applications in one place.

It provides a centralized dashboard to track application progress, update statuses, search and filter applications, and keep important application details organized.

## Screenshots

### Dashboard

![JobTrack Dashboard](./jobtrack-dashboard.jpg)

## Features

- **Summary Dashboard:** Live counts for Total, Applied, Interview, Offer, and Rejected applications.
- **Create:** Add new internship or job applications with company, role, status, work mode, applied date, job posting URL, and notes.
- **Read, Search & Filter:** Browse applications sorted by date, search by company or role, and filter by status.
- **Update:** Edit full application details or change status directly from each card.
- **Delete:** Remove applications safely with a confirmation modal.
- **Persistent Storage:** All data is saved in a local SQLite database (`backend/db/job_tracker.db`).

## Project Structure

```text
job-tracker/
├── backend/
│   ├── db/
│   │   └── database.js
│   ├── routes/
│   │   └── applications.js
│   ├── package.json
│   └── server.js
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── api/
        │   └── applicationsApi.js
        ├── components/
        │   ├── ApplicationCard.jsx
        │   ├── ApplicationForm.jsx
        │   ├── ApplicationList.jsx
        │   ├── ConfirmModal.jsx
        │   ├── FilterBar.jsx
        │   ├── Header.jsx
        │   ├── StatCard.jsx
        │   ├── StatusBadge.jsx
        │   ├── StatusMessage.jsx
        │   └── SummaryCards.jsx
        ├── App.jsx
        ├── index.css
        └── main.jsx
```

## Running the Project Locally

### 1. Start the Backend (Port 5000)

```bash
cd backend
npm install
npm run dev
```

*(On Windows PowerShell, if `npm` scripts are restricted by execution policy, use `npm.cmd install` and `npm.cmd run dev`.)*

### 2. Start the Frontend (Port 5173)

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- REST API

### Database
- SQLite

### Development Tools
- Git
- GitHub
- VS Code
