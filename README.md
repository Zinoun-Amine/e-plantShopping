# e-plantShopping

A React-based e-commerce application for purchasing houseplants. This project demonstrates modern React development practices including Redux state management, component-based architecture, and responsive design.

## Project Overview

Paradise Nursery is an online plant shop that offers a variety of houseplants categorized into different groups. Users can browse plants, add them to their cart, and manage their shopping cart with an intuitive interface.

## Features

- **Landing Page**: Beautiful homepage with company branding and call-to-action
- **Product Listing**: Browse houseplants organized by categories
- **Shopping Cart**: Add, remove, and manage plant quantities in cart
- **Responsive Design**: Works on desktop and mobile devices
- **Redux State Management**: Centralized cart state with Redux Toolkit

## Tech Stack

- React 18
- Redux Toolkit
- React-Redux
- Vite
- CSS3

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/Zinoun-Amine/e-plantShopping.git
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── AboutUs.jsx
│   ├── CartItem.jsx
│   ├── ProductList.jsx
│   └── CartSlice.jsx
├── store/
│   └── store.js
├── App.jsx
├── App.css
└── main.tsx
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Author

Created as part of the Full Stack Development course.
ct-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
