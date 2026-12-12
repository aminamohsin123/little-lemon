# Little Lemon – Table Booking App

A responsive React table-booking form created as a front-end capstone project.

## Features

- Responsive layout for desktop and mobile.
- Semantic HTML landmarks, labelled form controls, keyboard focus styles, and accessible error descriptions.
- Controlled React form fields using `useState`.
- Client-side validation for required fields, date, guest count, email, and optional phone number.
- Confirmation screen after a valid submission.
- Unit tests with Vitest and React Testing Library.

> This is a front-end demonstration. It does not connect to a restaurant booking database or send confirmation emails.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open the VS Code terminal (**Terminal → New Terminal**).
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Run tests

Run tests in watch mode:

```bash
npm test
```

Run tests once:

```bash
npm run test:run
```

## Create a production build

```bash
npm run build
```

The production-ready files are generated in the `dist` folder.

## Push the project to GitHub

Create an empty repository on GitHub. Then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Build Little Lemon table booking app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the example GitHub URL with your own repository URL.

## Project structure

```text
little-lemon-booking/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── App.test.jsx
    ├── main.jsx
    ├── styles.css
    └── test/
        └── setup.js
```
