🌸 WomenSupportPortal – Women Support and Awareness Portal

📌 About the Project

WomenSupportPortal is a full-stack web application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The main objective of this project is to provide a centralized platform where women can easily access important information about women's rights, government welfare schemes, emergency helplines, and support organizations.

The application allows users to explore available resources, search for information, and filter resources based on different categories.

It also includes a secure admin authentication system and an administrative dashboard that allows authorized administrators to manage women-support resources.

The project focuses on improving awareness, accessibility, and management of important women-support information through a simple and user-friendly web application.

🎯 Project Objectives

- Provide a centralized platform for women-support information.
- Create awareness about women's rights and legal support.
- Provide information about government welfare schemes.
- Display emergency helpline and support organization details.
- Allow users to search and filter resources easily.
- Implement secure administrator authentication.
- Protect administrative operations using JWT authentication.
- Enable administrators to manage resources through a dashboard.

✨ Features

👩‍💻 User Features

- Home page with project introduction.
- Explore available women-support resources.
- Browse resources by category.
- Search resources by title.
- Filter resources based on categories.
- View detailed resource information.
- Access official websites and contact information.

🔐 Admin Authentication

- Admin login using email and password.
- JWT-based authentication.
- Secure password hashing using bcrypt.
- Authentication token generation and verification.
- Token expiration after one hour.
- Protected frontend routes using React Router.
- Protected backend APIs using authentication middleware.
- Unauthorized access prevention.
- Admin logout functionality.
- Authentication state verification when the application starts.
- Automatic password migration to bcrypt hashes for existing non-bcrypt passwords.

🛡️ Security Features

- bcrypt Password Hashing: Protects administrator passwords using secure password hashing with 12 salt rounds.
- JWT Authentication: Uses JSON Web Tokens with HS256 signing to authenticate administrators.
- Rate Limiting: Restricts unsuccessful login attempts to five within a 15-minute window.
- Input Validation: Validates incoming data before processing requests.
- CORS Configuration: Restricts browser-based cross-origin requests to the configured frontend origin.
- Environment Variables: Stores sensitive configuration outside the application source code.
- Request Size Limiting: Restricts JSON and URL-encoded request bodies to 10 KB.
- Error Handling: Uses centralized error handling to return controlled API error responses.
- MongoDB Validation: Uses Mongoose schemas and validation rules for database records.

📊 Admin Dashboard

- Display administrator welcome information.
- View total resource count.
- View category-wise resource statistics.
- Add new resources.
- Edit existing resources.
- Delete unwanted resources.
- Manage women-support information.

🗂️ Resource Categories

The application organizes women-support information into categories such as:

1. Women's Rights and Legal Support
2. Government Schemes
3. Helplines
4. Support Organizations

🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | NoSQL database |
| Express.js | Backend web framework |
| React.js | Frontend development |
| Node.js | Server-side runtime |
| Mongoose | MongoDB object modeling |
| React Router DOM | Frontend routing |
| Axios | API communication |
| CSS | User interface styling |
| bcrypt | Password hashing |
| JSON Web Token (JWT) | Admin authentication |
| express-rate-limit | Login request rate limiting |
| CORS | Cross-origin request configuration |
| dotenv | Environment variable management |
| Postman | API testing |
| Git and GitHub | Version control |

🏗️ System Architecture

The application follows the MERN stack architecture.

1. Frontend – React.js

The frontend is developed using React.js.

Responsibilities:
- Display the user interface.
- Handle administrator login.
- Display available resources.
- Provide resource searching and filtering.
- Manage dashboard functionalities.
- Handle navigation using React Router DOM.
- Restrict access to administrative pages using ProtectedRoute.
- Communicate with the backend using Axios.

2. Backend – Node.js and Express.js

The backend is developed using Node.js and Express.js.

Responsibilities:
- Handle incoming API requests.
- Process administrator login requests.
- Verify passwords using bcrypt.
- Generate and verify JWT tokens.
- Protect administrative API endpoints.
- Validate incoming request data.
- Manage resource operations.
- Apply login rate limiting.
- Handle database communication.

3. Database – MongoDB

MongoDB is used to store administrator and resource information.

Mongoose is used for schema definition, database validation, and database operations.

🔐 Authentication Workflow

The application implements JWT-based authentication to restrict access to administrative functionalities.

Admin Login Process

1. The administrator opens the Admin Login page.
2. The administrator enters their email address and password.
3. The frontend sends the credentials to the backend.
4. The backend retrieves the administrator account from MongoDB.
5. bcrypt compares the entered password with the stored password hash.
6. If the credentials are valid, the backend generates a JWT token.
7. The token is returned to the frontend.
8. The administrator is redirected to the dashboard.

JWT Token Verification

- The application checks for an existing authentication token when it starts.
- If a token exists, the frontend sends it to the backend for verification.
- The backend verifies the token using the JWT secret.
- The token must be valid and unexpired.
- The administrator account and role are checked.
- If verification succeeds, the admin authentication state is restored.
- If verification fails, the stored token is cleared and the user is redirected to login when accessing protected pages.

Protected Frontend Routes

The React `ProtectedRoute` component restricts access to:

| Route | Description |
|---|---|
| `/dashboard` | Admin dashboard |
| `/addresource` | Add new resources |
| `/editresource/:id` | Edit existing resources |

Protected Backend APIs

The `authenticateAdmin` middleware verifies the JWT token before allowing administrative operations.

The following operations require administrator authentication:

- Add a resource.
- Update a resource.
- Partially update a resource.
- Delete a resource.

Logout

When the administrator logs out:

- The authentication token is cleared.
- The admin state is reset.
- Protected frontend pages become inaccessible until the administrator logs in again.

🛡️ Backend Security Implementation

1. Password Hashing using bcrypt

The application uses bcrypt to protect administrator passwords.

- Passwords are stored as bcrypt hashes.
- Password comparison is performed using `bcrypt.compare()`.
- Password hashing uses 12 salt rounds.
- Existing non-bcrypt passwords are migrated to bcrypt hashes during server startup.

2. JWT Authentication

JSON Web Token is used for administrator authentication.

- JWT signing algorithm: HS256.
- Token validity: 1 hour.
- Token verification is performed using `jwt.verify()`.
- The token contains the administrator ID and role.
- Protected backend routes require a valid Bearer token.

3. Rate Limiting

The application uses `express-rate-limit` to restrict repeated login attempts.

| Configuration | Value |
|---|---|
| Time window | 15 minutes |
| Maximum unsuccessful attempts | 5 |
| Successful requests | Skipped |
| Response | HTTP 429 when the limit is exceeded |

This helps reduce repeated login attempts and brute-force password attacks.

4. Input Validation

The backend validates:
- Email address format.
- Password length and input.
- Resource title and description.
- Resource category.
- Contact number.
- Website URL.
- MongoDB ObjectId.
- Search queries and category filters.
- Unexpected request fields.

5. Environment Configuration

Sensitive configuration values are stored using environment variables instead of hardcoding them in the application.

📂 Project Structure

WomenSupportPortal/
│
├── client/
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.js
│   │   │   ├── Navbar.js
│   │   │   └── ResourceCard.js
│   │   │
│   │   ├── pages/
│   │   │   ├── AddResource.js
│   │   │   ├── Dashboard.js
│   │   │   ├── EditResource.js
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   └── Resources.js
│   │   │
│   │   ├── services/
│   │   │   └── service.js
│   │   │
│   │   ├── App.css
│   │   ├── App.js
│   │   ├── App.test.js
│   │   ├── index.css
│   │   ├── index.js
│   │   ├── logo.svg
│   │   ├── reportWebVitals.js
│   │   └── setupTests.js
│   │
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── server/
│   ├── server.js
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── README.md
└── .gitignore

🧩 Main Components and Pages

Components

Navbar.js

Provides navigation links to different sections of the application.

Footer.js

Displays the footer section of the website.

ResourceCard.js

Displays individual women-support resource information in a structured card format.

Pages

Home.js

Displays the home page and project introduction.

Login.js

Provides the admin login form with email and password fields. It handles form submission, login errors, and navigation to the dashboard after successful authentication.

Dashboard.js

Displays the administrator dashboard, resource summary, category statistics, and resource management options.

Resources.js

Displays available resources and provides search, category filtering, and sorting functionalities.

AddResource.js

Allows the administrator to add new women-support resources.

EditResource.js

Allows the administrator to update existing resource information.

Services

service.js

Contains frontend service functions for communicating with the backend API, including:

- Admin login.
- Authentication token management.
- JWT verification.
- Resource creation.
- Resource retrieval.
- Resource updates and deletion.
- Searching and filtering.
- Resource statistics.
- Resource sorting.

🔗 API Endpoints

The backend provides REST API endpoints for resource management and administrator authentication.

| HTTP Method | Endpoint | Authentication |
|---|---|---|
| GET | `/` | Public |
| POST | `/api/admin/login` | Public + Rate Limited |
| GET | `/api/admin/verify` | Admin JWT Required |
| GET | `/api/resources` | Public |
| GET | `/api/resources/:id` | Public |
| GET | `/api/resourcesSearch?search=value` | Public |
| GET | `/api/resourcesByCategory?category=value` | Public |
| GET | `/api/resourcesStatistics` | Public |
| GET | `/api/resourcesSort` | Public |
| POST | `/api/resources` | Admin JWT Required |
| PUT | `/api/resources/:id` | Admin JWT Required |
| PATCH | `/api/resources/:id` | Admin JWT Required |
| DELETE | `/api/resources/:id` | Admin JWT Required |

🗄️ Database Design

The application uses MongoDB with two main collections.

1. Admin Collection

Stores administrator account information.

| Field | Description |
|---|---|
| name | Administrator name |
| email | Administrator email address |
| password | bcrypt hashed password |
| role | Administrator role |

2. Resource Collection

Stores information about women-support resources.

| Field | Description |
|---|---|
| title | Name of the resource |
| category | Resource category |
| description | Resource information |
| contactNumber | Contact or helpline number |
| websiteLink | Official website |
| dateAdded | Date the resource was added |

⚙️ Installation and Setup

Prerequisites

Make sure the following software is installed:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Visual Studio Code
- Git

Step 1: Clone the Repository

```bash
git clone https://github.com/vaishnavi140906/Women-support-portal.git
```

Step 2: Navigate to the Project Folder

```bash
cd Women-support-portal
```

Step 3: Install Backend Dependencies

```bash
cd server
npm install
```

Step 4: Configure Environment Variables

Create a `.env` file inside the `server` folder.

Configure the following environment variables:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_ORIGIN=http://localhost:3000

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD_HASH=your_bcrypt_password_hash
```

Important:

- Use a strong, randomly generated JWT secret of at least 32 characters.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH` are optional bootstrap settings, but must be provided together if used.
- The admin password hash must be a valid bcrypt hash.
- Never upload `.env` files or secret credentials to GitHub.
- Refer to `.env.example` for the required configuration.

Step 5: Start the Backend Server

```bash
node server.js
```

Backend server:

```text
http://localhost:5000
```

Step 6: Install Frontend Dependencies

Open another terminal and navigate to the client folder.

```bash
cd client
npm install
```

Step 7: Start the Frontend Application

```bash
npm start
```

Frontend application:

```text
http://localhost:3000
```

🧪 API Testing

Postman is used to test the backend REST API endpoints.

The following operations can be tested:

- Admin login with valid credentials.
- Admin login with invalid credentials.
- JWT token verification.
- Access to protected endpoints.
- Unauthorized access attempts.
- Adding a new resource.
- Retrieving all resources.
- Retrieving a resource by ID.
- Searching resources.
- Filtering resources by category.
- Sorting resources.
- Updating resource information.
- Deleting resources.
- Retrieving resource statistics.
- Login rate limiting.

🚀 Future Enhancements

- Add more verified women-support resources.
- Implement additional administrative roles.
- Improve mobile responsiveness.
- Add advanced search and filtering options.
- Enhance accessibility and user experience.
- Add additional monitoring and security features.
- Improve resource management and reporting.
