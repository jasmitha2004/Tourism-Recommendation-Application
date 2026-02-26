# Tourism-Recommendation-Application

## Overview
A full-stack Tourism Recommendation Application designed to help users discover personalized travel destinations across India based on their preferences. The system integrates a modern web frontend with a scalable backend and database to deliver relevant, user-centric recommendations.

## Features
- User Profile Management
  - Store and manage user preferences
  - Personalized destination recommendations

- Destination Discovery
  - Browse destinations based on user interests
  - Filtered and relevant recommendations only

- Secure Backend API
  - RESTful APIs built with Node.js
  - Environment-based configuration using .env

- Database Integration
  - MySQL database for persistent storage
  - Centralized database connection handling

- Modern Frontend
  - Interactive UI built with modern JavaScript frameworks
  - Environment-based API configuration
 
## Project Structure
```
Tourism-Recommendation-Application/
│
├── backend/                          # Backend (Node.js + Express)
│   │
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js                 # MySQL database connection
│   │   │   └── env.js                # Environment variable loader
│   │   │
│   │   ├── controllers/              # Request handling logic
│   │   │   ├── userController.js
│   │   │   └── recommendationController.js
│   │   │
│   │   ├── routes/                   # API routes
│   │   │   ├── userRoutes.js
│   │   │   └── recommendationRoutes.js
│   │   │
│   │   ├── services/                 # Business logic layer
│   │   │   └── recommendationService.js
│   │   │
│   │   ├── models/                   # Database models
│   │   │   ├── User.js
│   │   │   └── Destination.js
│   │   │
│   │   ├── middleware/               # Custom middlewares
│   │   │   ├── authMiddleware.js
│   │   │   └── errorHandler.js
│   │   │
│   │   ├── utils/                    # Utility/helper functions
│   │   │   └── responseFormatter.js
│   │   │
│   │   ├── app.js                    # Express app configuration
│   │   └── server.js                 # Server entry point
│   │
│   ├── .env                          # Backend environment variables
│   ├── package.json
│   ├── package-lock.json
│   └── README.md                     # Backend-specific documentation
│
├── frontend/                         # Frontend (React)
│   │
│   ├── public/
│   │   └── index.html
│   │
│   ├── src/
│   │   ├── assets/                   # Images, icons
│   │   │
│   │   ├── components/               # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── DestinationCard.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── pages/                    # Page-level components
│   │   │   ├── Home.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Recommendations.jsx
│   │   │
│   │   ├── services/                 # API calls
│   │   │   └── api.js
│   │   │
│   │   ├── context/                  # Global state management
│   │   │   └── UserContext.jsx
│   │   │
│   │   ├── hooks/                    # Custom React hooks
│   │   │   └── useFetch.js
│   │   │
│   │   ├── styles/                   # CSS / SCSS files
│   │   │   └── main.css
│   │   │
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── config.js
│   │
│   ├── .env                          # Frontend environment variables
│   ├── package.json
│   ├── package-lock.json
│   └── README.md                     # Frontend-specific documentation
│
├── database/                         # Database scripts
│   ├── schema.sql                    # Database schema
│   ├── seed.sql                      # Sample data
│   └── migrations/                  # Optional DB migrations
│
├── docs/                             # Documentation
│   ├── api-docs.md                   # API documentation
│   ├── architecture.md               # System architecture
│   └── screenshots/                 # UI screenshots
│
├── tests/                            # Testing
│   ├── backend/
│   │   └── api.test.js
│   └── frontend/
│       └── ui.test.js
│
├── .gitignore
├── docker-compose.yml                # Optional containerization
├── LICENSE
└── README.md                         # Main project README
```

## Tech Stack

- Frontend
  - JavaScript
  - HTML, CSS
  - React
  - Axios / Fetch API

- Backend
  - Node.js
  - Express.js
  - RESTful APIs

- Database
  - MySQL

- Tools & Platforms
  - Git & GitHub
  - npm

## Installation & Setup

1. **Clone the Repository**
```
git clone <repository-url>
cd Tourism-Recommendation-Application
```
2. **Backend Setup**
```
cd backend
npm install
```
Create a .env file inside backend/:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=tourism_db
```
Run the backend server:
```
npm start
```
3. **Frontend Setup**
```
cd frontend
npm install
```
Create a .env file inside frontend/:
```
REACT_APP_API_URL=http://localhost:5000
```
Run the frontend:
```
npm start
```

## Application Flow
1. User creates or updates their profile
2. Preferences are stored in the database
3. Backend processes preferences
4. Personalized destinations are returned
5. Frontend displays filtered recommendations

## Testing
- Backend APIs can be tested using Postman

- Frontend functionality tested via browser

- Database connectivity verified via MySQL client

## Conclusion

The Tourism Recommendation Application demonstrates a scalable full-stack platform that delivers personalized travel recommendations focused on destinations within India. By integrating a modern frontend with a Node.js backend and a MySQL database, the system ensures efficient data handling, modular architecture, and a smooth user experience.

The application captures user preferences to generate relevant and filtered destination recommendations, enhancing usability and reflecting real-world personalization strategies. Built with strong software engineering practices such as RESTful API design, separation of concerns, and environment-based configuration, the system is highly extensible for future enhancements including AI/ML integration, authentication, booking services, and cloud deployment.

Overall, the project provides a robust foundation for an intelligent tourism platform and showcases practical expertise in full-stack and data-driven application development.
