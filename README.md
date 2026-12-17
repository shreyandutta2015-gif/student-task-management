# Student Task Management System

A responsive, beginner-friendly web application for organising academic tasks, deadlines and priorities.

## Features

- Add, view, edit and delete academic tasks (CRUD).
- Store title, description, due date, priority and status.
- Track To do, In progress and Completed tasks.
- Dashboard cards showing task counts.
- Search tasks and filter by status or priority.
- Sort by due date, priority or recently added.
- Highlight overdue tasks.
- Save data in the browser using `localStorage`.
- Responsive layout for desktop and mobile.
- GitHub Actions workflow for automatic deployment to GitHub Pages.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Browser Local Storage
- Git and GitHub
- GitHub Pages and GitHub Actions

## Run locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Add a task and refresh the page to confirm that browser storage works.

No package installation or backend server is required.

## Deploy with GitHub Pages

1. Create a **public** repository named `student-task-management-system` on GitHub.
2. Upload the contents of this project folder to the repository root. Ensure that `index.html`, `style.css`, `script.js`, and the `.github` folder are at the root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Push to the `main` branch. The workflow in `.github/workflows/deploy.yml` will publish the website.
6. Open the **Actions** tab and wait for the Pages workflow to complete successfully.
7. The live URL will normally be `https://YOUR-GITHUB-USERNAME.github.io/student-task-management-system/`.

If the repository has a different name, the URL will use that repository name. The first deployment can take a few minutes.

## Data and privacy note

Tasks are stored in the browser's local storage on the device and browser being used. They are not synchronised across devices and may be removed if browser site data is cleared. This academic prototype does not include user accounts or a cloud database.

## Project structure

```text
student-task-management-system/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── style.css
├── script.js
└── README.md
```

## Individual contribution

This is an individual academic project. The student is responsible for project planning, interface design, implementation of task operations, browser-based data storage, testing, documentation, Git version control and deployment configuration. Update this statement to accurately reflect the work personally completed before submission.

## Academic purpose

This project demonstrates basic web application development, CRUD operations, client-side persistence, responsive UI design, version control and automated static-site deployment.
