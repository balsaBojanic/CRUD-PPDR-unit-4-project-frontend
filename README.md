# GeekLoop — Frontend

The React frontend for **GeekLoop**, a board game sharing app. It consumes the [GeekLoop Django API](https://github.com/balsaBojanic/CRUD-PPDR-unit-4-project) to let users browse, add, edit, and remove board game listings.

Backend repo: [CRUD-PPDR-unit-4-project](https://github.com/balsaBojanic/CRUD-PPDR-unit-4-project)

## Tech Stack

- React
- Vite
- ESLint

## Getting Started

### Prerequisites

- Node.js and npm
- The [GeekLoop backend](https://github.com/balsaBojanic/CRUD-PPDR-unit-4-project) running locally (this app depends on it for data)

### Setup

```bash
# clone the repo
git clone https://github.com/balsaBojanic/CRUD-PPDR-unit-4-project-frontend.git
cd CRUD-PPDR-unit-4-project-frontend

# install dependencies
npm install

# run the dev server
npm run dev
```

The app will be available at `http://localhost:5173/` by default.

## Features

- Browse shared board game listings
- Add, edit, and delete your own listings
- Communicates with the GeekLoop backend over REST

## Notes

Built as a course assignment (Unit 4) to practice consuming a self-built REST API from a separate frontend, rather than a bundled full-stack template.
