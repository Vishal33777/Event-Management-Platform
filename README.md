# EventFlow — Event Management & Registration Platform

A full-stack, multi-tenant event management platform that enables organizations to create, customize, publish and manage events, while allowing participants to register through public event pages without creating an account.

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black) ![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?logo=tailwindcss&logoColor=white)

## Live Demo

| Resource | Link                                                    |
| -------- | ------------------------------------------------------- |
| Frontend | https://event-management-platform-vfsa.vercel.app/login |
| Backend  | https://addon-event2.vercel.app/                        |

## Overview

EventFlow simplifies the complete event lifecycle, from organization onboarding to participant registration and reporting. Organizers can design event landing pages and registration forms without writing code, configure free ticket categories and share a unique public event link. The platform also provides an administration interface for organization management and event moderation.

Developed for the Event Management & Registration Platform hiring assignment by Addon Shareware Private Limited.

## Key Features

### Organization and event management

- Organization signup, login, logout and protected dashboard.
- Dashboard statistics, upcoming and past events, and recent registrations.
- Create, edit, publish, unpublish, cancel and delete eligible events.
- Upload event banners and logos through Cloudinary.
- Modern responsive SaaS interface with navigation, event cards, search and status filters.

### No-code landing page builder

- Modern and Classic templates.
- Custom headings, descriptions, images, colors and fonts.
- Configurable sections for schedules, speakers, sponsors, FAQs, venue and contact information.
- Add, remove and reorder sections using drag-and-drop or up/down controls.
- Preview the landing page before publishing.

### Dynamic registration form builder

- Nine field types: short text, long text, email, phone, number, dropdown, radio, checkbox and date.
- Required or optional fields and configurable selection options.
- Server-side validation of submitted answers.
- Participant email is mandatory for confirmation.

### Tickets and public registration

- Multiple free ticket categories with individual seat limits and an overall event capacity.
- Registration opening and closing dates and remaining-seat information.
- Unique public event URLs accessible without authentication.
- Unique registration IDs, confirmation screen and downloadable QR codes.
- Confirmation emails through Nodemailer and SMTP.
- Transaction-based registration and capacity updates to reduce overbooking risk.

### Participant management and administration

- Participant details, search, ticket/date filters and CSV export.
- Registration-over-time analytics using Recharts.
- Separate platform admin login and platform-wide organization, event and registration overview.
- Activate or deactivate organizations and take down events.

## Technology Stack

| Technology                             | Purpose                                                 |
| -------------------------------------- | ------------------------------------------------------- |
| React, Vite                            | Component-based frontend and development/build tooling  |
| Tailwind CSS, custom CSS, Lucide React | Responsive interface, styling and icons                 |
| React Router, Axios                    | Client routing and API communication                    |
| React Hook Form, React Hot Toast       | Form handling and user feedback                         |
| Node.js, Express.js                    | REST API and backend business logic                     |
| MongoDB Atlas, Mongoose                | Persistent data, flexible form schemas and transactions |
| JWT, bcryptjs                          | Authentication and password hashing                     |
| express-validator                      | Request validation                                      |
| Cloudinary, Multer                     | Image upload and storage                                |
| Nodemailer                             | Registration confirmation emails                        |
| Recharts, QRCode                       | Analytics and downloadable QR codes                     |
| Node.js test runner                    | API smoke testing                                       |

### Why MERN?

React supports reusable UI components for interactive builders. Express provides a lightweight API layer, while MongoDB's document model accommodates variable landing page sections and registration answers. Mongoose provides schema validation and relationships. MongoDB Atlas also supports the transactions used to update registration records and capacity counters together.

## System Architecture

```mermaid
flowchart TD
    U[Organizer / Participant / Admin] --> F[React + Vite frontend]
    F -->|HTTPS REST API| B[Node.js + Express]
    B --> M[MongoDB Atlas]
    B --> C[Cloudinary]
    B --> E[SMTP email service]
```

The frontend communicates with Express using Axios. The backend validates requests, checks authentication and organization ownership, manages database operations and integrates external image and email services.

## Database Design

```mermaid
erDiagram
    Organization ||--o{ Event : owns
    Event ||--|| LandingPage : has
    Event ||--|| RegistrationForm : has
    Event ||--o{ TicketCategory : offers
    Event ||--o{ Registration : receives
    TicketCategory ||--o{ Registration : categorizes
```

| Collection       | Responsibility                                                                   |
| ---------------- | -------------------------------------------------------------------------------- |
| Organization     | Account details, hashed password and active status                               |
| Event            | Owner, event details, slug, publication status, capacity and registration window |
| LandingPage      | Template, theme and configurable sections                                        |
| RegistrationForm | Dynamic field definitions and options                                            |
| TicketCategory   | Ticket name, quantity and registration counter                                   |
| Registration     | Participant answers, event reference, ticket reference and registration ID       |

Registration creation and capacity counter updates occur within a MongoDB transaction. A replica set or MongoDB Atlas is required.

## Project Structure

```text
Event-Management-Platform/
├── client/
│   ├── src/
│   │   ├── components/       # Protected routes and reusable components
│   │   ├── context/          # Authentication state
│   │   ├── layouts/          # Dashboard layout
│   │   ├── pages/            # Authentication, events, builders and admin
│   │   ├── services/         # Axios API configuration
│   │   ├── App.jsx           # Application routing
│   │   ├── main.jsx          # React entry point
│   │   ├── index.css         # Global styles
│   │   └── modern.css        # Modern UI styles
│   ├── vercel.json
│   └── package.json
├── server/
│   ├── config/               # Database connection
│   ├── controllers/          # Authentication logic
│   ├── middleware/           # Authentication and error handling
│   ├── models/               # Mongoose schemas
│   ├── routes/               # Auth, event, upload and admin APIs
│   ├── utils/                # JWT and email helpers
│   ├── tests/                # API smoke tests
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22.12+ (or a newer supported LTS version) and npm
- Git
- MongoDB Atlas account or local MongoDB replica set
- Cloudinary account for image uploads
- SMTP credentials for confirmation emails

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Event-Management-Platform
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure backend environment variables

Create `server/.env` using `server/.env.example` as a reference:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=

ADMIN_EMAIL=
ADMIN_PASSWORD_HASH=
ADMIN_JWT_SECRET=
```

Generate independent secrets for organization and admin JWTs:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Run the command twice. For the admin password hash, run the following from `server/`, replacing the example password with a dedicated test password:

```bash
node -e "console.log(require('bcryptjs').hashSync('REPLACE_WITH_ADMIN_PASSWORD',12))"
```

Store the hash in `ADMIN_PASSWORD_HASH` (quoted if needed). Log in using the original password, not its hash. For Gmail SMTP, use an app password if supported by your account, rather than your regular password. A sandbox SMTP provider can also be used.

Never commit actual `.env` files, passwords, API keys or tokens. Commit only `.env.example` with safe placeholders.

### 4. Start the backend

```bash
npm run dev
```

Backend: http://localhost:5000

### 5. Configure and start the frontend

Open another terminal from the project root:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

```bash
npm run dev
```

Frontend: http://localhost:5173

`VITE_` variables are public browser configuration. Never place backend secrets in them.

## Application Workflow

1. Register an organization and log in.
2. Create an event with its details, capacity and registration dates.
3. Customize the landing page and preview the design.
4. Configure the registration form and ticket categories.
5. Publish the event and share its public URL.
6. Register as a participant using the public page.
7. Receive a registration ID and download the QR ticket; check confirmation email delivery.
8. View registrations, analytics and export participant data as CSV.
9. Close registrations or unpublish the event when required.

## API Reference

Base URL: `http://localhost:5000/api`

Protected endpoints require `Authorization: Bearer <token>`. Admin endpoints require a separate admin token.

| Method | Endpoint                        | Access / purpose                 |
| ------ | ------------------------------- | -------------------------------- |
| POST   | `/auth/register`                | Public organization signup       |
| POST   | `/auth/login`                   | Public organization login        |
| GET    | `/auth/me`                      | Organization profile             |
| GET    | `/events/dashboard`             | Organization statistics          |
| GET    | `/events`                       | List owned events                |
| POST   | `/events`                       | Create event                     |
| GET    | `/events/:id`                   | Retrieve owned event             |
| PUT    | `/events/:id`                   | Update event                     |
| DELETE | `/events/:id`                   | Delete eligible event            |
| PUT    | `/events/:id/landing`           | Save landing page                |
| PUT    | `/events/:id/form`              | Save registration form           |
| POST   | `/events/:id/tickets`           | Create ticket category           |
| PUT    | `/events/:id/tickets/:ticketId` | Update ticket category           |
| DELETE | `/events/:id/tickets/:ticketId` | Delete unused ticket category    |
| PATCH  | `/events/:id/status`            | Change event/registration status |
| GET    | `/events/:id/participants`      | List participants                |
| POST   | `/uploads`                      | Upload image                     |
| GET    | `/events/public/:slug`          | Public event details             |
| POST   | `/events/public/:slug/register` | Public participant registration  |
| POST   | `/admin/login`                  | Admin login                      |
| GET    | `/admin`                        | Admin platform overview          |
| PATCH  | `/admin/organizations/:id`      | Admin organization activation    |
| PATCH  | `/admin/events/:id`             | Admin event takedown             |

## Security

- Passwords are hashed using bcryptjs.
- JWT authentication protects organization APIs; admin authentication uses a separate secret.
- Server-side ownership checks restrict organizations to their own events and participants.
- Request and dynamic form validation are performed on the server.
- Registration transactions enforce capacity constraints during participant submissions.
- Secrets are stored in environment variables; CORS is configured using the frontend origin.
- Rate limiting can be enabled using the provided express-rate-limit integration.

## Testing

With the backend running, execute from `server/`:

```bash
npm test
```

The included smoke tests check anonymous access to protected event and admin APIs (401) and unknown public events (404). If needed, configure `TEST_API_URL` to target another test backend. Run tests against a development or dedicated test environment.

Before submission, manually verify the full event workflow, invalid form submissions, cross-organization access, concurrent last-seat registrations, email delivery, QR downloads, CSV exports and mobile responsiveness.

Build the frontend from `client/`:

```bash
npm run build
```

## Deployment

### Backend — Render

Create a Node.js Web Service connected to the GitHub repository.

| Setting        | Value         |
| -------------- | ------------- |
| Root directory | `server`      |
| Build command  | `npm install` |
| Start command  | `npm start`   |
| Health check   | `/`           |

Configure backend environment variables in Render, set `NODE_ENV=production` and ensure MongoDB Atlas allows connections from the backend. Use the hosting provider's assigned port.

### Frontend — Vercel

| Setting          | Value           |
| ---------------- | --------------- |
| Framework        | Vite            |
| Root directory   | `client`        |
| Build command    | `npm run build` |
| Output directory | `dist`          |

Set `VITE_API_URL` to the deployed backend URL ending in `/api`. The included `vercel.json` supports React Router deep links. Update the backend `CLIENT_URL` to the exact deployed frontend origin and redeploy as needed. Ensure public event links are not blocked by deployment authentication. Verify SMTP connectivity on the chosen hosting plan; use a supported mail provider if SMTP is restricted.

## Screenshots

Add actual screenshots of the working application to `docs/screenshots/` and uncomment the Markdown image links below.

<!--
### Organization dashboard
![Dashboard](docs/screenshots/dashboard.png)
### Landing page builder
![Landing page builder](docs/screenshots/landing-builder.png)
### Public event registration
![Public event](docs/screenshots/public-event.png)
### Admin panel
![Admin panel](docs/screenshots/admin.png)
-->

## Reviewer Test Credentials

| Role         | Email                        | Password                      |
| ------------ | ---------------------------- | ----------------------------- |
| Organization | TODO: Dedicated demo account | TODO: Provide reviewer access |
| Admin        | TODO: Demo admin email       | Share privately with reviewer |

Create a dedicated test organization with sample events. Never publish personal passwords or credentials for a privileged production admin account.

## Assumptions and Known Limitations

- All registrations are free; no payment gateway is required.
- Events with existing registrations must be cancelled rather than permanently deleted.
- Registration windows are configured per event; CSV export is client-side and date filtering uses UTC.
- Organization logo input uses a URL; event and landing page images support uploads.
- Participant file-upload fields and advanced custom validation are not implemented in the supplied version.
- QR codes identify registrations; scanning and check-in verification are not implemented.
- Confirmation email is attempted after registration commits; there is no automatic retry queue.
- JWTs are stored in browser local storage; HTTP-only cookie authentication is a potential production improvement.
- Automated tests cover basic smoke scenarios; comprehensive integration, concurrency and load testing remain recommended.

## Future Enhancements

Participant document uploads, advanced field validation, QR-based attendance tracking, email retry queues, additional templates, pagination and more comprehensive automated tests.

## Author

**Vishal** — B.Tech, Computer Science and Engineering (Artificial Intelligence)

Developed as a full-stack MERN hiring assignment project.

### Code and readme file is generated by ai tools
