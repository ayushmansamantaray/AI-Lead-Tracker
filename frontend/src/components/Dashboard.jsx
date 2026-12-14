import React from "react";

const STATUSES = ["New", "Contacted", "Interested", "Converted", "Lost"];

function Dashboard({ leads }) {
    const total = leads.length;

    const countPriority = (p) =>
        leads.filter((lead) => lead.priority === p).length;

    const hot = countPriority("Hot");
    const warm = countPriority("Warm");
    const cold = countPriority("Cold");
    const pending = total - hot - warm - cold;

    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <p>Overview of your customer enquiries</p>

            <div className="stats-container">

                <div className="stat-card">
                    <h3>Total Leads</h3>
                    <h1>{total}</h1>
                </div>

                <div className="stat-card hot">
                    <h3>Hot Leads</h3>
                    <h1>{hot}</h1>
                </div>

                <div className="stat-card warm">
                    <h3>Warm Leads</h3>
                    <h1>{warm}</h1>
                </div>

                <div className="stat-card cold">
                    <h3>Cold Leads</h3>
                    <h1>{cold}</h1>
                </div>

                {pending > 0 && (
                    <div className="stat-card">
                        <h3>AI Pending</h3>
                        <h1>{pending}</h1>
                    </div>
                )}

            </div>

            <div className="status-section">
                <h2>Lead Status Overview</h2>

                <div className="status-container">
                    {STATUSES.map((status) => {
                        const count = leads.filter(
                            (lead) => (lead.status || "New") === status
                        ).length;

                        return (
                            <div className="status-card" key={status}>
                                <h3>{status}</h3>
                                <h2>{count}</h2>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;