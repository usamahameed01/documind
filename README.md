<div align="center">
  <img src="docs/assets/logo-banner.svg" alt="DocuMind — Ask your PDFs anything, powered by AI" width="600">

  <p>
    <img alt="Angular" src="https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white">
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white">
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white">
  </p>
</div>

Upload a PDF, ask it questions in plain English, and get answers grounded in the document — with the source pages cited right alongside them.

![DocuMind screenshot](docs/assets/screenshot.jpg)

## Features

- **Drag-and-drop upload** — drop a PDF or pick one from your files, up to 50MB
- **Conversational Q&A** — ask follow-up questions in a chat interface, not a search box
- **Cited answers** — every response links back to the source pages it was drawn from
- **Recent documents** — jump back into previously uploaded PDFs without re-uploading
- **Suggested questions** — quick-start prompts to explore a document immediately after upload

## Tech stack

- [Angular 21](https://angular.dev/) with standalone components and signals
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Vitest](https://vitest.dev/) for unit tests
- A separate Python backend (not in this repo) exposes `/upload`, `/ask`, and `/health` endpoints that this app talks to

## Getting started

### Prerequisites

- Node.js and npm
- A running instance of the DocuMind backend (see `src/environments/environment.ts` for the expected API URL)

### Development server

Install dependencies and start the app:

```bash
npm install
npm start
```

Then open `http://localhost:4200/` in your browser. The app reloads automatically as you edit source files.

By default the dev environment points at `http://localhost:8000` for the API — update `src/environments/environment.ts` if your backend runs elsewhere.

### Running tests

```bash
npm test
```

Runs unit tests via [Vitest](https://vitest.dev/).

### Building for production

```bash
npm run build
```

Compiles the app and writes optimized build artifacts to `dist/`.

## Project structure

```
src/app/
├── components/
│   ├── header/          # Top bar with logo and status indicator
│   ├── upload-zone/      # Drag-and-drop PDF upload
│   ├── document-list/    # Recently uploaded documents
│   ├── chat-window/       # Conversation view
│   ├── message-bubble/   # Individual chat messages
│   └── empty-state/       # Placeholder shown before a document is loaded
├── services/
│   ├── pdf-qa.service.ts     # HTTP calls to the backend (upload/ask/health)
│   └── chat-store.service.ts # App-wide chat and document state
└── models/
    └── chat.models.ts     # Shared TypeScript interfaces
```

## Additional resources

For more on the Angular CLI, see the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).
