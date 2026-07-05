Student Management System

Overview

Student Management System is a full-stack web application developed using React, Django, and Django REST Framework that helps institutions manage student records efficiently. The system allows authenticated users to add, update, delete, and search students, while providing a dashboard with real-time statistics on enrollment and course distribution.

Features

User Features


User Registration
User Login / Logout (Token-based Authentication)
Dashboard with Live Statistics
Add Student
View All Students
Update Student Details
Delete Student (with Confirmation)
Search Students by Name or Roll Number
Paginated Student Listing
Student Profile Page
Export Student List to CSV
Optional Student Photo Upload
Django Admin Panel


Technology Stack

Frontend


React.js (Vite)
React Router DOM
Axios
Bootstrap 5
Bootstrap Icons


Backend


Python
Django
Django REST Framework
Django REST Framework Token Authentication
Django CORS Headers


Database


SQLite


Project Structure

student-management-react-django/
├── backend/
│   ├── backend/
│   └── students/
├── frontend/
│   └── src/
│       ├── api/
│       ├── context/
│       ├── components/
│       └── pages/
└── README.md

Workflow


User registers or logs in and receives an authentication token.
Token is stored and attached to every subsequent API request.
User adds a new student through a validated form.
Backend validates uniqueness of roll number and email, and phone number format.
Student data is saved to the database and reflected in the dashboard.
User can search, filter, and paginate through the student list.
User can update or delete existing student records.
Dashboard displays total students and a course-wise breakdown.


API Overview

MethodEndpointDescriptionPOST/api/auth/register/Register a new userPOST/api/auth/login/Login and receive tokenPOST/api/auth/logout/Logout current userGET/api/dashboard/Dashboard statisticsGET/api/students/List / search studentsPOST/api/students/Add a new studentPUT/api/students/<id>/Update a studentDELETE/api/students/<id>/Delete a studentGET/api/students/export-csv/Export students as CSV

Learning Outcomes


Full Stack Web Development
React Frontend Development
Django REST API Development
Token-Based Authentication
Database Modeling and Validation
CRUD Operations
Search and Pagination Implementation
Frontend and Backend Integration
Git and GitHub Workflow


Future Enhancements


Role-Based Access Control (Admin / Teacher / Student)
JWT Authentication with Refresh Tokens
Attendance Management Module
Grade / Result Management
Email Notifications
Cloud Deployment (Render / Vercel / AWS)
Unit and Integration Testing
