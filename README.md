# Forma Studio

Forma Studio is a responsive digital design studio website built with Next.js and React. It presents an independent studio's services, selected projects, and contact form in a polished single-page experience.

## Features

- Responsive single-page portfolio layout
- Animated introduction screen
- Active navigation state for page sections
- Mobile navigation menu
- Services and selected project showcases
- Client-side contact form validation
- Accessible semantic markup and form feedback
- Vercel Analytics integration in production

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui
- Lucide React

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm or pnpm

### Installation

Using npm:

```bash
npm install
npm run dev
```

Using pnpm:

```bash
pnpm install
pnpm dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build |

For pnpm, replace `npm run` with `pnpm`.

## Project Structure

```text
app/
  layout.tsx       # Root layout, fonts, metadata, and analytics
  page.tsx         # Main page composition
  globals.css      # Global styles
components/
  site/            # Portfolio sections and reusable site components
  ui/              # Shared UI components
data/
  site-content.ts  # Services and project content
lib/
  utils.ts         # Shared utility functions
public/            # Images and static assets
```

## Contact Form

The contact form validates a name, email address, and project message in the browser. It is a demonstration form and does not send email or submit data to a backend.

## Production Build

Create and run a production build with:

```bash
npm run build
npm run start
```
