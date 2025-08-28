# 🛍️ Sellify - E-commerce Store Hosting Platform

<p align="center">
  <img src="LandingPageProyecto/img/SellifyLogoNuevo.png" alt="Sellify Logo" width="150"/>
</p>

<p align="center">
  <strong>A Shopify-inspired multi-tenant e-commerce platform</strong><br>
  <em>Final Project - Academic Implementation</em>
</p>

<div align="center">

[![React](https://img.shields.io/badge/React-18.2-61dafb?logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-Database-4479a1?logo=mysql)](https://mysql.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952b3?logo=bootstrap)](https://getbootstrap.com/)
[![Vite](https://img.shields.io/badge/Vite-Build_Tool-646cff?logo=vite)](https://vitejs.dev/)

</div>

---

## 📋 Overview

**Sellify** is a comprehensive e-commerce hosting platform that emulates the core functionality of Shopify, allowing users to create and manage their own online stores through a sophisticated multi-tenant architecture. This project was developed as a **final academic project** to demonstrate full-stack development skills and understanding of modern web technologies.

> **Note**: This is an educational project. While fully functional, the backend implementation could be improved with better architecture patterns, enhanced security measures, and more robust error handling for production use.

## 🏗️ Architecture

The platform consists of four main components working together to provide a complete e-commerce solution:

### 🌐 **Landing Page** (`LandingPageProyecto`)
- **Purpose**: Marketing website and user onboarding
- **Technology**: Vanilla HTML, CSS, and JavaScript
- **Features**:
  - Responsive design with modern aesthetics
  - User registration and authentication
  - Pricing plans and feature showcase
  - Company information and support

### 🎛️ **Admin Dashboard** (`admin`)
- **Purpose**: Store management interface for merchants
- **Technology**: React 18 with Vite
- **Features**:
  - **Product Management**: Create, edit, and delete products
  - **Category Management**: Organize products into categories (max 3 per store)
  - **Order Management**: View and process customer orders
  - **Analytics Dashboard**: Sales statistics and performance charts
  - **Support System**: Handle customer inquiries
  - **Store Settings**: Configure store information and preferences

### 🏪 **Store Frontend** (`Tienda`)
- **Purpose**: Customer-facing e-commerce store
- **Technology**: React 18 with Bootstrap and React Bootstrap
- **Features**:
  - **Product Catalog**: Browse products by categories
  - **Shopping Cart**: Add/remove products and manage quantities
  - **Product Details**: Detailed product information pages
  - **Responsive Design**: Mobile-first approach
  - **SEO Optimization**: React Helmet for meta tags

### ⚙️ **Backend API** (`Backend`)
- **Purpose**: RESTful API and subdomain routing
- **Technology**: Node.js with Express and MySQL
- **Features**:
  - **Multi-tenant Architecture**: Subdomain-based store routing
  - **RESTful API**: Complete CRUD operations
  - **Authentication System**: Token-based user management
  - **Database Management**: MySQL with custom ORM-like abstraction
  - **Dynamic Store Serving**: Automatic subdomain detection and routing

## 🚀 Key Features

### 🔐 **Multi-tenant Architecture**
- **Subdomain Routing**: Each store gets its own subdomain (e.g., `storename.sellify.com`)
- **Isolated Data**: Each store's data is completely separated
- **Admin Panel**: Accessible via `admin.sellify.com` subdomain
- **API Access**: RESTful API available at `api.sellify.com`

### 📊 **Store Management**
- **Category Limitation**: Maximum 3 categories per store (business rule)
- **Product Management**: Unlimited products per category
- **Order Tracking**: Complete order management system
- **Analytics**: Sales charts and performance metrics
- **Support Integration**: Customer service ticketing system

### 🛒 **E-commerce Functionality**
- **Shopping Cart**: Persistent cart using localStorage
- **Product Catalog**: Dynamic product listing and filtering
- **Responsive Design**: Mobile and desktop optimized
- **SEO Ready**: Meta tags and semantic HTML structure

### 🎨 **Modern UI/UX**
- **Admin Dashboard**: Clean, professional interface with data tables
- **Store Frontend**: Modern e-commerce design patterns
- **Landing Page**: Marketing-focused design with clear CTAs
- **Consistent Branding**: Unified design system across all components

## 🗄️ Database Schema

```sql
sellify Database Structure:
├── usuarios (Users)
│   ├── id, user, password, email, token, tienda
├── tienda (Stores)  
│   ├── id, nombre, descripcion, rutaCarpeta, apiToken
├── categorias (Categories)
│   ├── id, categoria, descripcion, categoriaRuta, idTienda
├── productos (Products)
│   ├── id, nombre, descripcion, precio, idCategoria
└── soporte (Support)
    ├── id, nombreCompleto, numero, correo, mensaje, idTienda
```

## 🛠️ Tech Stack

### Frontend Technologies
- **React 18**: Modern React with hooks and functional components
- **Vite**: Fast development build tool and bundler
- **React Router DOM**: Client-side routing for SPAs
- **Bootstrap 5**: Responsive CSS framework
- **React Bootstrap**: Bootstrap components for React
- **Axios**: HTTP client for API communication
- **React Data Table**: Advanced data tables with sorting and pagination
- **React Google Charts**: Interactive charts and analytics
- **SweetAlert2**: Beautiful alert and modal dialogs
- **React Icons**: Comprehensive icon library
- **React Helmet**: Document head management for SEO

### Backend Technologies
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MySQL**: Relational database management system
- **CORS**: Cross-Origin Resource Sharing middleware
- **MD5**: Password hashing (⚠️ *should be upgraded to bcrypt*)
- **Nodemon**: Development server with auto-restart

### Development Tools
- **ESLint**: Code linting and quality checks
- **Vite**: Modern build tool for frontend
- **npm**: Package management
- **Git**: Version control system

## 📁 Project Structure

```
sellify/
├── LandingPageProyecto/          # Marketing website
│   ├── index.html                # Homepage
│   ├── login.html               # User authentication
│   ├── register.html            # User registration
│   ├── plans.html               # Pricing plans
│   ├── aboutus.html             # Company information
│   ├── css/                     # Stylesheets
│   ├── img/                     # Images and assets
│   └── app.js                   # Frontend JavaScript
│
├── admin/                       # Admin dashboard (React)
│   ├── src/
│   │   ├── Components/          # Reusable components
│   │   │   ├── Home/           # Dashboard widgets
│   │   │   ├── Products/       # Product management
│   │   │   ├── Orders/         # Order management
│   │   │   ├── Stats/          # Analytics and charts
│   │   │   └── Support/        # Customer support
│   │   ├── Pages/              # Main page layouts
│   │   └── assets/             # Static assets
│   ├── package.json
│   └── vite.config.js
│
├── Tienda/                      # Store frontend (React)
│   ├── src/
│   │   ├── Components/          # Store components
│   │   │   ├── Categories/     # Category browsing
│   │   │   ├── Products/       # Product listings
│   │   │   ├── ShoppingCart/   # Cart functionality
│   │   │   └── Menu/           # Navigation
│   │   ├── Pages/              # Page layouts
│   │   ├── Services/           # API communication
│   │   └── assets/             # Static assets
│   ├── package.json
│   └── vite.config.js
│
└── Backend/                     # Node.js API server
    ├── Controller/              # Route handlers
    │   ├── Auth/               # Authentication logic
    │   ├── shop/               # Store operations
    │   └── INIT/               # Server initialization
    ├── Services/               # Business logic
    │   ├── DBManager.js        # Database operations
    │   └── CompileShop.js      # Store compilation
    ├── db/                     # Database files
    │   └── sellify.sql         # Database schema
    ├── Routes.js               # API route definitions
    ├── TiendasRouter.js        # Subdomain routing
    ├── app.js                  # Application entry point
    └── package.json
```

## 🚦 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **MySQL** (v5.7 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sellify
   ```

2. **Set up the database**
   ```bash
   # Import the database schema
   mysql -u your_username -p < Backend/db/sellify.sql
   ```

3. **Configure database connection**
   ```javascript
   // Update Backend/Services/DBManager.js with your MySQL credentials
   const dbConfig = {
     host: 'localhost',
     user: 'your_username',
     password: 'your_password',
     database: 'sellify'
   };
   ```

4. **Install backend dependencies**
   ```bash
   cd Backend
   npm install
   npm start
   ```

5. **Install and run admin dashboard**
   ```bash
   cd admin
   npm install
   npm run dev
   ```

6. **Install and run store frontend**
   ```bash
   cd Tienda
   npm install
   npm run dev
   ```

7. **Serve the landing page**
   ```bash
   # Use any static file server or open directly in browser
   cd LandingPageProyecto
   # Open index.html in your browser
   ```

### Development Scripts

**Backend:**
- `npm start` - Start development server with nodemon

**Admin & Store Frontend:**
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint code analysis

## 🔧 Configuration

### Environment Setup
The application expects the following configuration:

- **Backend Server**: `localhost:3900`
- **Admin Panel**: `localhost:5173` (development)
- **Store Frontend**: `localhost:5174` (development)
- **Database**: MySQL on `localhost:3306`

### Subdomain Routing
In production, the subdomain routing works as follows:
- `example.sellify.com` → Store frontend for "example" store
- `admin.sellify.com` → Admin dashboard
- `api.sellify.com` → Backend API
- `sellify.com` → Landing page

## 🎯 Core Functionality

### For Store Owners (Admin Dashboard)
1. **Account Creation**: Register through the landing page
2. **Store Setup**: Configure store name and description
3. **Category Management**: Create up to 3 product categories
4. **Product Management**: Add unlimited products per category
5. **Order Processing**: View and manage customer orders
6. **Analytics**: Track sales performance and customer behavior
7. **Customer Support**: Handle customer inquiries and support tickets

### For Customers (Store Frontend)
1. **Browse Products**: Explore products by categories
2. **Product Details**: View detailed product information
3. **Shopping Cart**: Add products and manage quantities
4. **Responsive Experience**: Shop on any device
5. **Fast Performance**: Optimized loading and navigation

## ⚠️ Known Limitations & Improvements

This project was developed as an academic exercise and has several areas that could be improved for production use:

### 🔒 Security Improvements Needed
- **Password Hashing**: Currently uses MD5, should migrate to bcrypt or Argon2
- **JWT Implementation**: Replace simple tokens with proper JWT
- **Input Validation**: Add comprehensive input sanitization
- **SQL Injection Protection**: Implement prepared statements throughout
- **CORS Configuration**: Tighten CORS policies for production

### 🏗️ Architecture Improvements
- **Database Layer**: Implement proper ORM (Prisma, TypeORM)
- **Error Handling**: Standardized error handling and logging
- **API Documentation**: OpenAPI/Swagger documentation
- **Testing**: Unit tests, integration tests, and E2E tests
- **Docker**: Containerization for easier deployment
- **Environment Configuration**: Proper environment variable management

### 🚀 Feature Enhancements
- **Payment Integration**: Stripe, PayPal integration
- **Email System**: Order confirmations and notifications
- **Image Upload**: Product image management system
- **Inventory Management**: Stock tracking and alerts
- **SEO Optimization**: Better URL structure and meta tags
- **Analytics**: Enhanced tracking and reporting
- **Multi-language Support**: Internationalization

## 📚 Learning Outcomes

This project demonstrates proficiency in:

- **Full-Stack Development**: End-to-end application development
- **Multi-Tenant Architecture**: Complex routing and data isolation
- **RESTful API Design**: Proper API endpoint structure
- **React Development**: Modern React patterns and hooks
- **Database Design**: Relational database modeling
- **Responsive Design**: Mobile-first development approach
- **Project Architecture**: Code organization and separation of concerns
- **Version Control**: Git workflow and project management

## 🤝 Contributing

This project is primarily educational, but suggestions and improvements are welcome! Areas where contributions would be most valuable:

1. **Security Enhancements**: Implementing modern security practices
2. **Code Quality**: Refactoring and optimization
3. **Testing**: Adding comprehensive test coverage
4. **Documentation**: Improving API documentation
5. **Performance**: Optimization and caching strategies

## 📝 License

This project is for educational purposes. Please respect academic integrity guidelines if using this code for coursework.

## 👥 Team

This project was developed as a final academic project to demonstrate full-stack development capabilities and understanding of modern e-commerce platform architecture.

---

<div align="center">

**Built with ❤️ for learning and education**

*"The best way to learn is by building real projects"*

</div>
