# 📚 Library Management System
### DSA-Based Full Stack Web Application

**Author:** Rahul Rokalla  
**Tech Stack:** Node.js, Express.js, MySQL, HTML, CSS, JavaScript

---

## 📁 Project Structure

```
dsa project/
├── config/
│   └── database.js         # MySQL connection pool
├── database/
│   ├── schema.sql           # SQL script to create DB & tables
│   └── setup.js             # Automated DB setup with sample data
├── middleware/
│   └── auth.js              # Authentication middleware
├── public/
│   ├── css/
│   │   └── style.css        # Professional blue-white UI stylesheet
│   ├── js/
│   │   └── admin.js         # Admin dashboard frontend logic
│   ├── index.html           # Login page
│   ├── admin.html           # Admin dashboard
│   └── student.html         # Student dashboard
├── routes/
│   ├── auth.js              # Login/Logout API
│   ├── books.js             # Books CRUD with DSA
│   ├── dashboard.js         # Dashboard stats API
│   ├── students.js          # Students CRUD with DSA
│   └── transactions.js      # Issue/Return/Waiting List API
├── utils/
│   └── dsa.js               # DSA implementations (LinkedList, Search, Sort, Queue)
├── .env                     # Environment variables
├── package.json
├── server.js                # Main Express server
└── README.md
```

## 🚀 Installation Steps

### Prerequisites
- **Node.js** (v16+) — https://nodejs.org
- **MySQL** (v8+) — https://dev.mysql.com/downloads/

### Step 1: Install Dependencies
```bash
cd "dsa project"
npm install
```

### Step 2: Configure Database
Edit the `.env` file with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=library_management_system
DB_PORT=3306
```

### Step 3: Setup Database (creates tables + sample data)
```bash
npm run setup-db
```

### Step 4: Start the Server
```bash
npm start
# or for development with auto-restart:
npm run dev
```

### Step 5: Open in Browser
- **Login Page:** http://localhost:3000
- **Admin Dashboard:** http://localhost:3000/admin
- **Student Dashboard:** http://localhost:3000/student

## 🔐 Sample Login Credentials

| Role    | Username/ID | Password    |
|---------|-------------|-------------|
| Admin   | admin       | admin123    |
| Student | STU001      | student123  |
| Student | STU002      | student123  |
| Student | STU003      | student123  |
| Student | STU004      | student123  |
| Student | STU005      | student123  |

## 🧠 DSA Concepts Used

| DSA Concept     | Implementation                 | File              |
|-----------------|--------------------------------|--------------------|
| Linked List     | Book/Student record management | `utils/dsa.js`     |
| Linear Search   | Search by any field – O(n)     | `utils/dsa.js`     |
| Binary Search   | Search by ID – O(log n)        | `utils/dsa.js`     |
| Bubble Sort     | Simple sorting – O(n²)         | `utils/dsa.js`     |
| Merge Sort      | Efficient sorting – O(n log n) | `utils/dsa.js`     |
| Queue (FIFO)    | Waiting list for books         | `utils/dsa.js`     |

## ✨ Features

- ✅ Admin & Student login with secure sessions
- ✅ Dashboard with real-time statistics
- ✅ Book CRUD (Add, Edit, Delete, Search)
- ✅ Student CRUD (Add, Edit, Delete, Search)
- ✅ Issue & Return books
- ✅ Fine calculation (₹5/day for late returns)
- ✅ Waiting list queue (FIFO)
- ✅ Book categories & filtering
- ✅ Sort using Bubble Sort or Merge Sort
- ✅ Search using Linear or Binary Search
- ✅ Responsive design (desktop + mobile)
- ✅ Professional blue-white UI with animations
