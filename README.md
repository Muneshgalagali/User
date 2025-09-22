# Login Page Application

A simple login system built with **Spring Boot** for backend and **HTML/CSS** for frontend. This project allows users to log in using credentials stored in a database.

---

## Table of Contents

- [Features](#features)  
- [Technologies Used](#technologies-used)  
- [Setup and Installation](#setup-and-installation)  
- [Usage](#usage)  
- [Database Setup](#database-setup)  
- [API Endpoints](#api-endpoints)  
- [Project Structure](#project-structure)  
- [Contributing](#contributing)  
- [License](#license)  

---

## Features

- User login functionality  
- Validation for correct username and password  
- Error handling for invalid credentials  
- Connection with a database to store user data  

---

## Technologies Used

- **Backend:** Java, Spring Boot  
- **Frontend:** HTML, CSS  
- **Database:** PostgreSQL / MySQL (choose whichever you are using)  
- **Tools:** Postman for testing APIs  

---

## Setup and Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/login-page.git
   cd login-page
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(50) NOT NULL
);

login-page/
├── backend/
│   ├── src/main/java/com/example/login/
│   │   ├── controller/
│   │   ├── model/
│   │   ├── repository/
│   │   └── service/
│   └── application.properties
├── frontend/
│   ├── index.html
│   └── style.css
└── README.md
