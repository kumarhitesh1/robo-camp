# AI & Robotics Summer Workshop — Landing Page

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)

A responsive workshop landing page built for Kidrove, with a React + TypeScript frontend and an Express + MongoDB backend for handling registration enquiries.

![Hero section](screenshots/ss1.png)

## Features

- Responsive landing page with Hero, Workshop Details, Learning Outcomes, FAQ, and Registration sections
- Workshop Details rendered as a spec-sheet style panel (age group, duration, mode, fee, start date)
- Accordion-style FAQ with keyboard-accessible toggling
- Registration form with client-side validation, inline error messages, and a loading state on submit
- Express + MongoDB API (`POST /api/enquiry`) with required-field and format validation
- Fully responsive — tested at mobile and desktop breakpoints
- Built with TypeScript in strict mode on the frontend

## Screenshots

**Desktop**

![Workshop Details](screenshots/ss2.png)
![Registration](screenshots/ss3.png)

**Mobile**

<p>
  <img src="screenshots/ss4.png" alt="Hero (mobile)" width="280" />
  <img src="screenshots/ss5.png" alt="Registration (mobile)" width="280" />
</p>

**Database — submissions persisted in MongoDB Atlas**

![MongoDB Atlas enquiries collection](screenshots/ss6.png)

Confirms the full flow works end-to-end: form submission → `POST /api/enquiry` → validation → saved as a document in the `enquiries` collection.

## Tech Stack

**Frontend:** React, TypeScript, Vite, Tailwind CSS
**Backend:** Node.js, Express, MongoDB (Mongoose)

## Project Structure

```
workshop-landing-page/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── api/
│   │   │   └── enquiry.ts          # fetch wrapper for POST /api/enquiry
│   │   ├── components/
│   │   │   ├── FAQ.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── LearningOutcomes.tsx
│   │   │   ├── RegistrationForm.tsx
│   │   │   └── WorkshopDetails.tsx
│   │   ├── data/
│   │   │   └── workshop.ts         # workshop content (details, outcomes, FAQs)
│   │   ├── types/
│   │   │   └── index.ts            # shared TypeScript interfaces
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── main.tsx
│   │   └── vite-env.d.ts
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
├── server/
│   ├── config/
│   │   └── db.js                   # mongoose connection
│   ├── controllers/
│   │   └── enquiry.js              # validation + business logic
│   ├── models/
│   │   └── Enquiry.js              # mongoose schema
│   ├── routes/
│   │   └── enquiry.js              # POST /api/enquiry
│   ├── index.js                    # app entry, middleware, route mounting
│   └── package.json
├── screenshots/                    # preview images used in this README
│   ├── ss1.png
│   ├── ss2.png
│   ├── ss3.png
│   ├── ss4.png
│   ├── ss5.png
│   └── ss6.png
├── .gitattributes                  # normalizes line endings to LF
├── .gitignore
└── README.md
```

> `.env` files (one in `frontend/`, one in `server/`) are gitignored and not shown above — see [Getting Started](#getting-started) for what each one needs.

## Getting Started

### Prerequisites

- Node.js 18+
- A MongoDB connection string (e.g. from MongoDB Atlas)

### 1. Clone the repository

```bash
git clone https://github.com/kumarhitesh1/robo-camp.git
cd robo-camp
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside `server/` with:

```
PORT=5000
MONGO_URI=<your MongoDB connection string>
DB_NAME=kidrove-workshop
```

Run the server:

```bash
npm run dev
```

The API will be available at `http://localhost:5000`.

> The server connects to MongoDB on startup and exits if the connection fails, so make sure `MONGO_URI` is set correctly before running it.

### 3. Frontend setup

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` with:

```
VITE_API_URL=http://localhost:5000
```

Run the frontend:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## API Reference

### POST `/api/enquiry`

Accepts a workshop registration enquiry.

**Request body**

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+91 9876543210",
  "workshop": "AI & Robotics Summer Workshop"
}
```

`workshop` is optional — it defaults to `"AI & Robotics Summer Workshop"` if omitted, but the frontend always sends it explicitly.

**Success — 201**

```json
{
  "success": true,
  "message": "Enquiry submitted successfully",
  "data": {
    "_id": "...",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "phone": "+91 9876543210",
    "workshop": "AI & Robotics Summer Workshop",
    "status": "new",
    "createdAt": "..."
  }
}
```

**Validation error — 400**

```json
{ "success": false, "message": "Name, email, and phone are required" }
```

Also returns 400 for an invalid email format or invalid phone format.

## Available Scripts

**frontend/**

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

**server/**

| Command | Description |
|---|---|
| `npm run dev` | Start the API with nodemon (auto-restart) |
| `npm start` | Start the API with node |

## Notes

- `.env` files are gitignored in both `frontend/` and `server/` — see the setup steps above for the values each one needs.
- Form validation (required fields, email format, phone format) runs on both the frontend and the backend.

## License

This project is licensed under the [MIT License](LICENSE).