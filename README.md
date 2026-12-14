# AI Lead Tracker

An AI-powered lead management system built for small businesses. It helps businesses manage customer enquiries from different sources, automatically analyse leads using Google Gemini AI, generate personalised WhatsApp follow-up messages, and track the progress of every lead.

## Features

- **Add Leads:** Add customer name, phone/email, enquiry source, and requirement.
- **MongoDB Storage:** Store lead information in MongoDB Atlas.
- **AI Lead Analysis:** Google Gemini analyses each lead and generates:
  - Priority: Hot, Warm, or Cold.
  - Category: Individual, Corporate, Partnership, or Other.
  - Personalised WhatsApp follow-up message.
- **Lead Management:** View all saved leads and their AI-generated results.
- **Status Tracking:** Update lead status through New, Contacted, Interested, Converted, and Lost.
- **Dashboard:** View total leads and counts by status.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI Integration | Google Gemini API |
| HTTP Client | Axios |
| Development Tools | VS Code, Git, GitHub |

## Project Structure

```text
Coding Ninja/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── App.css
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/ayushmansamantaray/AI-Lead-Tracker.git
cd AI-Lead-Tracker
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Never upload your actual `.env` file or API keys to GitHub.

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## How AI Integration Works

1. The user enters lead information through the React form.
2. The frontend sends the information to the Express backend.
3. The backend sends the lead details and requirement to Google Gemini.
4. Gemini analyses the enquiry and generates priority, category, and a personalised follow-up message.
5. The backend saves the lead and AI-generated results in MongoDB Atlas.
6. The frontend displays the saved lead and its AI analysis.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/leads` | Retrieve all leads |
| POST | `/api/leads` | Create and analyse a lead |
| PATCH | `/api/leads/:id/status` | Update lead status |

## AI Tools Used

- **Google Gemini API:** Used for lead priority classification, category identification, and personalised WhatsApp follow-up generation.
- **ChatGPT:** Used for development guidance, debugging assistance, and documentation support.

## Time Spent

Actual development time: Approximately 9.5 hours, including project setup, frontend and backend development, MongoDB integration, Gemini AI integration, testing, debugging, and GitHub documentation..

## Future Improvements

- User authentication and role-based access.
- Search and filter leads by source, priority, and status.
- Assign leads to team members.
- Email or WhatsApp notifications for hot leads.
- Deploy the application for public access.
- Add analytics to measure lead conversion rates.

## Author

**Ayushman Samantaray**

GitHub: https://github.com/ayushmansamantaray

Project: https://github.com/ayushmansamantaray/AI-Lead-Tracker