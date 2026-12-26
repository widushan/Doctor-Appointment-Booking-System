<div align="center">
  <a href="https://medixgo.vercel.app/">
    <img src="./frontend/src/assets/MedixGo-logo.png" alt="MedixGo Health Care Logo" width="280" />
  </a>

  <h3>Smart, Seamless Doctor Appointment Booking Platform</h3>

  <p>
    A full-stack <strong>MERN</strong> healthcare platform connecting patients, doctors, and clinic administrators with real-time slot booking, role-based dashboards, Cloudinary media storage, and Stripe online payments.
  </p>

  <p>
    <a href="https://medixgo.vercel.app/">
      <img src="https://img.shields.io/badge/Live_Patient_Portal-5F6FFF?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Patient Portal" />
    </a>
    <a href="https://medixgo-admin.vercel.app/">
      <img src="https://img.shields.io/badge/Live_Admin_%26_Doctor_Panel-7AC943?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Admin Panel" />
    </a>
    <a href="https://doctor-appointment-booking-system-sandy.vercel.app/">
      <img src="https://img.shields.io/badge/Live_REST_API-111827?style=for-the-badge&logo=express&logoColor=white" alt="Live Backend API" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express_5-000000?style=flat-square&logo=express&logoColor=white" alt="Express 5" />
    <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Stripe-635BFF?style=flat-square&logo=stripe&logoColor=white" alt="Stripe" />
    <img src="https://img.shields.io/badge/Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white" alt="Cloudinary" />
  </p>

  <p>
    <a href="#-live-deployments">Live Demo</a> &bull;
    <a href="#-key-features">Features</a> &bull;
    <a href="#-architecture">Architecture</a> &bull;
    <a href="#-tech-stack">Tech Stack</a> &bull;
    <a href="#-getting-started">Getting Started</a> &bull;
    <a href="#-api-reference">API Reference</a>
  </p>
</div>

---

## 🖼️ Preview

<div align="center">
  <img src="https://github.com/user-attachments/assets/19f121ff-614e-4205-a9f0-d9f3b86d9430" alt="MedixGo Patient Portal Preview" width="100%" />
</div>

---

## 🌐 Live Deployments

| Application | Description | Live URL | Local Dev Port |
| :--- | :--- | :--- | :---: |
| **Patient Portal** (`frontend/`) | Browse specialists, book slots, pay online & manage visits | [medixgo.vercel.app](https://medixgo.vercel.app/) | `5173` |
| **Admin & Doctor Panel** (`admin/`) | Dual-role dashboard for clinic admins & doctors | [medixgo-admin.vercel.app](https://medixgo-admin.vercel.app/) | `5174` |
| **Backend API** (`backend/`) | Express + MongoDB REST API powering both apps | [doctor-appointment-booking-system-sandy.vercel.app](https://doctor-appointment-booking-system-sandy.vercel.app/) | `4000` |

---

## ✨ Key Features

<table>
  <tr>
    <td valign="top" width="33%">
      <h3>🧑‍⚕️ Patient Portal</h3>
      <ul>
        <li>Discover doctors & filter by medical speciality</li>
        <li>Inspect real-time date & time slot availability</li>
        <li>Book, view, and cancel appointments anytime</li>
        <li>Pay consultation fees securely via <strong>Stripe</strong></li>
        <li>Manage personal profile & upload profile photo</li>
        <li>Fully responsive UI across desktop & mobile</li>
      </ul>
    </td>
    <td valign="top" width="33%">
      <h3>🩺 Doctor Dashboard</h3>
      <ul>
        <li>Dedicated JWT-authenticated doctor login</li>
        <li>Track total earnings, patients & appointments</li>
        <li>Mark appointments as completed or cancelled</li>
        <li>Update consultation fees, clinic address & bio</li>
        <li>Toggle real-time booking availability status</li>
      </ul>
    </td>
    <td valign="top" width="33%">
      <h3>🛡️ Admin Panel</h3>
      <ul>
        <li>Protected administrator authentication</li>
        <li>Onboard new doctors with Cloudinary photos</li>
        <li>Monitor platform-wide KPIs & recent bookings</li>
        <li>Manage all doctors & toggle availability</li>
        <li>Oversee & cancel any scheduled appointment</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🏗️ Architecture

```mermaid
flowchart LR
    P["🧑‍⚕️ Patient Portal\n(React + Vite)\nmedixgo.vercel.app"]
    A["🛡️ Admin & Doctor Panel\n(React + Vite)\nmedixgo-admin.vercel.app"]
    API["⚡ Backend REST API\n(Node.js + Express 5)\nVercel Serverless"]
    DB[("🍃 MongoDB Atlas\nUsers, Doctors & Appointments")]
    CLD["☁️ Cloudinary\nProfile & Doctor Images"]
    STR["💳 Stripe\nOnline Payments"]

    P -- "HTTPS / Axios + JWT" --> API
    A -- "HTTPS / Axios + JWT" --> API
    API --> DB
    API --> CLD
    API --> STR
```

---

## 💻 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend & Admin** | React 19, Vite, Tailwind CSS, React Router, Axios, React Toastify |
| **Backend** | Node.js, Express 5, JSON Web Token (JWT), Bcrypt, Multer, Validator |
| **Database** | MongoDB Atlas, Mongoose |
| **Cloud & Payments** | Cloudinary (Image CDN), Stripe (Payment Gateway) |
| **Hosting** | Vercel (Frontend, Admin & Backend) |

---

## 📂 Project Structure

```text
Doctor-Appointment-Booking-System/
├── frontend/                   # Patient-facing React + Vite application
│   ├── public/                 # Favicons & web manifest
│   ├── src/
│   │   ├── assets/             # Logos, doctor images & icons
│   │   ├── components/         # Reusable UI components (Navbar, Footer, etc.)
│   │   ├── context/            # AppContext (API URL, auth & doctors state)
│   │   └── pages/              # Home, Doctors, Appointment, MyAppointments, MyProfile, Login
│   ├── .env.example            # Frontend environment variable template
│   └── vercel.json             # SPA rewrite rules for Vercel
│
├── admin/                      # Admin & Doctor Portal (React + Vite)
│   ├── public/                 # Favicons & web manifest
│   ├── src/
│   │   ├── context/            # AdminContext & DoctorContext
│   │   └── pages/
│   │       ├── Admin/          # Dashboard, AddDoctor, DoctorsList, AllAppointments
│   │       └── Doctor/         # DoctorDashboard, DoctorAppointments, DoctorProfile
│   ├── .env.example            # Admin environment variable template
│   └── vercel.json             # SPA rewrite rules for Vercel
│
├── backend/                    # Express REST API server
│   ├── config/                 # MongoDB & Cloudinary configuration
│   ├── controllers/            # Business logic (admin, doctor, user)
│   ├── middleware/             # JWT auth guards & Multer upload handler
│   ├── models/                 # Mongoose schemas (User, Doctor, Appointment)
│   ├── routes/                 # /api/admin, /api/doctor, /api/user
│   ├── .env.example            # Backend environment variable template
│   └── server.js               # Express entry point
│
└── README.md
```

---

## 🛠️ Getting Started

### Prerequisites

- **Node.js** `v18+` (recommended `v20+`)
- **MongoDB** (Atlas cluster or local instance)
- **Cloudinary** account (for doctor & patient image uploads)
- **Stripe** account (for online appointment payments)

### 1. Clone the Repository

```bash
git clone https://github.com/widushan/Doctor-Appointment-Booking-System.git
cd Doctor-Appointment-Booking-System
```

### 2. Configure Environment Variables

Copy each `.env.example` file to `.env` inside `backend/`, `frontend/`, and `admin/`, then fill in your own credentials.

<details>
<summary><strong>📄 View Environment Variable Templates</strong></summary>

**`backend/.env`**
```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string

CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password

JWT_SECRET=your_jwt_secret
CURRENCY=LKR

STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
```

**`frontend/.env`**
```env
VITE_BACKEND_URL=http://localhost:4000
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
```

**`admin/.env`**
```env
VITE_BACKEND_URL=http://localhost:4000
```

</details>

### 3. Run All Three Services Locally

Open **three separate terminals** from the project root:

```bash
# Terminal 1 — Backend API (http://localhost:4000)
cd backend
npm install
npm run server
```

```bash
# Terminal 2 — Patient Portal (http://localhost:5173)
cd frontend
npm install
npm run dev
```

```bash
# Terminal 3 — Admin & Doctor Panel (http://localhost:5174)
cd admin
npm install
npm run dev
```

---

## 📡 API Reference

<details>
<summary><strong>👤 User / Patient Routes (<code>/api/user</code>)</strong></summary>

| Method | Endpoint | Auth | Description |
| :---: | :--- | :---: | :--- |
| `POST` | `/api/user/register` | Public | Register a new patient account |
| `POST` | `/api/user/login` | Public | Authenticate patient & return JWT |
| `GET` | `/api/user/get-profile` | User JWT | Fetch logged-in patient profile |
| `POST` | `/api/user/update-profile` | User JWT | Update profile details & avatar image |
| `POST` | `/api/user/book-appointment` | User JWT | Book an available doctor slot |
| `GET` | `/api/user/appointments` | User JWT | List all appointments for the patient |
| `POST` | `/api/user/cancel-appointment` | User JWT | Cancel a scheduled appointment |
| `POST` | `/api/user/appointment-payment` | User JWT | Create a Stripe payment session |
| `POST` | `/api/user/verify-payment` | User JWT | Verify Stripe payment completion |

</details>

<details>
<summary><strong>🩺 Doctor Routes (<code>/api/doctor</code>)</strong></summary>

| Method | Endpoint | Auth | Description |
| :---: | :--- | :---: | :--- |
| `GET` | `/api/doctor/list` | Public | Retrieve all doctors for patient browsing |
| `POST` | `/api/doctor/login` | Public | Authenticate doctor & return JWT |
| `GET` | `/api/doctor/dashboard` | Doctor JWT | Get earnings, patient & booking stats |
| `GET` | `/api/doctor/appointments` | Doctor JWT | Fetch doctor's appointments |
| `POST` | `/api/doctor/appointment-complete` | Doctor JWT | Mark an appointment as completed |
| `POST` | `/api/doctor/appointment-cancel` | Doctor JWT | Cancel an appointment |
| `GET` | `/api/doctor/profile` | Doctor JWT | Get doctor profile data |
| `POST` | `/api/doctor/update-profile` | Doctor JWT | Update fees, address & availability |

</details>

<details>
<summary><strong>🛡️ Admin Routes (<code>/api/admin</code>)</strong></summary>

| Method | Endpoint | Auth | Description |
| :---: | :--- | :---: | :--- |
| `POST` | `/api/admin/login` | Public | Authenticate admin & return JWT |
| `GET` | `/api/admin/dashboard` | Admin JWT | Retrieve platform overview metrics |
| `POST` | `/api/admin/add-doctor` | Admin JWT | Add a new doctor with image upload |
| `POST` | `/api/admin/all-doctors` | Admin JWT | List all registered doctors |
| `POST` | `/api/admin/change-availability` | Admin JWT | Toggle a doctor's availability |
| `POST` | `/api/admin/appointments` | Admin JWT | View all system appointments |
| `POST` | `/api/admin/cancel-appointment` | Admin JWT | Cancel an appointment |

</details>

---

## 🤝 Contributing

Contributions, issues, and feature requests are always welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m "Add amazing feature"`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the **MIT License**.

<div align="center">
  <br />
  <sub>Built with ❤️ by <a href="https://github.com/widushan">Pasindu Widushan</a> &bull; If you like <strong>MedixGo</strong>, consider giving the repo a ⭐!</sub>
</div>
