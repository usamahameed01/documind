<div align="center">
  <img src="docs/assets/banner.png" alt="documind. Ask your PDFs anything, powered by AI" width="100%">

  <p>
    <a href="https://documind-ivory.vercel.app/"><strong>Live demo</strong></a>
  </p>

  <p>
    <img alt="Angular" src="https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white">
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white">
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white">
  </p>
</div>

Upload a PDF, ask it questions in plain English, and get answers grounded in the document. Every answer cites the pages it came from, and one click shows you that page so you can check it.

![documind conversation view with the source panel open](docs/assets/screenshot.png)

<table>
  <tr>
    <td width="62%"><img src="docs/assets/screenshot-first-run.png" alt="First run: drop a PDF or open the sample document"></td>
    <td width="38%"><img src="docs/assets/screenshot-mobile.png" alt="Conversation on a phone"></td>
  </tr>
  <tr>
    <td align="center"><sub>First run, with a sample PDF to try</sub></td>
    <td align="center"><sub>Mobile</sub></td>
  </tr>
</table>

## Features

- **Answers you can verify**: each answer lists the pages it drew on. Click one to open that page of your PDF in the Sources panel.
- **Readable answers**: paragraphs, lists and bold text instead of raw markdown. When the document doesn't cover a question, the app says so plainly.
- **Try it without a file**: a sample PDF (a coffee shop help center) and suggested questions on the first screen.
- **One documents list**: drag and drop or browse to upload, then switch between recent documents from the sidebar.
- **Demo usage meter**: shows how many of today's questions are left (5 per day, PDFs up to 5 MB and 10 pages).
- **Works on any screen**: full sidebar on desktop, an icon rail on tablets, and a menu, large tap targets and a bottom sheet for sources on phones.

## Tech stack

- [Angular 21](https://angular.dev/) with standalone components and signals
- [Tailwind CSS](https://tailwindcss.com/) plus component styles, set in [Geist](https://vercel.com/font)
- [Vitest](https://vitest.dev/) for unit tests
- A separate Python backend (not in this repo) exposes the `/upload`, `/ask` and `/health` endpoints this app calls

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

By default the dev environment points at `http://localhost:8000` for the API. Update `src/environments/environment.ts` if your backend runs elsewhere.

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
│   ├── sidebar/          # Logo, upload button, documents list and usage meter (icon rail on tablets)
│   ├── empty-state/      # First-run screen: drop zone, sample PDF and suggested questions
│   ├── upload-zone/      # Drag-and-drop / tap-to-choose PDF upload
│   ├── chat-window/      # Document header, conversation and question box
│   ├── message-bubble/   # A question or an answer, with source chips and actions
│   ├── source-panel/     # The cited PDF page (side panel, slide-over or bottom sheet)
│   └── icon/             # Shared stroke icons
├── services/
│   ├── pdf-qa.service.ts     # HTTP calls to the backend (upload/ask/health)
│   └── chat-store.service.ts # App-wide state: documents, messages, sources, usage
├── utils/
│   └── format-answer.ts  # Turns answer text into safe HTML
└── models/
    └── chat.models.ts    # Shared TypeScript interfaces

public/
├── favicon.svg, favicon.ico, apple-touch-icon.png
└── sample/Northwind-Coffee-Help-Center.pdf   # The sample document on the first screen
```

## Additional resources

For more on the Angular CLI, see the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).
