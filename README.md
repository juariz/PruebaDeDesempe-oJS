
# Workspace Reservation System SPA

A Single Page Application (SPA) designed to simulate a workplace reservation platform. This system manages workspace bookings with user authentication, protected routes, session persistence, and role-based access control.

The main goal of this project is to implement and evaluate core frontend architecture concepts.

## 🚀 Key Evaluation Goals
* SPA Architecture
* Authentication & Session Persistence
* Role Management (Admin vs. User)
* Route Protection & Guards
* API Consumption (REST)
* DOM Manipulation
* Code Modularization
* Clean Code Practices

---

## 📋 Context & Problem Statement

Companies often share various common working areas. To prevent scheduling conflicts and improve internal organization, a platform is required to manage reservations for:
* Meeting rooms
* Private offices
* Coworking areas
* Auditoriums

### User Roles & Permissions

#### 👑 Administrator (admin)
* View all system reservations.
* Create, edit, and delete reservations.
* Approve or reject reservation requests.
* Manage available workspaces.
* Access administrative modules.

#### 👥 Regular User (user)
* Browse available workspaces.
* Create new reservations.
* View only their own reservations.
* Modify their own pending reservations.
* Cancel their own reservations.

---

## 🛠️ Tech Stack
* **Language:** JavaScript ES6+
* **Build Tool:** Vite
* **Styling Framework:** TailwindCSS
* **Backend Simulation:** JSON Server
* **Process Manager:** Concurrently
* **Structure:** HTML5 & CSS3

---

## 📁 Project Structure

```txt
src
├── assets
├── components
│   └── Sidebar.js
├── controllers
│   └── login.controller.js
├── router
│   └── router.js
├── views
│   ├── loginView.js
│   ├── homeView.js
│   └── notFound.js
├── utils.js
├── main.js
└── style.css
```

### Architecture Breakdown

* **Components:** Contains reusable UI components. For instance, the `Sidebar.js` centralizes the primary application navigation.
* **Controllers:** Holds the business logic and event handlers. The `login.controller.js` captures form data, validates credentials, interacts with the API, and handles redirection.
* **Views:** Represents the application screens (Login, Home, 404 Not Found). Each view dynamically renders HTML inside the main wrapper.
* **Router:** Manages inner navigation. It handles view rendering, route definitions, private route shielding, and 404 fallbacks.
* **Utils:** Auxiliary helper functions used across the project to save, retrieve, or clear session tokens and validate authentication status.

---

## ⚙️ Environment Setup & Scripts

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Project
```bash
npm run dev
```
*Note: This command runs both Vite and JSON Server concurrently.*

### Package Scripts
```json
{
  "scripts": {
    "client": "vite",
    "server": "json-server --watch db.json --port 3000",
    "dev": "concurrently \"npm run client\" \"npm run server\""
  }
}
```

---

## 🔐 Test Credentials

### Administrator Account
* **Email:** `admin@test.com`
* **Password:** `123456`

### Regular User Account
* **Email:** `user@test.com`
* **Password:** `123456`

---

## 📦 Base Features Included
* Functional login form.
* API simulation with JSON Server.
* LocalStorage session persistence.
* Logout capability.
* Functional SPA Router with basic route guarding.
* Reusable sidebar navigation.
* Custom 404 error view.
* Pre-configured Vite and TailwindCSS setups.

---

## 📝 Roadmap (Pending Implementation)

Developers must implement the following missing modules:
* Full CRUD for Reservations.
* Full CRUD for Workspaces.
* Granular Role Management.
* Advanced Route Guards and Permission Checks.
* Administrative Dashboard with data statistics.
* Search functionality and data filtering.
* UI Notification systems.
* Specific business rules and constraints.

