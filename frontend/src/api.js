
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// Fetch all leads
export const getLeads = () => {
    return API.get("/leads");
};

// Add a new lead
export const addLead = (leadData) => {
    return API.post("/leads", leadData);
};

// Update lead status
export const updateLeadStatus = (id, status) => {
    return API.patch(`/leads/${id}/status`, { status });
};

export default API;
