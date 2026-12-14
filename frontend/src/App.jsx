
import React, { useState, useEffect, useCallback } from "react";
import {
    getLeads,
    addLead,
    updateLeadStatus
} from "./api";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import LeadForm from "./components/LeadForm";
import LeadTable from "./components/LeadTable";
import LeadDetails from "./components/LeadDetails";

import "./App.css";

function App() {
    // Current active page
    const [activePage, setActivePage] = useState("Dashboard");

    // Store all leads
    const [leads, setLeads] = useState([]);

    // Store selected lead for details
    const [selectedLead, setSelectedLead] = useState(null);

    // Loading and error states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch leads from backend
    const fetchLeads = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getLeads();

            // Supports either an array or { leads: [...] }
            const fetchedLeads = Array.isArray(response.data)
                ? response.data
                : response.data.leads || [];

            setLeads(fetchedLeads);

        } catch (err) {
            console.error("Error fetching leads:", err);
            setError("Unable to load leads. Please check your backend connection.");
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch leads when application starts
    useEffect(() => {
        fetchLeads();
    }, [fetchLeads]);

    // Add a new lead
    const handleLeadAdded = async (formData) => {
        try {
            const response = await addLead(formData);

            const newLead = response.data.lead || response.data;

            // Add new lead to existing list
            setLeads((prevLeads) => [newLead, ...prevLeads]);

            // Navigate to Lead Management
            setActivePage("Lead Management");

        } catch (err) {
            console.error("Error adding lead:", err);
            throw new Error(
                err.response?.data?.message || "Failed to add lead."
            );
        }
    };

    // Update lead status
    const handleStatusChange = async (id, newStatus) => {
        try {
            const response = await updateLeadStatus(id, newStatus);

            const updatedLead = response.data.lead || response.data;

            setLeads((prevLeads) =>
                prevLeads.map((lead) =>
                    lead._id === id
                        ? { ...lead, ...updatedLead, status: newStatus }
                        : lead
                )
            );

            // Keep details panel updated if open
            setSelectedLead((prevLead) =>
                prevLead && prevLead._id === id
                    ? { ...prevLead, ...updatedLead, status: newStatus }
                    : prevLead
            );

        } catch (err) {
            console.error("Error updating status:", err);
            alert(
                err.response?.data?.message ||
                "Unable to update lead status."
            );
        }
    };

    // Display selected page
    const renderPage = () => {
        if (loading) {
            return <div className="loading">Loading leads...</div>;
        }

        if (activePage === "Dashboard") {
            return <Dashboard leads={leads} />;
        }

        if (activePage === "Add Lead") {
            return <LeadForm onLeadAdded={handleLeadAdded} />;
        }

        if (activePage === "Lead Management") {
            return (
                <LeadTable
                    leads={leads}
                    onStatusChange={handleStatusChange}
                    onView={setSelectedLead}
                />
            );
        }

        return <Dashboard leads={leads} />;
    };

    return (
        <div className="app">
            <Navbar
                activePage={activePage}
                setActivePage={setActivePage}
            />

            <main className="main-content">
                {error && (
                    <div className="error-message">
                        {error}
                        <button onClick={fetchLeads}>Retry</button>
                    </div>
                )}

                {renderPage()}
            </main>

            {/* Lead Details Popup */}
            {selectedLead && (
                <LeadDetails
                    lead={selectedLead}
                    onClose={() => setSelectedLead(null)}
                />
            )}
        </div>
    );
}

export default App;
