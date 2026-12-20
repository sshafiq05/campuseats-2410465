# CampusEats 🍽️

**CampusEats** is a web-based food ordering platform developed for the International Islamic University Malaysia (IIUM). It provides a centralized platform where students can explore campus food vendors, browse menus and place food orders conveniently.

🌐 **Live Website:** https://campuseats-2410465.web.app

---

## 📌 Project Overview

CampusEats aims to simplify the campus food ordering experience by bringing multiple food vendors into one platform.

Students can browse available vendors, explore food menus, add items to their cart and manage their orders. Vendors can manage their menus and monitor incoming orders through their dashboard.

## ✨ Features

- **User Authentication** – Secure login and registration.
- **Vendor Listings** – Browse multiple campus food vendors.
- **Menu Management** – Display and manage food menu items.
- **Shopping Cart** – Add and manage selected food items.
- **Checkout Validation** – Validate customer details and pickup information.
- **Order Management** – Place and monitor food orders.
- **Vendor Dashboard** – Manage vendor-related information.
- **Daily Special Countdown** – Display limited-time daily special promotions.
- **Protected Routes** – Restrict access to authorized pages.
- **Real-Time Updates** – Synchronize application data using Firebase.

## 🛠️ Technologies Used

| Technology              | Purpose                           |
| ----------------------- | --------------------------------- |
| React                   | Frontend development              |
| Vite                    | Development server and build tool |
| JavaScript              | Application logic                 |
| CSS                     | User interface styling            |
| Firebase Authentication | User authentication               |
| Cloud Firestore         | Database management               |
| Firebase Hosting        | Application deployment            |
| React Router            | Client-side navigation            |
| Vitest                  | Unit testing                      |
| React Testing Library   | Component testing                 |
| ESLint                  | Code quality and linting          |

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Firebase account

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/sshafiq05/campuseats-2410465.git
   ```

2. Navigate to the project directory:

   ```bash
   cd campuseats
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure your Firebase environment variables in `.env.local`.

5. Start the development server:

   ```bash
   npm run dev
   ```

## 🧪 Testing

CampusEats uses Vitest and React Testing Library for automated testing.

Run all tests:

```bash
npm run test:run
```

### Testing Results

- Checkout Validation: 6 tests
- ProtectedRoute: 3 tests
- MenuItemCard: 3 tests
- Daily Special Countdown: 3 tests

**Total: 15 passing tests.**

## 📦 Production Build

Generate the production build:

```bash
npm run build
```

The production-ready files are generated inside the `dist` directory.

## 🌐 Firebase Deployment

CampusEats is deployed using Firebase Hosting.

To deploy the latest production build:

```bash
npm run build
firebase deploy --only hosting
```

**Live URL:** https://campuseats-2410465.web.app

## 📁 Project Structure

```text
campuseats/
├── docs/
│   ├── m2/
│   ├── REFLECTION.md
│   └── AI_USAGE.md
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── layouts/
│   ├── pages/
│   ├── App.jsx
│   └── features.js
├── dist/
├── firebase.json
├── firestore.rules
├── package.json
└── vite.config.js
```

## 🎓 Academic Project

Developed as part of the Web Application Development coursework at the International Islamic University Malaysia (IIUM).

**Project Name:** CampusEats  
**Developer:** Shafiq Aiman  
**Institution:** International Islamic University Malaysia (IIUM)

---

_CampusEats – Bringing campus food vendors together in one platform._
