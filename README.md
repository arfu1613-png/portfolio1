# Premium Robotics & Automation Engineering Portfolio

A premium, modern, responsive personal portfolio website designed for **Arfath S**, a Robotics & Automation Engineering student, PLC Programmer, and CAD Designer. Built on a production-ready Node.js stack using Express, EJS, and Vanilla CSS with glassmorphic aesthetic patterns.

---

## 🛠️ Tech Stack & Libraries
- **Backend:** Node.js, Express.js (MVC Architecture)
- **Frontend Templates:** EJS (Embedded JavaScript)
- **Styling:** CSS3 variables, gradients, and backdrop filters
- **Animations:** GreenSock Animation Platform (GSAP), ScrollTrigger, HTML5 Canvas
- **Icons:** Lucide Icons (CDN)
- **Form Submissions:** AJAX/Fetch API
- **Form Validations:** `express-validator` middleware
- **Email Delivery:** Nodemailer (SMTP with fallback support)

---

## 💎 Design Highlights
- **Engineering Cyber Theme:** Gridlines, telemetry dots, and a dynamic HTML5 Canvas particle linkage engine modeling mechanical coordinates.
- **Glassmorphism Layout:** Translucent cards with adaptive backdrop blurring (`backdrop-filter: blur(12px)`) and subtle outer borders.
- **Bi-directional Theme:** Dark mode enabled by default with a fluid light mode slide toggle (persisted via `localStorage` to prevent style flash).
- **Responsive Geometry:** Custom fluid breakpoints optimized from mobile (320px) up to 4K desktop layouts.
- **Smooth Navigation:** Fixed sticky navigation bar highlighting active sections dynamically as you scroll.
- **Interactive Forms:** Form fields with custom svg icons and glassmorphic toast notification alerts.

---

## 📂 Project Structure
```text
portfolio/
├── app.js                 # Express Application Entry Point
├── package.json           # Node.js Project Manifest
├── .env                   # Environment Credentials Configurations
├── controllers/
│   └── portfolioController.js   # Main Business Logic & Profile Data
├── routes/
│   └── portfolioRoutes.js       # Main Application Routers
├── views/
│   ├── index.ejs          # Home View Containing Core Sections
│   ├── 404.ejs            # Page Not Found Error Handler
│   ├── 500.ejs            # Internal Server Error Handler
│   └── partials/
│       ├── head.ejs       # Meta, Typography, CSS Links
│       ├── navbar.ejs     # Sticky Header & Theme Slide Toggle
│       ├── footer.ejs     # Copyright, Contacts & Socials
│       └── scripts.ejs    # CDN Scripts & main.js Link
├── public/
│   ├── css/
│   │   └── style.css      # Core Layout & Animations Stylesheet
│   ├── js/
│   │   └── main.js        # DOM Controller, Observer, and Comms API
│   ├── images/
│   │   ├── avatar.jpg     # Generated Engineer Portrait Avatar
│   │   └── dim-dip-project.jpg # Generated Headlight System Graphic
│   └── resume/
│       └── Arfath_S_Resume.txt # Auto-generated fallback resume
└── README.md              # Documentation & Run Instructions
```

---

## ⚙️ Setup & Installation

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v16.0.0 or higher) installed on your system.

### 2. Clone and Install Dependencies
Navigate into the workspace and install packages:
```bash
# In the portfolio root directory:
npm install
```

### 3. Setup Credentials (.env)
A `.env` template file is provided at the root. Configure the port and email credentials:
```properties
PORT=3000
EMAIL_USER=aarfath455@gmail.com
# Use an App Password if using Gmail (https://myaccount.google.com/apppasswords)
EMAIL_PASS=your_email_password_or_app_password
RECEIVER_EMAIL=aarfath455@gmail.com
```
*Note: If default placeholder credentials are left inside the `.env` file, the server will operate in **Simulated SMTP mode**, printing contact form inquiries directly to the server logs while showing a success notification to visitors. This enables seamless local UAT testing without requiring email configuration.*

### 4. Running Locally
Run the start command:
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔒 Security & Performance Features
- **Data Escaping:** Standard HTML entity escaping via `express-validator` to eliminate potential XSS vectors.
- **Input Sanitization:** Email fields normalized and input strings trimmed prior to processing.
- **Asynchronous Execution:** Form data transmitted via AJAX Fetch API preventing screen freeze and heavy server rebuild loops.
- **Lightweight CDNs:** Icons and animations loaded asynchronously via global CDNs (Lucide, GSAP) minimizing main thread load overhead.

---

## 🚀 Deployment Instructions
The project is configured for direct deployment on Vercel, Render, or Railway:
- **Render / Railway:** Set the build command to `npm install` and start command to `npm start`. Set the Environment Variables (`EMAIL_USER`, `EMAIL_PASS`) inside the provider's settings console.
