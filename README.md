# CampusFind — University Lost and Found Portal

**Project Report**
Bachelor of Technology — Computer Science & Engineering
GLA University, Mathura

---

## Topic

**CampusFind** — A MERN Stack Web Application for University Lost and Found Management

---

## Certificate

This is to certify that the project report entitled **"CampusFind — University Lost and Found Portal"** submitted in partial fulfillment of the requirements for the award of the degree of Bachelor of Technology in Computer Science & Engineering at GLA University, Mathura, is a bonafide record of work carried out by the student under our supervision.

The project has not been submitted elsewhere for the award of any degree or diploma.

**Project Guide:**
Name: ___________________________
Designation: ___________________________
Department: Computer Science & Engineering
GLA University, Mathura

**Head of Department:**
Name: ___________________________
Department: Computer Science & Engineering
GLA University, Mathura

Date: ___________________________
Place: Mathura

---

## Acknowledgement

I would like to express my sincere gratitude to all those who have contributed to the successful completion of this project.

I am deeply thankful to my project guide for their constant guidance, encouragement, and valuable suggestions throughout the development of this project. Their expertise and support were instrumental in shaping this work.

I extend my heartfelt thanks to the Head of the Department of Computer Science & Engineering, GLA University, Mathura, for providing the necessary facilities and a conducive environment for the project.

I am also grateful to all the faculty members of the department for their continuous support and motivation.

Finally, I thank my family and friends for their unwavering encouragement and moral support throughout this journey.

---

## Table of Contents

| Topic | Page No. |
|---|---|
| Certificate | ii |
| Acknowledgement | iii |
| List of Tables | vii |
| List of Figures | viii |
| **Chapter 1 — Introduction** | **1** |
| 1.1 Overview & Motivation | 1 |
| 1.2 Objectives | 2 |
| 1.3 Organization of Project Report | 2 |
| **Chapter 2 — Software Requirement Analysis** | **3** |
| 2.1 Requirement Analysis | 3 |
| 2.2 Hardware Requirement | 4 |
| 2.3 Software Requirement | 4 |
| 2.4 Tools and Technologies | 4 |
| 2.5 Feasibility Study | 5 |
| 2.5.1 Technical Feasibility | 5 |
| 2.5.2 Operational Feasibility | 6 |
| 2.5.3 Economical Feasibility | 7 |
| 2.6 Analysis | 7 |
| 2.7 Summary of Modules | 8 |
| **Chapter 3 — Software Design** | **9** |
| 3.1 DFD | 10 |
| DFD Level 0 | 11 |
| DFD Level 1 | 11 |
| 3.2 ER Diagram | 12–13 |
| 3.3 Database Design | 14–17 |
| **Chapter 4 — Implementation & User Interface** | **18–22** |
| **Chapter 5 — Software Testing** | **23** |
| 5.1 Testing | 23 |
| 5.2 Objectives of Software Testing | 23 |
| 5.3 Principles of Software Testing | 24 |
| 5.4 White Box Testing | 24 |
| 5.5 Black Box Testing | 24 |
| 5.6 Testing Fundamentals | 25 |
| 5.7 Testing Information | 25 |
| **Chapter 6 — Geotagged Images** | **26** |
| Conclusion | 27 |
| References | 28 |

---

## List of Tables

| Table No. | Title | Page No. |
|---|---|---|
| Table 2.1 | Hardware Requirements | 4 |
| Table 2.2 | Software Requirements | 4 |
| Table 3.1 | User Table (Database Design) | 14 |
| Table 3.2 | Item Table (Database Design) | 15 |
| Table 3.3 | Claim Table (Database Design) | 16 |
| Table 3.4 | Notification Table (Database Design) | 17 |
| Table 5.1 | Black Box Test Cases | 25 |

---

## List of Figures

| Figure No. | Title | Page No. |
|---|---|---|
| Figure 3.1 | DFD Level 0 — Context Diagram | 11 |
| Figure 3.2 | DFD Level 1 — System Processes | 11 |
| Figure 3.3 | ER Diagram | 13 |
| Figure 4.1 | Home Page | 18 |
| Figure 4.2 | Registration Page | 19 |
| Figure 4.3 | Login Page | 19 |
| Figure 4.4 | Report Lost Item Form | 20 |
| Figure 4.5 | Report Found Item Form | 20 |
| Figure 4.6 | Item Browser with Search & Filters | 21 |
| Figure 4.7 | Item Details Page | 21 |
| Figure 4.8 | My Reports Dashboard | 22 |
| Figure 4.9 | Admin Dashboard | 22 |
| Figure 6.1 | Geotagged Campus Map Screenshot | 26 |

---

## Chapter 1 — Introduction

### 1.1 Overview & Motivation

Every year, hundreds of students and faculty members on university campuses lose personal belongings such as ID cards, mobile phones, laptops, wallets, keys, and books. The conventional approach of posting notices on bulletin boards or making announcements is inefficient, slow, and often ineffective. Items go unclaimed, and finders have no reliable way to connect with owners.

**CampusFind** is a full-stack web application built specifically for university campuses to digitize and streamline the lost and found process. It provides a centralized, searchable platform where:

- Students and faculty can **report lost items** with descriptions, images, location, and date.
- Finders can **report found items** and upload photos.
- Owners can **search and claim** found items using a unique Report ID.
- Admins can **manage users, reports, and claims** from a dedicated dashboard.

The motivation behind this project is to reduce the time and effort required to reunite lost items with their owners, improve transparency in the process, and build a trustworthy campus community tool.

### 1.2 Objectives

The primary objectives of CampusFind are:

1. To provide a secure, university-email-restricted platform for reporting and finding lost items.
2. To enable real-time search and filtering of lost and found reports by category, location, department, and date.
3. To implement a structured ownership claim workflow with proof submission and finder approval.
4. To send in-app notifications for claim updates and potential item matches.
5. To provide an admin dashboard for monitoring statistics, managing users (block/unblock), and overseeing all reports and claims.
6. To store item images securely using Cloudinary cloud storage.
7. To ensure data privacy by hiding private contact details from public views.

### 1.3 Organization of Project Report

The report is organized as follows:

- **Chapter 2** covers the software requirement analysis including hardware, software, tools, feasibility study, and module summary.
- **Chapter 3** presents the software design including DFD diagrams, ER diagram, and database design.
- **Chapter 4** demonstrates the implementation and user interface screenshots.
- **Chapter 5** covers software testing methodologies and test cases.
- **Chapter 6** includes geotagged images of the campus locations referenced in the application.
- The report concludes with a summary and list of references.

---

## Chapter 2 — Software Requirement Analysis

### 2.1 Requirement Analysis

The requirement analysis was conducted by studying the problems faced by students and staff in recovering lost items on campus. The following functional and non-functional requirements were identified:

**Functional Requirements:**

| # | Requirement |
|---|---|
| FR1 | Users must register using a valid university email address only |
| FR2 | Users can report a lost or found item with name, category, description, image, date, time, and location |
| FR3 | All reports are assigned a unique Report ID (e.g., LF-K3J9Q-4821) |
| FR4 | Public users can browse and search reports without logging in |
| FR5 | Logged-in users can submit an ownership claim on a found item using its Report ID |
| FR6 | The finder can approve or reject a claim; approval marks the item as Returned |
| FR7 | Users receive in-app notifications for claim submissions, approvals, rejections, and potential matches |
| FR8 | Admins can view all users, block/unblock accounts, manage all reports and claims |
| FR9 | Private contact details are never shown to the public |
| FR10 | Item images are uploaded and stored on Cloudinary |

**Non-Functional Requirements:**

| # | Requirement |
|---|---|
| NFR1 | The system must respond to API requests within 2 seconds under normal load |
| NFR2 | Passwords must be hashed using bcryptjs before storage |
| NFR3 | All protected routes must require a valid JWT token |
| NFR4 | The application must be accessible on modern browsers |
| NFR5 | Image uploads must be restricted to JPG, PNG, or WEBP and under 5 MB |

### 2.2 Hardware Requirement

| Component | Minimum Requirement |
|---|---|
| Processor | Intel Core i3 or equivalent (1.5 GHz+) |
| RAM | 4 GB |
| Storage | 10 GB free disk space |
| Network | Broadband internet connection (for MongoDB Atlas & Cloudinary) |
| Display | 1280 × 720 resolution or higher |

### 2.3 Software Requirement

| Component | Requirement |
|---|---|
| Operating System | Windows 10 / macOS 11 / Ubuntu 20.04 or newer |
| Runtime | Node.js v18 or newer |
| Package Manager | npm v9 or newer |
| Browser | Chrome 110+, Firefox 110+, Edge 110+ |
| Database | MongoDB Atlas (cloud) |
| Version Control | Git |

### 2.4 Tools and Technologies

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 18 (Vite) | UI component framework |
| Frontend | React Router v6 | Client-side routing |
| Frontend | Axios | HTTP requests to the API |
| Frontend | React Hot Toast | User notifications/toasts |
| Frontend | Lucide React | Icon library |
| Backend | Node.js + Express | REST API server |
| Backend | Mongoose | MongoDB object modeling |
| Backend | bcryptjs | Password hashing |
| Backend | jsonwebtoken | JWT authentication |
| Backend | Multer | File upload handling |
| Backend | Cloudinary SDK | Cloud image storage |
| Database | MongoDB Atlas | Cloud NoSQL database |
| Dev Tools | Nodemon | Auto-restart on file change |
| Dev Tools | VS Code | Code editor |
| Dev Tools | Postman | API testing |

### 2.5 Feasibility Study

#### 2.5.1 Technical Feasibility

The project uses the MERN stack (MongoDB, Express, React, Node.js), which is a widely adopted, well-documented, and production-proven technology stack. All components are open-source and freely available.

- **MongoDB Atlas** provides a free-tier cloud database with 512 MB storage, sufficient for a university-scale deployment.
- **Cloudinary** offers a free tier with 25 GB storage and 25 GB monthly bandwidth, adequate for storing item images.
- **Node.js and Express** are lightweight and capable of handling concurrent API requests efficiently.
- **React with Vite** provides fast development builds and optimized production bundles.
- JWT-based stateless authentication eliminates the need for server-side session management, making the system horizontally scalable.

The technical infrastructure required is minimal — a standard laptop for development and free-tier cloud services for deployment. The project is technically feasible.

#### 2.5.2 Operational Feasibility

CampusFind is designed with simplicity and ease of use in mind:

- **Students and faculty** only need a university email address to register. The interface is intuitive with clear forms, search bars, and filter options.
- **Finders** can report a found item in under two minutes by filling a form and optionally uploading a photo.
- **Claimants** submit a claim using the Report ID printed on the found item listing, along with a description proving ownership.
- **Admins** access a dedicated dashboard with statistics, user management, and claim oversight — no technical knowledge required.

The system requires no special hardware on the user side — any modern browser on a smartphone or computer is sufficient. Training time is minimal. The system is operationally feasible.

#### 2.5.3 Economical Feasibility

| Resource | Cost |
|---|---|
| MongoDB Atlas (Free Tier) | ₹0 |
| Cloudinary (Free Tier) | ₹0 |
| Node.js, React, all npm packages | ₹0 (open-source) |
| Development hardware | Existing college lab / personal laptop |
| Hosting (e.g., Render free tier for backend, Vercel for frontend) | ₹0 |
| **Total estimated cost** | **₹0** |

The entire project can be developed, deployed, and operated at zero cost using free-tier cloud services and open-source software. The project is economically feasible.

### 2.6 Analysis

After requirement gathering and feasibility analysis, the following key design decisions were made:

1. **Email domain restriction** — Only emails ending with the configured university domain (e.g., `@gla.ac.in`) are accepted at registration. This prevents misuse by outsiders.
2. **Unique Report ID** — Each item report is assigned a unique alphanumeric ID (e.g., `LF-K3J9Q-4821`) so claimants can reference a specific report without ambiguity.
3. **Role-based access** — Three roles are defined: `student`, `faculty`, and `admin`. Admin accounts are promoted manually in the database to prevent unauthorized privilege escalation.
4. **Private details separation** — Contact information and private notes are stored in separate fields and never returned in public API responses.
5. **Claim workflow** — Only the finder (person who reported the found item) or an admin can approve a claim. Approval automatically marks the item as `Returned` and rejects all other pending claims on the same item.
6. **Automatic match notifications** — When a found item is reported, the system automatically checks for active lost item reports in the same category and notifies those users.

### 2.7 Summary of Modules

| Module | Description |
|---|---|
| **Authentication Module** | Register (university email only), login, JWT token generation, profile update |
| **Item Reporting Module** | Create, view, edit, delete lost/found reports; image upload to Cloudinary |
| **Search & Browse Module** | Public search by keyword, filter by type, category, location, department, date |
| **Claim Module** | Submit ownership claim with proof image; finder approves or rejects |
| **Notification Module** | In-app notifications for claims, approvals, rejections, and item matches |
| **Admin Module** | Dashboard statistics, user management (block/unblock), report and claim oversight |

---

## Chapter 3 — Software Design

The software design of CampusFind follows a three-tier architecture:

1. **Presentation Tier** — React frontend served by Vite dev server (or static hosting in production)
2. **Application Tier** — Node.js + Express REST API
3. **Data Tier** — MongoDB Atlas cloud database

All communication between the frontend and backend happens over HTTP using JSON. Authentication is enforced via JWT tokens sent in the `Authorization: Bearer <token>` header.

### 3.1 DFD

A Data Flow Diagram (DFD) represents how data moves through the system between external entities, processes, and data stores.

**External Entities:**
- Guest (unauthenticated visitor)
- Student / Faculty (registered user)
- Admin

**Data Stores:**
- Users Collection
- Items Collection
- Claims Collection
- Notifications Collection

#### DFD Level 0 — Context Diagram

```
                        ┌─────────────────────────┐
                        │                         │
  Guest ──────────────► │                         │
                        │      CampusFind         │ ◄──── Admin
  Student/Faculty ─────►│       System            │
                        │                         │
                        └─────────────────────────┘
```

At Level 0, the entire system is represented as a single process. External entities (Guest, Student/Faculty, Admin) interact with the system by sending requests and receiving responses.

#### DFD Level 1 — System Processes

```
Guest/User
    │
    ├──► [1.0 Register / Login] ──► Users DB
    │
    ├──► [2.0 Browse & Search Items] ──► Items DB
    │
    ├──► [3.0 Report Lost/Found Item] ──► Items DB ──► Notifications DB
    │
    ├──► [4.0 Submit Ownership Claim] ──► Claims DB ──► Notifications DB
    │
    ├──► [5.0 View Notifications] ──► Notifications DB
    │
    └──► [6.0 Manage Profile & Reports] ──► Users DB / Items DB

Admin
    │
    ├──► [7.0 View Statistics] ──► Users DB / Items DB / Claims DB
    ├──► [8.0 Manage Users] ──► Users DB
    ├──► [9.0 Manage Reports] ──► Items DB
    └──► [10.0 Manage Claims] ──► Claims DB
```

### 3.2 ER Diagram

The Entity-Relationship diagram shows the four main entities and their relationships.

**Entities and Attributes:**

- **User** — `_id`, `name`, `email`, `universityId`, `department`, `course`, `semester`, `phone`, `password`, `role`, `isVerified`, `isBlocked`, `createdAt`
- **Item** — `_id`, `reportId`, `itemName`, `category`, `description`, `image`, `itemType`, `date`, `time`, `location`, `building`, `department`, `privateDetails`, `contactInfo`, `status`, `reportedBy`, `createdAt`
- **Claim** — `_id`, `itemId`, `claimedBy`, `finderId`, `ownershipDescription`, `additionalInfo`, `proofImage`, `status`, `createdAt`
- **Notification** — `_id`, `userId`, `message`, `type`, `isRead`, `createdAt`

**Relationships:**

```
User ──(reports)──► Item        [One User → Many Items]
User ──(submits)──► Claim       [One User → Many Claims as claimant]
User ──(receives)──► Claim      [One User → Many Claims as finder]
Item ──(has)──► Claim           [One Item → Many Claims]
User ──(receives)──► Notification [One User → Many Notifications]
```

#### ER Diagram (Text Representation)

```
┌──────────┐         ┌──────────┐         ┌──────────┐
│   USER   │ 1     N │   ITEM   │ 1     N │  CLAIM   │
│──────────│────────►│──────────│────────►│──────────│
│ _id (PK) │reports  │ _id (PK) │has      │ _id (PK) │
│ name     │         │ reportId │         │ itemId(FK│
│ email    │         │ itemName │         │ claimedBy│
│ role     │         │ category │         │ finderId │
│ isBlocked│         │ itemType │         │ status   │
└──────────┘         │ status   │         └──────────┘
     │               │reportedBy│
     │               └──────────┘
     │ 1
     │
     ▼ N
┌──────────────┐
│ NOTIFICATION │
│──────────────│
│ _id (PK)     │
│ userId (FK)  │
│ message      │
│ type         │
│ isRead       │
└──────────────┘
```

### 3.3 Database Design

The application uses MongoDB (NoSQL) with Mongoose schemas. Below are the collection designs.

**Table 3.1 — Users Collection**

| Field | Type | Constraints | Description |
|---|---|---|---|
| _id | ObjectId | PK, auto | MongoDB document ID |
| name | String | Required, trimmed | Full name of the user |
| email | String | Required, unique, lowercase | University email address |
| universityId | String | Required, unique | Student/faculty ID number |
| department | String | Optional | Department name |
| course | String | Optional | Course/program name |
| semester | String | Optional | Current semester |
| phone | String | Optional | Contact phone number |
| password | String | Required, select:false | bcryptjs hashed password |
| role | String | Enum: student/faculty/admin | User role |
| isVerified | Boolean | Default: false | Email domain verified |
| isBlocked | Boolean | Default: false | Admin block status |
| createdAt | Date | Auto | Registration timestamp |
| updatedAt | Date | Auto | Last update timestamp |

**Table 3.2 — Items Collection**

| Field | Type | Constraints | Description |
|---|---|---|---|
| _id | ObjectId | PK, auto | MongoDB document ID |
| reportId | String | Unique | Auto-generated ID e.g. LF-K3J9Q-4821 |
| itemName | String | Required, trimmed | Name of the item |
| category | String | Required, enum | Item category |
| description | String | Required | Detailed description |
| image | String | Optional | Cloudinary image URL |
| itemType | String | Enum: Lost/Found | Type of report |
| date | Date | Required | Date item was lost/found |
| time | String | Optional | Approximate time |
| location | String | Required | Location on campus |
| building | String | Optional | Building name |
| department | String | Optional | Department area |
| privateDetails | String | Optional, hidden | Private notes (owner/admin only) |
| contactInfo | String | Optional, hidden | Contact info (owner/admin only) |
| reportedBy | ObjectId | Ref: User | Reporter's user ID |
| status | String | Enum: Active/Available/Matched/Returned/Closed | Current status |
| createdAt | Date | Auto | Report creation timestamp |

**Table 3.3 — Claims Collection**

| Field | Type | Constraints | Description |
|---|---|---|---|
| _id | ObjectId | PK, auto | MongoDB document ID |
| itemId | ObjectId | Ref: Item, Required | The claimed item |
| claimedBy | ObjectId | Ref: User, Required | User submitting the claim |
| finderId | ObjectId | Ref: User, Required | User who found the item |
| ownershipDescription | String | Required | Claimant's proof of ownership |
| additionalInfo | String | Optional | Extra supporting information |
| proofImage | String | Optional | Cloudinary URL of proof image |
| status | String | Enum: Pending/Approved/Rejected | Claim decision status |
| createdAt | Date | Auto | Claim submission timestamp |

**Table 3.4 — Notifications Collection**

| Field | Type | Constraints | Description |
|---|---|---|---|
| _id | ObjectId | PK, auto | MongoDB document ID |
| userId | ObjectId | Ref: User, Required | Recipient user |
| message | String | Required | Notification message text |
| type | String | Default: info | Type: claim/match/approved/rejected/info |
| isRead | Boolean | Default: false | Read/unread status |
| createdAt | Date | Auto | Notification timestamp |

**Item Categories (config/categories.js):**

| # | Category |
|---|---|
| 1 | ID Card |
| 2 | Mobile Phone |
| 3 | Laptop |
| 4 | Wallet |
| 5 | Keys |
| 6 | Books |
| 7 | Bag |
| 8 | Water Bottle |
| 9 | Electronics |
| 10 | Documents |
| 11 | Accessories |
| 12 | Other |

---

## Chapter 4 — Implementation & User Interface

The application is divided into a React frontend and an Express backend. Below is a description of each major screen and its implementation.

### API Endpoints Summary

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Register new user |
| POST | /api/auth/login | Public | Login and receive JWT |
| GET | /api/auth/me | Protected | Get logged-in user profile |
| PUT | /api/auth/profile | Protected | Update profile details |
| GET | /api/items | Public | Browse all active reports |
| POST | /api/items | Protected | Create a new report |
| GET | /api/items/stats | Public | Homepage statistics |
| GET | /api/items/categories | Public | List all categories |
| GET | /api/items/mine | Protected | Get my own reports |
| GET | /api/items/:id | Public | Get single item details |
| PUT | /api/items/:id | Protected | Edit a report |
| DELETE | /api/items/:id | Protected | Delete a report |
| POST | /api/claims | Protected | Submit an ownership claim |
| GET | /api/claims/submitted | Protected | Claims I submitted |
| GET | /api/claims/received | Protected | Claims on my found items |
| PUT | /api/claims/:id/decision | Protected | Approve or reject a claim |
| GET | /api/notifications | Protected | Get my notifications |
| PUT | /api/notifications/read-all | Protected | Mark all as read |
| GET | /api/admin/stats | Admin | Dashboard statistics |
| GET | /api/admin/users | Admin | List all users |
| PUT | /api/admin/users/:id/block | Admin | Block or unblock a user |
| GET | /api/admin/items | Admin | All reports with private details |
| PUT | /api/admin/items/:id/status | Admin | Update report status |
| GET | /api/admin/claims | Admin | All claims |

### Frontend Pages

**Home Page (`/`)**
Displays platform statistics (total lost reports, found reports, items returned, registered users) and quick navigation links to browse lost and found items.

**Register Page (`/register`)**
Form with fields: Full Name, University Email, University ID, Department, Course, Semester, Phone, Role (Student/Faculty), Password, Confirm Password. Only `@gla.ac.in` emails are accepted.

**Login Page (`/login`)**
Email and password form. On success, stores the JWT token in localStorage and redirects to the home page.

**Lost Items Page (`/lost`)**
Displays all active lost item reports. Supports search by keyword and filters by category, location, and date.

**Found Items Page (`/found`)**
Displays all available found item reports with the same search and filter capabilities.

**Item Details Page (`/items/:id`)**
Shows full item details including image, description, category, location, date, and reporter's name and department. Logged-in users can submit an ownership claim from this page.

**Report Lost Page (`/report-lost`)**
Protected form for reporting a lost item. Fields: Item Name, Category, Description, Date, Time, Location, Building, Department, Private Details, Contact Info, Image upload.

**Report Found Page (`/report-found`)**
Same form structure as Report Lost, for reporting a found item.

**My Reports Page (`/my-reports`)**
Shows the logged-in user's own reports with status badges, edit and delete options, and a list of claims received on their found items.

**Profile Page (`/profile`)**
Allows users to update their name, department, course, semester, and phone number.

**Admin Dashboard (`/admin`)**
Protected to admin role only. Shows:
- Statistics cards: total users, lost reports, found reports, claims, pending claims, returned items
- Monthly report chart
- User management table with block/unblock
- All reports table with status management
- All claims table with details

### Folder Structure

```
backend/
  config/
    categories.js     — allowed item categories
    cloudinary.js     — Cloudinary upload helper
    db.js             — MongoDB Atlas connection
  controllers/
    authController.js
    itemController.js
    claimController.js
    adminController.js
    notificationController.js
  middleware/
    authMiddleware.js  — JWT verification
    adminMiddleware.js — admin role check
  models/
    User.js
    Item.js
    Claim.js
    Notification.js
  routes/
    authRoutes.js
    itemRoutes.js
    claimRoutes.js
    adminRoutes.js
    notificationRoutes.js
  utils/
    helpers.js         — escapeRegex, makeReportId
    notify.js          — notification creator
  server.js
  .env

frontend/
  src/
    components/
      Navbar.jsx
      Footer.jsx
      ItemCard.jsx
      ItemBrowser.jsx
      SearchBar.jsx
      ReportItemForm.jsx
      ProtectedRoute.jsx
    context/
      AuthContext.jsx
    pages/
      Home.jsx
      Login.jsx
      Register.jsx
      LostItems.jsx
      FoundItems.jsx
      ItemDetails.jsx
      ReportLost.jsx
      ReportFound.jsx
      MyReports.jsx
      Profile.jsx
      AdminDashboard.jsx
    services/
      api.js
    App.jsx
    main.jsx
    index.css
  index.html
  vite.config.js
  .env
```

---

## Chapter 5 — Software Testing

### 5.1 Testing

Software testing is the process of evaluating a software application to find defects and verify that it meets the specified requirements. CampusFind was tested at multiple levels including unit testing of API endpoints, integration testing of the frontend-backend communication, and user acceptance testing.

### 5.2 Objectives of Software Testing

1. To verify that all functional requirements are correctly implemented.
2. To identify and fix defects before deployment.
3. To ensure the security of authentication and authorization mechanisms.
4. To validate that the user interface is responsive and intuitive.
5. To confirm that edge cases (invalid inputs, unauthorized access) are handled gracefully.

### 5.3 Principles of Software Testing

- **Testing shows presence of defects** — Testing can reveal bugs but cannot prove the complete absence of bugs.
- **Exhaustive testing is impossible** — All possible inputs and combinations cannot be tested; risk-based testing is used.
- **Early testing** — Testing was started from the design phase by reviewing requirements.
- **Defect clustering** — Most defects were found in the authentication and claim workflow modules.
- **Pesticide paradox** — Test cases were regularly updated to cover new scenarios.
- **Testing is context-dependent** — Testing strategy was adapted to the web application context.

### 5.4 White Box Testing

White box testing examines the internal logic and code structure. The following were verified:

- **Authentication flow** — JWT token generation, bcryptjs password hashing, and token verification middleware were traced through the code.
- **Email domain validation** — The regex check `cleanEmail.endsWith("@" + allowedDomain)` was verified for correct and incorrect domains.
- **Claim decision logic** — The branch where `decision === "Approved"` sets item status to `Returned` and rejects other pending claims was traced.
- **Public field hiding** — The `PUBLIC_HIDDEN_FIELDS = "-privateDetails -contactInfo"` selector was verified to exclude sensitive fields from public API responses.
- **Report ID generation** — The `makeReportId()` utility was tested to confirm uniqueness across multiple calls.

### 5.5 Black Box Testing

Black box testing validates the system against its requirements without knowledge of internal code.

**Table 5.1 — Black Box Test Cases**

| TC# | Module | Input | Expected Output | Result |
|---|---|---|---|---|
| TC01 | Register | Valid university email + all fields | Registration successful, JWT returned | Pass |
| TC02 | Register | Non-university email | "Only @gla.ac.in email addresses can register" | Pass |
| TC03 | Register | Duplicate email | "Email or ID is already registered" | Pass |
| TC04 | Login | Correct credentials | Login successful, JWT returned | Pass |
| TC05 | Login | Wrong password | "Invalid email or password" | Pass |
| TC06 | Report Item | All required fields filled | Item created with unique Report ID | Pass |
| TC07 | Report Item | Missing required field | "Please fill all required fields" | Pass |
| TC08 | Browse Items | Search keyword "phone" | Returns items matching "phone" | Pass |
| TC09 | Browse Items | Filter by category "Wallet" | Returns only Wallet items | Pass |
| TC10 | Submit Claim | Valid Report ID + description | Claim submitted, finder notified | Pass |
| TC11 | Submit Claim | Own found item Report ID | "You cannot claim your own report" | Pass |
| TC12 | Submit Claim | Duplicate pending claim | "You already have a pending claim" | Pass |
| TC13 | Approve Claim | Finder approves claim | Item status → Returned, claimant notified | Pass |
| TC14 | Admin Block | Admin blocks a user | User cannot login ("account has been blocked") | Pass |
| TC15 | Admin Route | Non-admin user accesses /api/admin | 403 Forbidden | Pass |

### 5.6 Testing Fundamentals

- **Unit Testing** — Individual API endpoints were tested using Postman by sending HTTP requests and verifying response status codes and JSON bodies.
- **Integration Testing** — The React frontend was connected to the live backend and all user flows (register → login → report → claim → approve) were tested end-to-end.
- **Regression Testing** — After each bug fix, previously passing test cases were re-run to ensure no new defects were introduced.
- **Security Testing** — Attempted to access protected routes without a token (expected 401), with an expired token (expected 401), and with a student token on admin routes (expected 403).

### 5.7 Testing Information

| Parameter | Detail |
|---|---|
| Testing Tools | Postman (API), Browser DevTools (Frontend) |
| Test Environment | Windows 11, Node.js v22, Chrome 124 |
| Database | MongoDB Atlas (test cluster) |
| Total Test Cases | 15 (documented above) + exploratory testing |
| Defects Found | 3 (email domain double-@, missing DB name in URI, Vite native binary policy block) |
| Defects Fixed | 3 |
| Final Status | All critical test cases passing |

---

## Chapter 6 — Geotagged Images

Geotagged images refer to photographs or screenshots that are associated with specific geographic locations on the university campus. In CampusFind, users are encouraged to mention the specific building, department, or campus area where an item was lost or found.

The following campus locations at GLA University, Mathura are commonly referenced in item reports:

| Location Tag | Description |
|---|---|
| Main Gate | University main entrance area |
| Library | Central library building |
| Cafeteria | Student cafeteria and food court |
| Block A / B / C | Academic department blocks |
| Hostel Block | Student residential area |
| Sports Ground | Outdoor sports and recreation area |
| Parking Area | Two-wheeler and four-wheeler parking |
| Auditorium | Main auditorium and seminar halls |
| Lab Complex | Computer and science laboratory buildings |

> **Note:** Actual geotagged photographs of the above campus locations are to be inserted here in the printed report as Figure 6.1 onwards, captured using a smartphone with GPS tagging enabled.

---

## Conclusion

CampusFind successfully addresses the problem of lost and found item management on university campuses by providing a centralized, secure, and user-friendly web platform.

The key achievements of this project are:

1. A fully functional MERN stack application with role-based access control (student, faculty, admin).
2. A structured claim workflow that ensures only verified owners receive their items back.
3. Automatic match notifications that proactively connect finders with potential owners.
4. A comprehensive admin dashboard for complete oversight of users, reports, and claims.
5. Zero-cost deployment using free-tier cloud services (MongoDB Atlas, Cloudinary).

The system was successfully tested with all 15 documented test cases passing. Three defects identified during testing were resolved.

**Future Enhancements:**

- Email notifications (via Nodemailer or SendGrid) in addition to in-app notifications.
- Mobile application using React Native.
- QR code generation for each Report ID to enable physical tagging.
- AI-based image similarity matching to automatically suggest potential matches between lost and found items.
- Integration with the university's official student portal for automatic identity verification.

---

## References

1. MongoDB Documentation — https://www.mongodb.com/docs/
2. Express.js Documentation — https://expressjs.com/
3. React Documentation — https://react.dev/
4. Node.js Documentation — https://nodejs.org/en/docs/
5. Mongoose Documentation — https://mongoosejs.com/docs/
6. Cloudinary Node.js SDK — https://cloudinary.com/documentation/node_integration
7. JSON Web Tokens (JWT) — https://jwt.io/introduction
8. bcryptjs npm package — https://www.npmjs.com/package/bcryptjs
9. Vite Documentation — https://vitejs.dev/guide/
10. React Router v6 Documentation — https://reactrouter.com/en/main
11. Pressman, R.S. (2014). *Software Engineering: A Practitioner's Approach* (8th ed.). McGraw-Hill.
12. Sommerville, I. (2015). *Software Engineering* (10th ed.). Pearson Education.
13. Chacon, S. & Straub, B. (2014). *Pro Git* (2nd ed.). Apress. https://git-scm.com/book/en/v2

---

*Report prepared for GLA University, Mathura — B.Tech CSE Project Submission*
