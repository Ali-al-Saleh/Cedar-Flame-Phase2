# Cedar Flame - Restaurant Ordering System

**Cedar Flame** is a full-stack web application designed for a Lebanese grill-house. It allows customers to browse a dynamic menu, manage a shopping cart, and place orders that are processed and stored in a MySQL database. Administrators can also manage menu items via a dashboard.

---

## 🚀 Features
* **User Authentication:** Secure Login and Signup functionality linked to a MySQL database.
* **Dynamic Menu:** Real-time fetching of menu items (Burgers, Pizzas, etc.) from the backend.
* **Shopping Cart:** Users can add items, view summaries, and calculate totals dynamically.
* **Order System:** Seamless checkout process where orders are validated and saved to the database.
* **Admin Dashboard:** Functionality to Add, Edit, and Delete menu items.

---

## 🛠️ Tech Stack
* **Frontend:** React.js, React Router, Axios, CSS3.
* **Backend:** Node.js, Express.js.
* **Database:** MySQL (XAMPP).
* **Tools:** VS Code, Postman, phpMyAdmin.

---

## ⚙️ Setup Instructions

### 1. Database Setup
1.  Open **XAMPP** and start **Apache** and **MySQL**.
2.  Go to `http://localhost/phpmyadmin`.
3.  Create a new database named `cedar_flame_db`.
4.  Import the provided SQL file or create the tables (`users`, `menu`, `orders`) manually.

### 2. Backend Setup
1.  Open a terminal and navigate to the backend folder:
    ```bash
    cd src/backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the server:
    ```bash
    node server.js
    ```
    *The server will run on `http://localhost:8081`.*

### 3. Frontend Setup
1.  Open a new terminal and navigate to the root folder:
    ```bash
    cd .
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the React application:
    ```bash
    npm start
    ```
    *The application will open at `http://localhost:3000`.*

---

##  Screenshots

### 1. User Sign Up
*Users can register for an account to track their orders.*
![Sign Up Page](./screenshots/image_f72729.jpg)

### 2. Order Success Popup
*Instant confirmation when an order is successfully placed and saved to the database.*
![Order Success](./screenshots/image_90cfc7.png)

### 3. Database Verification
*Orders are securely stored in the MySQL database.*
![Database Row](./screenshots/Screenshot_2025-12-19_225321.jpg)