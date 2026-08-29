# FocusTodo — React To-Do App

A clean, responsive to-do list built with React + Vite.

## Features

- Add, edit, complete, and delete tasks
- All / Active / Completed filters
- Clear completed tasks
- Automatic localStorage persistence
- Responsive layout
- GitHub Pages-ready Vite configuration
- No backend or paid service required

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build for production

```bash
npm run build
```

The production files will be generated in `dist/`.

## Publish to GitHub Pages

### Option A: GitHub Pages from the built files

1. Create a GitHub repository named `react-todo-app`.
2. Push this project to the repository.
3. Run `npm install` and `npm run build`.
4. Publish the `dist/` folder with GitHub Pages.

### Option B: Deploy with a GitHub Actions workflow

You can add a GitHub Pages workflow that installs dependencies, runs `npm run build`, and publishes `dist/`.

This project uses `base: './'`, so it works well when hosted from a repository subpath such as:

`https://YOUR-USERNAME.github.io/react-todo-app/`
