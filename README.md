# BicycleKart

BicycleKart is a comprehensive, multi-brand ecommerce platform designed for the sale and management of bicycles and related accessories. Built using the MERN stack (MongoDB, Express.js, React, Node.js), this application provides a robust scalable solution for B2C retail, featuring advanced product filtering, user authentication, and interactive 3D elements.

## Features

### Core Functionality
- **Multi-Brand Catalog**: Support for distinct brand identities including Hero Cycles, Hero Lectro, Firefox, and Avon, with brand-specific filtering and navigation.
- **Advanced Search & Filtering**: Implementation of granular search capabilities allowing users to filter by price, brand, category, and specifications.
- **User Authentication**: Secure signup and login processes utilizing JWT (JSON Web Tokens) for session management.
- **Shopping Cart System**: Persistent cart functionality with state management for seamless user experience.
- **Product Management**: Detailed product views with image galleries, specifications, and dynamic stock availability indicators.

### Technical Highlights
- **3D Integration**: Interactive 3D robot model on the signup interface using Spline, demonstrating modern web graphics capabilities.
- **Responsive Design**: Fully responsive layout built with Material-UI (MUI), ensuring consistent performance across desktop and mobile devices.
- **Animation**: Fluid layout transitions and micro-interactions powered by Framer Motion.
- **RESTful API**: Well-structured backend API serving data for products, users, and authentication.

## Technology Stack

### Frontend
- **React**: Library for building user interfaces.
- **Material-UI (MUI)**: Component library for implementing Material Design.
- **Framer Motion**: Production-ready motion library for React.
- **Spline**: Design tool for 3D web content.
- **React Router**: Declarative routing for React applications.

### Backend
- **Node.js**: JavaScript runtime environment.
- **Express.js**: Web application framework for Node.js.
- **MongoDB**: NoSQL database for flexible data storage.
- **Mongoose**: Object Data Modeling (ODM) library for MongoDB and Node.js.

## Getting Started

### Prerequisites
- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)
- MongoDB instance (Local or Atlas)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Sowndhar1/BiCYCLE_kart.git
    cd BiCYCLE_kart
    ```

2.  **Install Backend Dependencies**
    Navigate to the backend directory and install required packages.
    ```bash
    cd backend
    npm install
    ```

3.  **Install Frontend Dependencies**
    Navigate to the frontend directory and install required packages.
    ```bash
    cd ../frontend
    npm install
    ```

4.  **Database Configuration**
    Ensure your MongoDB instance is running. Populate the database with initial data using the seeder script.
    ```bash
    cd ../backend
    node seeder.js
    ```

5.  **Start Development Servers**

    To run the application locally, you must start both the backend and frontend servers.

    **Backend:**
    ```bash
    cd backend
    npm start
    ```
    The API server will launch on `http://localhost:4000`.

    **Frontend:**
    ```bash
    cd frontend
    npm start
    ```
    The client application will launch on `http://localhost:3000`.

## API Documentation

The application exposes the following RESTful endpoints:

### Products
- `GET /api/products`: Retrieve a list of all products.
- `GET /api/products/:id`: Retrieve details for a specific product.
- `GET /api/products/search`: Query products based on search parameters.

### Authentication
- `POST /api/signup`: Register a new user account.
- `POST /api/login`: Authenticate a user and receive a session token.

## License

This project is licensed under the MIT License.