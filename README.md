# Task Manager Web Application

This project is a simple Task Management Web Application built as part of a Full Stack Development Internship Skill Assessment.

The application allows users to create, view, update, and delete tasks using a REST API.

# Technologies Used

Frontend: HTML, CSS, JavaScript  
Backend: Python, Flask  
Database: MongoDB Atlas  

# Project Structure

task-manager  
|  
|-- backend  
|   |-- app.py  
|   |-- requirements.txt  
|   |-- .env (not committed)  
|  
|-- frontend  
|   |-- index.html  
|   |-- style.css  
|   |-- script.js  
|  
|-- README.md  

# Setup Instructions

1. Clone the Repository

git clone <repository-link>  
cd task-manager  

2. Backend Setup

Navigate to the backend folder:

cd backend  

Install dependencies:

pip install -r requirements.txt  

Create a .env file inside the backend folder and add:

MONGO_URI=your_mongodb_connection_string  

Run the Flask server:

python app.py  

The backend will run at:

http://127.0.0.1:5000  

3. Frontend Setup

Open frontend/index.html in your web browser.

# Notes

Ensure the backend server is running before accessing the frontend.  
All task data is stored persistently in MongoDB.  
The application supports full CRUD operations.

This README contains the setup instructions required for the internship submission.
