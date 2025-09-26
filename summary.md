# Internship Management Portal

This is a full-stack web application designed to help students and administrators manage internship records, including offer letters, work logs, and completion certificates.

## Project Structure

The project is a monorepo containing two main parts:

-   `/backend`: A Node.js and Express server that handles API logic, database interactions, and user authentication.
-   `/frontend`: A React single-page application that provides the user interface.

---

## Summary of Work Completed

We have successfully set up the core architecture and authentication flow for the entire application.

### 1. Backend Setup & API

-   **Server:** An Express server is running and connected to a PostgreSQL database via Sequelize ORM.
-   **Database Models:** Sequelize models for `User`, `Internship`, `WorkLog`, and `Certificate` have been defined.
-   **Authentication API (`/api/auth`):**
    -   **User Registration (`/register`):** A public endpoint that allows new users to register. It hashes passwords using `bcryptjs` for security.
    -   **User Login (`/login`):** A public endpoint that validates user credentials. Upon success, it generates and returns a JSON Web Token (JWT) and the user's information.
-   **File Uploads:** The backend is configured with `multer` to handle file uploads for offer letters and certificates.
-   **Authorization:** A JWT authentication middleware is in place to protect private API routes.
-   **Controllers:** Placeholder controllers for `admin`, `certificate`, `internship`, and `work_log` have been created.

### 2. Frontend Setup & Authentication

-   **React Application:** A standard Create React App is set up and running.
-   **API Proxy:** The frontend is configured to correctly proxy API requests to the backend, resolving cross-origin (CORS) issues during development.
-   **Component Structure:**
    -   All React components have been standardized to use the `.jsx` file extension.
    -   The UI is structured into `pages` and `components`.
-   **Authentication Flow:**
    -   A `LoginPage` has been created, which dynamically switches between a `LoginForm` and a `RegistrationForm`.
    -   Both forms successfully communicate with the backend API to register and log in users.
    -   User feedback mechanisms like loading states and error messages are implemented.
-   **Global State Management:**
    -   An `AuthContext` has been implemented to manage the global authentication state (user object and token).
    -   The authentication state is persisted in the browser's `localStorage`, allowing users to remain logged in after a page refresh.
-   **Conditional Rendering:**
    -   The main `App` component now conditionally renders the `Dashboard` for authenticated users and the `LoginPage` for unauthenticated users.

### 3. Key Bug Fixes & Refinements

-   **API Connection:** Resolved the `404 Not Found` error by correctly configuring the frontend proxy.
-   **Context API:** Fixed the "white screen" crash (`Cannot destructure property 'user' of null`) by ensuring the `AuthProvider` wraps the entire application.
-   **Data Handling:** Addressed the `undefined is not valid JSON` error by making the `AuthContext` more resilient to corrupted `localStorage` data.
-   **Login Logic:** Corrected the backend `login` controller to return both the `user` object and the `token`, which fixed the final piece of the authentication flow.

---

## Pending Work & Next Steps

Now that authentication is complete, the focus shifts to building the core application features for students and admins.

### 1. Frontend - Routing and Dashboards

-   **Implement Routing:** Integrate `react-router-dom` to create distinct pages for different application sections (e.g., `/dashboard`, `/my-internships`, `/admin/students`).
-   **Build Student Dashboard:**
    -   Create a page to display a list of the logged-in student's internships.
    -   Develop a form for submitting a new internship (including offer letter upload).
    -   Develop a view to see details of a single internship, including its work logs and certificate status.
    -   Create forms for adding work logs and uploading certificates to an existing internship.
-   **Build Admin Dashboard:**
    -   Create a page to display a list of all students.
    -   Develop a view to see a specific student's complete internship history.
    -   Implement UI controls for an admin to review and update the status (`approved`, `resubmit`) of work logs and certificates.

### 2. Backend - API Implementation

-   **Flesh out Controllers:** Implement the logic in the `internship`, `work_log`, `certificate`, and `admin` controllers to perform the necessary database operations (Create, Read, Update).
-   **Secure Endpoints:** Ensure all API endpoints are protected by the appropriate role-based authorization (e.g., only students can submit their own internships, only admins can review submissions).

### 3. Styling and User Experience

-   **Improve Form Styling:** Apply CSS to make the login and registration forms more visually appealing.
-   **Component Styling:** Design and style the dashboard components for a clean and intuitive user experience.



-   **Improve Form Styling:** Apply CSS to make the login and registration forms more visually appealing.
-   **Component Styling:** Design and style the dashboard components for a clean and intuitive user experience.

### 4. Future Enhancements - Machine Learning

Once the core application is stable, the following machine learning features could be integrated to add significant value:

-   **Internship Recommendation Engine:** Analyze student profiles and internship data to recommend relevant opportunities to students.
-   **Automated Document Parsing:** Use a model to automatically extract key information (company name, duration, role) from uploaded offer letters and certificates to reduce manual data entry.
-   **Predictive Analytics:** Analyze historical data to predict the likelihood of an internship submission being approved, helping students improve their submissions.



