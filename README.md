# 🛍️ ShopLite – React Practice Project

ShopLite is a frontend-only e-commerce application built using **React, JavaScript (ES6+), and CSS**.

The main objective of this project is to strengthen practical React knowledge by building real-world e-commerce features without developing a custom backend.

We'll use **DummyJSON** as the mock REST API provider for authentication and product data.

This project is primarily focused on React learning and technical interview preparation.

## 🎯 Project Goals

- Strengthen React fundamentals through hands-on development.
- Understand component-based architecture and reusable components.
- Practise state management and component communication.
- Learn API integration and asynchronous operations.
- Implement real-world e-commerce functionality.
- Understand how React concepts are applied in practical applications.

## 📚 React Concepts We'll Cover

The project will progressively cover the following concepts:

### React Fundamentals
- JSX and functional components
- Props and props destructuring
- State management using `useState`
- Event handling
- Conditional rendering
- Component composition
- State lifting
- Callback props
- Reusable components
- List rendering using `.map()`
- Keys in React

### React Hooks
- `useState`
- `useEffect`
- `useContext`
- `useRef`
- `useMemo`
- `useCallback`

### Forms & User Input
- Controlled and uncontrolled components
- Form handling
- Input validation
- Show/hide password
- Dynamic form updates

### Routing & Navigation
- React Router DOM
- Navigation using `Link` and `NavLink`
- Dynamic routes
- Route parameters
- Nested routes
- Protected routes
- Navigation and redirects

### State Management
- Local component state
- Lifting state up
- Prop drilling
- Context API
- Global state management without Redux

### API Integration
- REST API integration
- Fetch API / Axios
- Async/await
- Loading states
- Error handling
- API response handling
- Search, filtering and pagination

### Additional Concepts
- Component lifecycle and effects
- Reusable custom hooks
- Performance optimization
- Lazy loading
- Code splitting
- Basic responsive design

## ✨ Features to Be Implemented

### 1. Theme Management
- Light and Dark mode.
- Reusable theme toggle component.
- Dynamic theme styling.

### 2. Authentication
- Login page.
- Login using DummyJSON authentication API.
- Form validation.
- Show/hide password.
- Loading and error handling.
- Maintain login status.
- Logout functionality.
- Conditional Login/Logout navigation.
- Protected routes.

### 3. Product Management
- Fetch products from DummyJSON.
- Display products in a grid.
- Reusable Product Card component.
- Product details page.
- Product categories.
- Search products.
- Filter and sort products.
- Pagination.

### 4. Shopping Cart
- Add products to cart.
- Remove products from cart.
- Increase/decrease product quantity.
- Calculate individual item totals.
- Calculate cart total.
- Display cart item count in Navbar.
- Persist cart data using browser storage.

### 5. User Experience
- Responsive navigation.
- Loading indicators.
- Error messages.
- Empty cart state.
- Conditional UI rendering.
- User-friendly forms and interactions.

## 🌐 API Integration – DummyJSON

ShopLite will use [DummyJSON](https://dummyjson.com/) to simulate backend functionality.

| Functionality | API Endpoint |
|---|---|
| Login | `POST /auth/login` |
| Get current user | `GET /auth/me` |
| Get all products | `GET /products` |
| Get single product | `GET /products/{id}` |
| Search products | `GET /products/search?q={query}` |
| Get categories | `GET /products/categories` |
| Get products by category | `GET /products/category/{category}` |

**Base URL:** `https://dummyjson.com`

No custom backend or database will be developed.

## 🧰 Technology Stack

- React
- JavaScript (ES6+)
- Vite
- HTML5
- CSS3
- React Router DOM
- Context API
- DummyJSON REST API
- Browser Local Storage

## 🎓 Learning Outcome

By completing ShopLite, the goal is to gain practical confidence in:

- Building React applications from scratch.
- Designing reusable and maintainable components.
- Managing state across multiple components.
- Integrating and consuming REST APIs.
- Handling authentication and protected routes.
- Implementing common e-commerce workflows.
- Explaining React concepts confidently in technical interviews.

---

**Project Name:** ShopLite  
**Type:** Frontend-only React Practice Application  
**Backend:** None  
**Mock API:** DummyJSON  
**Status:** In Progress