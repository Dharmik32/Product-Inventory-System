# Product Inventory System – Backend

This is the backend API for the Product Inventory System built using the MERN stack.

The backend provides APIs for:

- Product management  
- Product listing with pagination  
- Search and category filters  
- Deleting products  
- Fetching pre-seeded categories  

---

## 🚀 Technologies Used

- Node.js  
- Express.js  
- MongoDB  
- Mongoose  
- CORS  
- dotenv  

---

## 📌 Prerequisites

Before setting up the project, make sure you have the following installed:

- Node.js (v14 or higher)  
- MongoDB (Local MongoDB or MongoDB Atlas)  
- Git  

---

# 🛠 Steps to Setup the Backend Locally

Follow the steps below to run the backend on your system.

---

## 1. Clone the Repository

```bash
git clone <repository-url>

cd backend

npm install

.env

PORT=5001
MONGO_URI=mongodb://localhost:27017/product_inventory


# This project requires predefined categories.
# Run the seeder to insert categories into database:
npm run seed

# This will create default categories such as:
# Electronics
# Clothing
# Home
# Books
# Sports


# For Development Mode
npm run dev
