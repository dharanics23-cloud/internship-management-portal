backend/
├── server.js
├── src/
│   ├── api/
│   │   ├── auth.routes.js
│   │   ├── internship.routes.js
│   │   ├── work_log.routes.js
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── internship.controller.js
│   │   ├── work_log.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   └── upload.middleware.js
│   └── models/
│   |   └── index.js
|   |   └── user.model.js
|   |   └── internship.model.js
|   |   └── work_log.model.js
|   |   |__ certificate.model.js
|   |__utils
|___uploads




frontend/
├── node_modules/
│   └── ... (all your installed libraries)
│
├── public/
│   ├── index.html  <-- The main HTML page for your app
│   └── ... (other static files like logos, fonts)
│
├── src/
│   ├── api/   
│   ├── assets/  
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── App.css     <-- Styles for the main App component
│   ├── App.js      <-- The main React component
│   ├── index.css   <-- Global styles for your whole app
│   ├── index.js    <-- The JavaScript entry point
│   ├── logo.svg    <-- Your app's logo
│   └── ... (other React components)
│
├── .gitignore
├── package.json    <-- Lists your project's dependencies and scripts
└── README.md
