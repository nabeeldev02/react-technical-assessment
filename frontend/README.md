# Marketplace Frontend

A professional E-commerce frontend built with React, TypeScript, and Tailwind CSS.

## Features

- 🔐 **Authentication** - JWT-based login with protected routes
- 🛍️ **Product Browsing** - Browse and search products
- 🛒 **Shopping Cart** - Add, update, and remove items
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Modern UI** - Professional design with Tailwind CSS
- ⚡ **Fast Performance** - Built with Vite

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```
Edit `.env` and configure the `VITE_API_URL` if your backend is running on a different port or URL.

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── ui/          # Base UI components (Button, Input, Loader)
│   ├── Navbar.tsx   # Navigation bar
│   ├── Footer.tsx   # Footer component
│   └── ProductCard.tsx
├── pages/           # Page components
│   ├── Landing.tsx
│   ├── Login.tsx
│   ├── Products.tsx
│   ├── ProductDetail.tsx
│   └── Cart.tsx
├── context/         # React Context providers
│   ├── AuthContext.tsx
│   └── CartContext.tsx
├── services/        # API services
│   └── api.ts
├── types/           # TypeScript types
│   └── index.ts
├── utils/           # Utility functions
│   └── ProtectedRoute.tsx
├── App.tsx          # Main app component
└── main.tsx         # Entry point
```

## Test Credentials

- Email: `john.doe@example.com`
- Password: `password123`

## Backend API

Make sure the backend server is running on `http://localhost:3000`

## License

ISC

