// API Configuration
export const API_CONFIG = {
  DEFAULT_TIMEOUT: 10000,
  MAX_RETRIES: 3,
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 50,
  ITEMS_PER_PAGE: 20,
} as const;

// Product Configuration
export const PRODUCT = {
  MAX_QUANTITY: 99,
  MIN_QUANTITY: 1,
  FEATURED_LIMIT: 8,
} as const;

// Cart Configuration
export const CART = {
  MAX_ITEMS: 100,
} as const;

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  PRODUCTS: '/products',
  CART: '/cart',
  PROFILE: '/profile',
  ORDERS: '/orders',
} as const;

// Toast Messages
export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGOUT_SUCCESS: 'Logged out successfully',
  ADD_TO_CART_SUCCESS: 'Item added to cart!',
  UPDATE_CART_SUCCESS: 'Cart updated!',
  REMOVE_FROM_CART_SUCCESS: 'Item removed from cart',
  CLEAR_CART_SUCCESS: 'Cart cleared',
  LOGIN_REQUIRED: 'Please login to add items to cart',
} as const;

// Sort Options
export const SORT_OPTIONS = {
  NEWEST: 'newest',
  PRICE_ASC: 'price_asc',
  PRICE_DESC: 'price_desc',
  RATING: 'rating',
} as const;

