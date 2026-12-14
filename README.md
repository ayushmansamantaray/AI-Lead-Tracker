# AI Lead Tracker

An AI-powered lead management system built using the MERN stack and Google Gemini API. It helps small businesses manage customer enquiries, understand lead requirements, identify potential customers, and generate personalized WhatsApp follow-up messages.

## Features

### 1. Lead Management
- Add new leads with customer name, contact details, lead source, and requirement.
- Validate contact details using email or phone number.
- Store lead information in MongoDB Atlas.
- View all saved leads in a structured table.

### 2. AI-Powered Lead Analysis
When a lead is added, Google Gemini analyses the customer's requirement and generates:

- **Lead Priority:** Hot, Warm, or Cold.
- **Lead Category:** Individual, Corporate, Partnership, or Other.
- **Personalized Follow-up Message:** A 2–3 line WhatsApp message based on the customer's name and requirement.

The AI-generated results are saved with the lead and displayed in the application.

If AI analysis fails, the application still saves the lead with a safe default response.

### 3. Lead Status Management
Manage the progress of each lead using the following statuses:

- New
- Contacted
- Interested
- Converted
- Lost

Lead status can be updated directly from the lead list.

### 4. Dashboard
The dashboard provides an overview of lead activity, including:

- Total number of leads.
- Hot, Warm, and Cold lead counts.
- Number of leads in each status.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| Google Gemini API | AI-powered lead analysis |
| Axios | Frontend API communication |
| CSS | Application styling |

## Project Structure

```text
AI-Lead-Tracker/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── leadController.js
│   ├── models/
│   │   └── Lead.js
│   ├── routes/
│   │   └── leadRoutes.js
│   ├── services/
│   │   └── aiService.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── LeadForm.jsx
│   │   │   ├── LeadTable.jsx
│   │   │   └── LeadDetails.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Setup and Run Locally

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ayushmansamantaray/AI-Lead-Tracker.git
cd AI-Lead-Tracker
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_configured_gemini_model
```

Replace the placeholder values with your actual MongoDB connection string, Gemini API key, and configured model.

Start the backend:

```bash
npm run dev
```

### 3. Configure the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

The backend runs on port 5000, and the frontend communicates with it through the API.

## Application Workflow

1. Enter the customer's name, contact details, source, and requirement.
2. Submit the lead through the form.
3. The backend stores the lead in MongoDB.
4. Google Gemini analyses the customer's requirement.
5. The AI generates the lead priority, category, and personalized follow-up message.
6. The generated results are saved and displayed in the application.
7. Update the lead status as the customer progresses.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/leads` | Retrieve all leads |
| POST | `/api/leads` | Add a new lead |
| PATCH | `/api/leads/:id` | Update a lead's status |

## AI Tools Used

- **Google Gemini API:** Used to analyse customer requirements, classify leads, and generate personalized WhatsApp follow-up messages.
- **ChatGPT:** Used for development guidance, understanding implementation issues, debugging assistance, and documentation support.

## Test Data

The application was tested using five fictional leads with different requirements and sources, including:

- A corporate customer enquiring about a monthly plan for a team.
- A customer asking about pricing.
- An individual looking for a personalized plan.
- A walk-in customer who may be interested later.
- A gym owner interested in a business partnership.

These test cases helped verify the AI classification and follow-up message generation for different types of enquiries.

## Time Spent

Approximately **9.5 hours**, including project setup, frontend and backend development, MongoDB integration, Gemini AI integration, testing, debugging, and GitHub documentation.

## Future Improvements

- User authentication and role-based access.
- Search, filtering, and sorting of leads.
- Lead activity history and reminders.
- Manual editing of AI-generated messages.
- Email and WhatsApp integration.
- Deployment to a cloud hosting platform.

## Author

Developed as part of the Coding Ninja Trainee Practical Assessment.

**GitHub:** [Ayushman Samantaray](https://github.com/ayushmansamantaray)