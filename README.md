# 🧺 Laundry Order Management System

## 📌 Overview

This is a lightweight backend system for a dry cleaning store to manage orders, track status, calculate billing, and view business insights.

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```
git clone <your-github-link>
cd laundry-system
```

### 2. Install dependencies

```
npm install
```

### 3. Run the server

```
node index.js
```

Server will start at:

```
http://localhost:3000
```

---

## 🔐 Authentication

All APIs (except `/`) require an API key.

Add this header:

```
x-api-key: 12345
```

---

## 🚀 Features Implemented

### ✅ Order Management

* Create order with multiple garments
* Dynamic billing calculation
* Unique Order ID generation

### ✅ Status Tracking

* RECEIVED → PROCESSING → READY → DELIVERED
* Valid status transition enforcement

### ✅ Order Filtering

* Filter by status
* Search by customer name or phone
* Filter by garment type

### ✅ Dashboard

* Total orders
* Total revenue
* Orders grouped by status

### ✅ Advanced Features (Bonus)

* Estimated delivery date
* Basic authentication (API key)
* Custom garments with flexible pricing
* Express delivery support

---

## 📡 API Endpoints

### 1. Create Order

```
POST /create-order
```

### 2. Update Status

```
PUT /update-status/:orderId
```

### 3. Get Orders

```
GET /orders?status=&search=&garment=
```

### 4. Dashboard

```
GET /dashboard
```

---

## 🤖 AI Usage Report

### Tools Used

* ChatGPT
* GitHub Copilot (optional)

---

### Sample Prompts

* "Build a Node.js Express API for laundry order system"
* "Add status workflow with validation"
* "Create dashboard endpoint with aggregation"
* "Add authentication middleware in Express"

---

### Where AI Helped

* Initial API structure
* Route creation (CRUD operations)
* Status workflow logic
* Dashboard aggregation logic
* Frontend HTML template

---

### Where AI Was Incorrect / Needed Fixes

* Middleware was incorrectly applied as separate routes instead of inside route definitions
* JSON structure mismatches (`garment` vs `garments`, `qty` vs `quantity`)
* Hardcoded frontend values causing incorrect billing
* Missing variable definitions (e.g., `estimatedDelivery`)
* Improper error handling in some cases

---

### Improvements Made Manually

* Fixed authentication middleware integration
* Added error handling with try-catch
* Implemented flexible garment pricing
* Improved filtering logic
* Debugged frontend-backend data mismatch

---

## ⚖️ Tradeoffs

### What Was Skipped

* Database integration (used in-memory storage)
* Full frontend framework (used simple HTML instead of React)
* User login system (used API key instead)

---

### What I Would Improve With More Time

* Integrate MongoDB for persistent storage
* Build a full React dashboard UI
* Add role-based authentication (admin/user)
* Add payment tracking
* Deploy on cloud (Render / AWS)

---

## 🎥 Demo

<img width="596" height="723" alt="image" src="https://github.com/user-attachments/assets/51edf503-8c7a-453a-97a8-ad76adccfae2" />
<img width="769" height="905" alt="image" src="https://github.com/user-attachments/assets/22ac39af-25ad-413b-af77-dbea283db4b2" />


---

## 👨‍💻 Author

Ashok Raj A
