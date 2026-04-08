Gradebook Management System 
Description
This project is a straightforward school manager built to keep academic records organized and secure. Whether you're an Admin running the show, a Teacher managing grades, or a Student checking your latest report card, this app handles the heavy lifting.
I built it with a strong focus on security, making sure that users only see what they’re allowed to see through role-based access control.

The Tech Behind It
I kept things modular by separating the frontend from the backend, allowing each side to do what it does best.

The Stack
Backend: Powered by Java 21 and Spring Boot 3.4.3. It uses Spring Security and JWT (JSON Web Tokens) to keep everything locked down without needing a clunky session-based system.
Frontend: A snappy React interface built with Vite and styled using Tailwind CSS for a clean, modern look.
The Bridge: Axios handles the communication. I added interceptors to automatically attach your security token to every request so you don't have to think about it.

Smart Persistence & Logic
Json files data storage: To keep things lightweight and easy to run, I used JSON files for data storage. It acts just like a database but lives right in your data/ folder.
Automatic Math: The system calculates student averages and "Pass/Fail" status on the fly—no manual calculations required.
Error Handling: If something goes wrong (like a missing user), the app catches it and sends back a clear, readable message instead of a scary stack trace.


Prerequisites:
Before setting up the Gradebook Management System, ensure your development environment meets the following requirements:
   Java Development Kit (JDK) Version 21 or higher - Required to compile and run the Spring Boot backend.
   Node.jsVersion 18 or higher - Necessary for managing frontend dependencies and the Vite development server.
   Apache Maven3.x or higherUsed for backend dependency management and build automation.

 
How to Get it Running:
Getting this up and running on your local machine is simple.

1. Clone the Repo
git clone https://github.com/ana-burdean/gradebook-system.git
cd gradebook

2. Launch the Backend
Move to the backend folder: cd backend
Run it: mvn spring-boot:run
The server will be waiting for you at http://localhost:8080.

3. Fire up the Frontend
Open a new terminal window so the backend keeps running.
Move to the frontend folder: cd frontend
Install: npm install
Start the dev server: npm run dev
The app will be live at http://localhost:5173.

Ready to launch: I've already set up an admin account so you can dive right in:

Username: admin
Password: 123