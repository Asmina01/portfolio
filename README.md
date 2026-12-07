# Personal Portfolio

React + Vite + Tailwind CSS v4 + Motion + Lucide React.

## Run locally
Requires Node.js 18+ (https://nodejs.org).

    npm install
    npm run dev       # opens at http://localhost:5173
    npm run build     # production build into /dist
    npm run preview   # preview the production build

## Personalise
- Edit **src/data.js**: name, title, intro, email, LinkedIn, GitHub, education, experience, skills, projects.
- Put your photo at **public/profile.jpg** (initials show if it is missing).
- Put your resume at **public/resume.pdf**, or set `resumeUrl` in data.js to a public link.
- Change the page title in **index.html**.
- Leave `live: ""` on a project to hide its "Live demo" button; set `experience = []` to hide Experience.
