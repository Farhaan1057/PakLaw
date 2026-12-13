# PakLaw — Legal Research and Case Management Platform

PakLaw is a web-based legal research and case management platform designed to make Pakistani legal information easier to access, organize, and manage. It provides a centralized legal library alongside tools for managing legal cases, linking relevant legal provisions, sharing cases with lawyers, and maintaining case-related documents.

The platform uses a React frontend, a Node.js and Express backend, and a PostgreSQL relational database. It includes role-based access control for citizens, lawyers, and administrators.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Main Features](#main-features)
3. [User Roles](#user-roles)
4. [Technology Stack](#technology-stack)
5. [Project Structure](#project-structure)
6. [Application Architecture](#application-architecture)
7. [Database Overview](#database-overview)
8. [Installation and Setup](#installation-and-setup)
9. [Environment Configuration](#environment-configuration)
10. [Running the Application](#running-the-application)
11. [API Overview](#api-overview)
12. [Security and Access Control](#security-and-access-control)
13. [Legal Data and Version History](#legal-data-and-version-history)
14. [Important Notes](#important-notes)

---

## 1. Project Overview

Accessing and organizing legal information can be difficult when legal provisions, case records, and supporting documents are maintained separately.

PakLaw aims to address this by bringing legal research and case management into one platform.

Users can explore the legal library, search for relevant legal sections, examine historical versions of legal text, and organize their cases. Citizens can manage their case records and share access with registered lawyers. Lawyers can access cases shared with them and review the associated legal material and documents.

Administrators have a dedicated workspace for monitoring platform information and managing legal library content.

The system follows a client-server architecture. The frontend communicates with the backend through REST API endpoints, while the backend handles authentication, business logic, authorization, file operations, and database queries.

## 2. Main Features

### 2.1 Legal Research

- Browse available legal categories.
- Explore legal acts and their associated sections.
- Search legal sections using relevant search terms.
- Open individual legal sections to read their available text.
- View the historical versions of legal provisions.
- Retrieve legal text applicable to a specified date, where historical data is available.

### 2.2 Legal Case Management

- Create and manage personal case records.
- View individual case details.
- Update case information.
- Maintain case references and descriptions.
- Track case status, including:
  - Open
  - In Progress
  - Closed
- Delete case records when appropriate.

### 2.3 Linking Legal Provisions to Cases

Users can connect relevant legal provisions to their case records.

- Add legal section versions to a case.
- Include notes with linked provisions.
- Review the legal provisions associated with a case.
- Remove previously linked provisions.

This helps organize relevant legal information alongside individual case records.

### 2.4 Case Sharing

PakLaw supports controlled case sharing between citizens and registered lawyers.

- Share a case with a lawyer using their registered email address.
- View lawyers who currently have access to a case.
- Revoke previously granted access.

Case sharing is controlled through backend authorization checks rather than relying only on frontend visibility.

### 2.5 Document and PDF Management

Users can manage supporting PDF documents associated with their cases.

Available operations include:

- Upload PDF documents.
- View uploaded documents.
- Download documents.
- Delete documents.

Document operations are associated with individual cases and are subject to the application's access-control rules.

### 2.6 Administrator Dashboard

PakLaw includes a dedicated administrator workspace.

The dashboard provides platform statistics, including information about:

- Registered users
- Legal acts
- Legal categories
- Legal sections
- Legal text versions
- Cases

Administrators can manage legal library content through the dashboard.

**Category management**
- View categories.
- Create categories.
- Update existing categories.
- Delete categories when they have no dependent records.

**Legal act management**
- View legal acts.
- Add new acts.
- Update existing acts.
- Delete acts when their dependencies allow it.

**Legal section management**
- View legal sections.
- Create sections.
- Update section information.
- Delete sections when they are not protected by existing history or case references.

**Legal text version management**
- Publish new versions of legal section text.
- Record source information and effective dates.
- Preserve previous versions as historical records.

The administrator interface is protected by backend role authorization.

---

## 3. User Roles

PakLaw uses role-based access control to distinguish between different types of users.

| Role | Main responsibilities |
|---|---|
| Citizen | Explore legal information, manage personal cases, link legal provisions, upload documents, and share cases with lawyers. |
| Lawyer | Access legal information and manage cases shared with them, subject to granted permissions. |
| Administrator | Access the administration dashboard, monitor platform statistics, and manage legal library content. |

Registration supports citizen and lawyer accounts. Administrator access is handled separately through the administrator login flow.

---

## 4. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| Vite | Frontend development server and production build |
| React Router | Client-side navigation and protected routes |
| JavaScript | Application logic and interactions |
| CSS | Layout, styling, and responsive interface |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API and server-side routing |
| PostgreSQL (`pg`) | Database connectivity |
| JSON Web Token (`jsonwebtoken`) | Authentication tokens |
| bcryptjs | Password hashing |
| express-validator | Request validation |
| Multer | PDF upload handling |
| Helmet | HTTP security headers |
| CORS | Cross-origin request configuration |
| express-rate-limit | Request rate limiting |
| Morgan | Development HTTP request logging |
| dotenv | Environment variable configuration |

### Database

PostgreSQL is used to store application data, including user accounts, legal library records, case records, document metadata, and case-sharing relationships.

---

## 5. Project Structure

The project is organized into separate frontend and backend directories.

```text
PakLaw/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── data/
│   │   └── sources/
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env
│
└── README.md
```

### Important directories

**client/src/pages/**  
Contains the main application pages, including authentication, legal research, case details, account management, and the administrator dashboard.

**client/src/components/**  
Contains reusable interface components, including navigation and protected-route components.

**client/src/context/**  
Contains application-wide authentication state.

**client/src/services/**  
Contains the API communication layer used by the frontend.

**server/src/config/**  
Contains environment configuration and PostgreSQL connection setup.

**server/src/controllers/**  
Contains the server-side logic for authentication, legal research, cases, documents, and administration.

**server/src/routes/**  
Defines the REST API endpoints.

**server/src/middleware/**  
Contains authentication, authorization, request validation, document upload, and error-handling middleware.

**server/data/sources/**  
Contains legal data source files and supporting import resources.

---

## 6. Application Architecture

PakLaw follows a client-server architecture.

The frontend sends HTTP requests to the backend API. The backend validates incoming requests, checks authentication and authorization where required, performs the relevant operations, and communicates with PostgreSQL.

The general request flow is:

```text
User
  |
  v
React Frontend
  |
  v
API Service
  |
  v
Express Backend
  |
  v
Routes and Middleware
  |
  v
Controllers
  |
  v
PostgreSQL Database
  |
  v
JSON Response
  |
  v
React Frontend
```

The application uses a modular backend structure to separate routing, validation, authentication, and business logic.

---

## 7. Database Overview

PakLaw uses PostgreSQL as its relational database.

The database contains records and relationships for the platform's main modules.

Important database entities include:

| Entity | Purpose |
|---|---|
| users | Stores registered user accounts and roles. |
| categories | Stores legal subject categories. |
| acts | Stores legal acts and related information. |
| sections | Stores individual legal sections. |
| section_versions | Stores different versions of legal section text. |
| cases | Stores user case records. |
| documents | Stores metadata for uploaded case documents. |
| case_sections | Connects cases with relevant legal section versions. |
| case_shares | Maintains case-sharing relationships and access information. |

These entities support the relationships required by legal research, case management, document handling, and case sharing.

**Database setup requirement:** The database schema must be created before importing legal data or starting the application. The project source archive should be accompanied by the actual database schema SQL used for the project. The legal data import file is located at:

```text
server/data/sources/import_ppc_content.sql
```

Run the import after the required tables and relationships have been created.

---

## 8. Installation and Setup

### Prerequisites

Install the following before running PakLaw:

- Node.js and npm
- PostgreSQL
- A code editor such as Visual Studio Code
- Git (optional, for version control)

### Step 1 — Obtain the project

Clone the repository or extract the project ZIP file.

Open the project root directory in your terminal or code editor.

### Step 2 — Install backend dependencies

```powershell
cd server
npm install
```

### Step 3 — Install frontend dependencies

Open another terminal or return to the project root:

```powershell
cd client
npm install
```

### Step 4 — Create the PostgreSQL database

Open PostgreSQL or pgAdmin and create a database named:

```text
paklaw_db
```

Configure the database connection using the environment variables described below.

Before running the application, ensure the database schema has been created and the required legal data has been imported.

### Step 5 — Configure environment variables

Create the backend `.env` file inside the `server` directory.

Create the frontend `.env` file inside the `client` directory if you need to override the default API URL.

The required configuration is explained in the next section.

---

## 9. Environment Configuration

### Backend environment variables

Create:

```text
server/.env
```

Add the following configuration, replacing the example values with your own local PostgreSQL credentials.

```env
PORT=5000
NODE_ENV=development

CLIENT_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=5432
DB_NAME=paklaw_db
DB_USER=postgres
DB_PASSWORD=your_postgresql_password

JWT_SECRET=replace_with_a_secure_random_secret_of_at_least_32_characters
JWT_EXPIRES_IN=2h
```

**Important configuration notes:**

- `PORT` specifies the backend server port.
- `CLIENT_URL` specifies the frontend origin allowed by CORS.
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` configure PostgreSQL.
- `JWT_SECRET` must contain at least 32 characters.
- `JWT_EXPIRES_IN` controls the token expiration period. If omitted, the backend uses its configured default.

Never upload real database passwords or JWT secrets to a public repository.

### Frontend environment variables

The frontend uses the following default API address:

```text
http://localhost:5000/api
```

To configure it explicitly, create:

```text
client/.env
```

Add:

```env
VITE_API_URL=http://localhost:5000/api
```

The frontend API service uses this variable when it is available.

---

## 10. Running the Application

Both the frontend and backend must be running during local development.

### Start the backend

From the project root:

```powershell
npm run dev --prefix .\server
```

The backend should start at:

```text
http://localhost:5000
```

Check the health endpoint:

```text
http://localhost:5000/api/health
```

The database health endpoint is:

```text
http://localhost:5000/api/health/database
```

### Start the frontend

Open a second terminal from the project root:

```powershell
npm run dev --prefix .\client
```

Vite normally makes the frontend available at:

```text
http://localhost:5173
```

Open that address in your browser.

### Production frontend build

To create a production build:

```powershell
npm run build --prefix .\client
```

The generated frontend files are placed in the client's `dist` directory.

To preview the production build locally:

```powershell
npm run preview --prefix .\client
```

---

## 11. API Overview

The backend exposes REST API endpoints under:

```text
http://localhost:5000/api
```

The main endpoint groups are listed below.

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a citizen or lawyer account. |
| POST | `/api/auth/login` | Authenticate a user. |
| POST | `/api/auth/admin/login` | Authenticate an administrator. |
| GET | `/api/auth/me` | Retrieve the authenticated user's account information. |

### Legal Library

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/legal/categories` | Retrieve legal categories. |
| GET | `/api/legal/acts` | Retrieve legal acts. |
| GET | `/api/legal/acts/:id/sections` | Retrieve sections belonging to an act. |
| GET | `/api/legal/sections/:id` | Retrieve an individual legal section. |
| GET | `/api/legal/search` | Search legal sections. |
| GET | `/api/legal/sections/:id/history` | Retrieve legal text version history. |
| GET | `/api/legal/sections/:id/as-of?date=YYYY-MM-DD` | Retrieve a version applicable to a date. |
| POST | `/api/legal/sections/:id/versions` | Publish a new legal text version (administrator only). |

### Case Management

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/cases` | Retrieve accessible cases. |
| POST | `/api/cases` | Create a case. |
| GET | `/api/cases/:id` | Retrieve case details. |
| PATCH | `/api/cases/:id` | Update a case. |
| DELETE | `/api/cases/:id` | Delete a case. |
| GET | `/api/cases/:id/sections` | Retrieve linked legal provisions. |
| POST | `/api/cases/:id/sections` | Link a legal section version to a case. |
| DELETE | `/api/cases/:id/sections/:caseSectionId` | Remove a linked provision. |

### Case Sharing

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/cases/:id/shares` | Share a case with a lawyer. |
| GET | `/api/cases/:id/shares` | Retrieve active case shares. |
| DELETE | `/api/cases/:id/shares/:shareId` | Revoke a lawyer's access. |

### Case Documents

These routes are mounted under `/api/cases/:id/documents`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/cases/:id/documents` | Retrieve case documents. |
| POST | `/api/cases/:id/documents` | Upload a PDF document. |
| GET | `/api/cases/:id/documents/:documentId/view` | View a PDF document. |
| GET | `/api/cases/:id/documents/:documentId/download` | Download a PDF document. |
| DELETE | `/api/cases/:id/documents/:documentId` | Delete a document. |

### Administrator

All endpoints in this group require administrator authentication.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/admin/dashboard` | Retrieve dashboard statistics. |
| GET | `/api/admin/categories` | Retrieve categories for management. |
| POST | `/api/admin/categories` | Create a category. |
| PATCH | `/api/admin/categories/:id` | Update a category. |
| DELETE | `/api/admin/categories/:id` | Delete a category. |
| GET | `/api/admin/acts` | Retrieve legal acts for management. |
| POST | `/api/admin/acts` | Create a legal act. |
| PATCH | `/api/admin/acts/:id` | Update a legal act. |
| DELETE | `/api/admin/acts/:id` | Delete a legal act. |
| GET | `/api/admin/sections` | Retrieve legal sections for management. |
| POST | `/api/admin/sections` | Create a legal section. |
| PATCH | `/api/admin/sections/:id` | Update a legal section. |
| DELETE | `/api/admin/sections/:id` | Delete a legal section. |

---

## 12. Security and Access Control

PakLaw implements several security measures to protect application resources.

### Authentication

- User authentication is handled through JSON Web Tokens.
- Passwords are hashed using bcryptjs before being stored.
- Protected API routes require a valid authentication token.
- The frontend stores the authentication token in session storage and attaches it to API requests.

### Role-Based Authorization

The backend checks user roles before allowing access to restricted endpoints.

For example:

- Citizen and lawyer roles can access case-related functionality.
- Administrator routes require the administrator role.
- Publishing legal text versions requires administrator authorization.

### Request Validation

The backend uses `express-validator` to validate incoming data.

This helps prevent invalid records and malformed requests from reaching database operations.

### Additional Security Measures

- Helmet is used to configure HTTP security headers.
- CORS restricts browser access to the configured frontend origin.
- Rate limiting helps reduce excessive API requests.
- Centralized error handling provides consistent API error responses.
- PDF uploads are handled through dedicated upload middleware.

---

## 13. Legal Data and Version History

PakLaw includes legal content organized into categories, acts, and sections.

Legal text is maintained through a version-history mechanism rather than simply replacing previously stored content.

When an administrator publishes a new version:

1. The new legal text is stored as a separate version.
2. The previous current version is marked as historical.
3. The new version becomes the current version.
4. Historical text remains available through the version-history functionality.

This approach helps preserve earlier legal wording and supports date-based retrieval where the required effective-date information is available.

The project includes Pakistan Penal Code source and import resources under:

```text
server/data/sources/
```

Legal content should be checked against authoritative sources before being relied upon for actual legal decisions.

---

## 14. Important Notes

- Keep the backend and frontend environment files private.
- Do not commit database passwords, JWT secrets, or other credentials.
- Ensure PostgreSQL is running before starting the backend.
- Create the database schema before importing legal records.
- Use the correct frontend origin in the backend `CLIENT_URL` setting.
- Use the correct backend API URL in `VITE_API_URL` when changing the local server configuration.
- The administrator account must already exist with the appropriate administrator role.
- Keep backups of the PostgreSQL database, especially before making changes to legal content.
- Test document access and case-sharing permissions before deploying the application.
- The platform is intended to assist with legal research and case organization. It does not replace professional legal advice or official legal sources.

---

## Project Status

PakLaw brings together legal research, case management, legal provision linking, controlled case sharing, PDF document management, and administrator-based legal content management in a single web application.

The project is built with a modular frontend and backend structure, PostgreSQL data storage, and role-based access control.

**Developed as a Web Technologies semester project.**