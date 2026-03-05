# Tech Innovations Corp - Company Website

A modern company website built with Next.js, featuring a homepage, about page, services page, and contact form.

## Features

- **Home Page**: Hero section with call-to-action and feature highlights
- **About Page**: Company information and statistics
- **Services Page**: Display of company services
- **Contact Page**: Interactive contact form
- **Responsive Design**: Mobile-friendly layout
- **Modern Styling**: CSS modules for component-scoped styles

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.js          # Root layout component
│   ├── page.js            # Home page
│   ├── about/
│   │   └── page.js        # About page
│   ├── services/
│   │   └── page.js        # Services page
│   └── contact/
│       └── page.js        # Contact page
├── styles/
│   ├── globals.css        # Global styles
│   ├── home.module.css    # Home page styles
│   └── page.module.css    # Other pages styles
├── package.json
├── next.config.js
└── tsconfig.json
```

## Technologies

- **Next.js 14**: React framework for production
- **React 18**: UI library
- **CSS Modules**: Scoped component styling

## Customization

- Edit the company name and details in `app/layout.js`
- Update services in `app/services/page.js`
- Customize colors and styling in the CSS modules
- Modify navigation links across all pages as needed

## License

MIT
