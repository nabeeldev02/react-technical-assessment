# Marketplace - Full Stack E-commerce Application

A modern, full-stack e-commerce marketplace application built with React, TypeScript, Node.js, and Express. This project demonstrates a complete marketplace solution with authentication, product management, shopping cart, and order processing.

## 🚀 Features

### Frontend
- 🔐 **Authentication** - JWT-based login with protected routes
- 🛍️ **Product Browsing** - Browse, search, and filter products
- 🛒 **Shopping Cart** - Add, update, and remove items
- 📱 **Responsive Design** - Works seamlessly on all devices
- 🎨 **Modern UI** - Professional design with Tailwind CSS
- ⚡ **Fast Performance** - Built with Vite and optimized with code splitting
- 🛡️ **Error Handling** - Comprehensive error boundaries and logging
- 🔍 **Search & Filter** - Debounced search with sorting options

### Backend
- 🔐 **Authentication & Authorization** - JWT-based auth with role-based access control
- 🛍️ **Product Management** - CRUD operations with filtering and pagination
- 📦 **Category Management** - Hierarchical category system
- 🛒 **Shopping Cart** - Full cart management API
- 📝 **Order Management** - Create and track orders with status updates
- ⭐ **Reviews & Ratings** - Product reviews with verified purchase badges
- 👥 **User Management** - User profiles with different roles (buyer, seller, admin)
- 📊 **Mock Data** - Pre-populated with realistic mockup data

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Toast notifications
- **React Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing
- **In-memory Database** - Mock data storage (easily replaceable with real DB)

## 📁 Project Structure

```
react-technical-assessment/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── ui/         # Base UI components (Button, Input, Loader)
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ProductCard.tsx
│   │   ├── pages/          # Page components
│   │   │   ├── Landing.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Products.tsx
│   │   │   ├── ProductDetail.tsx
│   │   │   ├── Cart.tsx
│   │   │   └── NotFound.tsx
│   │   ├── context/        # React Context providers
│   │   │   ├── AuthContext.tsx
│   │   │   └── CartContext.tsx
│   │   ├── services/       # API services
│   │   │   └── api.ts
│   │   ├── hooks/          # Custom React hooks
│   │   │   └── useDebounce.ts
│   │   ├── utils/          # Utility functions
│   │   │   ├── constants.ts
│   │   │   ├── logger.ts
│   │   │   └── ProtectedRoute.tsx
│   │   ├── types/          # TypeScript type definitions
│   │   │   └── index.ts
│   │   ├── App.tsx         # Main app component
│   │   └── main.tsx        # Entry point
│   ├── .env.example        # Environment variables template
│   ├── package.json
│   └── README.md
│
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   │   └── database.js
│   │   ├── controllers/    # Route controllers
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── categoryController.js
│   │   │   ├── cartController.js
│   │   │   ├── orderController.js
│   │   │   └── reviewController.js
│   │   ├── data/           # Mock data
│   │   │   └── mockData.js
│   │   ├── middleware/     # Express middleware
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── routes/         # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── productRoutes.js
│   │   │   ├── categoryRoutes.js
│   │   │   ├── cartRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   └── reviewRoutes.js
│   │   └── server.js       # Main server file
│   ├── .env.example        # Environment variables template
│   ├── package.json
│   └── README.md
│
└── README.md               # This file
```

## 🚦 Getting Started

### Prerequisites

- **Node.js** 18+ and npm (or yarn/pnpm)
- **Git** for cloning the repository

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react-technical-assessment
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Environment Setup

#### Backend Environment Variables

1. Navigate to the `backend` directory
2. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
3. Edit `.env` and configure:
   ```env
   PORT=3000
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars-long
   JWT_EXPIRES_IN=7d
   NODE_ENV=development
   ```
   
   **Important:** Change `JWT_SECRET` to a strong, random string (minimum 32 characters) in production.

#### Frontend Environment Variables

1. Navigate to the `frontend` directory
2. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
3. Edit `.env` and configure:
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```
   
   Adjust the URL if your backend is running on a different port or URL.

## 🏃 Running the Application

### Development Mode

1. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   ```
   The backend will run on `http://localhost:3000`

2. **Start the Frontend Development Server** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

3. **Open your browser**
   Navigate to `http://localhost:5173`

### Production Build

#### Frontend
```bash
cd frontend
npm run build
npm run preview
```

#### Backend
```bash
cd backend
NODE_ENV=production npm start
```

## 🔑 Test Credentials

The application comes with pre-populated mock data. You can use these credentials to test:

```
Email: john.doe@example.com
Password: password123
```

**Note:** All users in the mock data have the same password: `password123`

## 📡 API Endpoints

The backend API is available at `http://localhost:3000/api`. Here are the main endpoints:

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (requires auth)
- `PUT /api/auth/profile` - Update user profile (requires auth)

### Products
- `GET /api/products` - Get all products (supports query params)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (requires seller/admin auth)
- `PUT /api/products/:id` - Update product (requires ownership or admin)
- `DELETE /api/products/:id` - Delete product (requires ownership or admin)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID

### Cart
- `GET /api/cart` - Get user's cart (requires auth)
- `POST /api/cart` - Add item to cart (requires auth)
- `PUT /api/cart/:productId` - Update cart item quantity (requires auth)
- `DELETE /api/cart/:productId` - Remove item from cart (requires auth)
- `DELETE /api/cart` - Clear entire cart (requires auth)

For complete API documentation, see [backend/README.md](./backend/README.md)

## 🎯 Key Features & Best Practices

### Frontend Optimizations
- ✅ **Code Splitting** - Lazy loading for routes
- ✅ **Performance** - React.memo, useMemo, useCallback optimizations
- ✅ **Error Handling** - Error boundaries and comprehensive error logging
- ✅ **Type Safety** - Full TypeScript implementation
- ✅ **Search Optimization** - Debounced search input
- ✅ **Image Optimization** - Lazy loading for images
- ✅ **Accessibility** - ARIA labels and keyboard navigation

### Backend Features
- ✅ **RESTful API** - Clean API design
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Input Validation** - express-validator for request validation
- ✅ **Error Handling** - Comprehensive error middleware
- ✅ **Role-Based Access** - Buyer, Seller, Admin roles
- ✅ **Mock Data** - Pre-populated realistic data

## 🧪 Testing

### Frontend
```bash
cd frontend
npm run lint
```

### Backend
The backend includes basic error handling and validation. For production, consider adding:
- Unit tests (Jest)
- Integration tests
- E2E tests

## 📝 Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `npm start` - Start the server
- `npm run dev` - Start in development mode (if nodemon is configured)

## 🔒 Security Notes

- **JWT Secret**: Always use a strong, random secret in production (minimum 32 characters)
- **Environment Variables**: Never commit `.env` files to version control
- **CORS**: Configure CORS properly for production
- **Input Validation**: All user inputs are validated on the backend
- **Password Hashing**: Passwords are hashed using bcryptjs

## 🚀 Deployment

### Frontend
The frontend can be deployed to:
- **Vercel** - Recommended for Vite apps
- **Netlify** - Easy deployment
- **AWS S3 + CloudFront** - For static hosting
- **Any static hosting service**

### Backend
The backend can be deployed to:
- **Heroku**
- **AWS EC2/Elastic Beanstalk**
- **DigitalOcean**
- **Railway**
- **Any Node.js hosting service**

**Remember to:**
- Set production environment variables
- Update CORS settings
- Use a production database (replace in-memory storage)
- Enable HTTPS
- Set up proper logging and monitoring

## 📚 Additional Resources

- [Frontend README](./frontend/README.md) - Detailed frontend documentation
- [Backend README](./backend/README.md) - Complete API documentation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

ISC

## 👨‍💻 Author

Built as a technical assessment project demonstrating full-stack development skills.

---

**Happy Coding! 🎉**

