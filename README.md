# NorthPeak Digital Agency

A highly optimized, premium single-page agency website built as a qualification task for the Digital Heroes Internship. This project demonstrates modern, responsive web design principles combined with ruthless performance optimization.

## 🚀 Features

- **Premium Dark Mode Aesthetic**: Stunning visual design using vibrant accents and glassmorphism.
- **Perfect Lighthouse Scores**: Engineered to score 100/100 on both Performance and Accessibility.
- **Fully Responsive**: Fluid typography and layout systems ensure a seamless experience across mobile (360px), tablet (768px), and desktop (1440px) devices.
- **Client-Side Form Validation**: Custom JavaScript logic to validate user inputs and provide immediate, accessible feedback.
- **Semantic HTML5 & Accessible Design**: Screen-reader friendly with proper ARIA attributes, landmarks, and high-contrast styling.
- **Lightweight & Fast**: Zero heavy framework overhead. Built using pure Vanilla HTML, CSS, and JS, bundled rapidly with Vite.

## 🛠️ Tech Stack

- **HTML5**: Semantic and accessible markup.
- **Vanilla CSS**: Custom CSS variables, Grid/Flexbox layouts, and hardware-accelerated animations. No heavy CSS libraries.
- **Vanilla JavaScript**: Pure JS for DOM manipulation, smooth scrolling, and form validation.
- **Vite**: Next-generation frontend tooling for ultra-fast development server and optimized production builds.

## 📦 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v16 or higher is recommended).

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd digital-heroes-web
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

### Development

Start the local development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173` (or the port specified in your terminal).

### Production Build

To generate an optimized, minified production build:
```bash
npm run build
```
The compiled assets will be outputted to the `dist` directory, ready to be deployed to Vercel, Netlify, or GitHub Pages.

## 📈 Performance Optimizations (Task B)

This project was specifically tuned to meet stringent performance criteria:
- **Removed CSS Blur Filters**: Replaced expensive `filter: blur()` properties with smooth radial gradients to ensure buttery 60fps rendering on mobile devices.
- **Inline SVGs**: Avoided external font icon libraries to eliminate additional HTTP requests.
- **Preconnected Fonts**: Used Google Fonts with `preconnect` and `display=swap` to eliminate FOIT (Flash of Invisible Text).

## 📝 License

This project was built for the Digital Heroes Internship Qualification Task. All rights reserved.
