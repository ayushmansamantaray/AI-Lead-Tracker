import React, { useState } from "react";

const STATUSES = ["New", "Contacted", "Interested", "Converted", "Lost"];
const SOURCES = ["Instagram", "WhatsApp", "Website", "Walk-in", "Referral"];

function LeadTable({ leads, onStatusChange, onView }) {
    const [expandedId, setExpandedId] = useState(null);
    const [copiedId, setCopiedId] = useState(null);

    // Filters
    const [statusFilter, setStatusFilter] = useState("All");
    const [sourceFilter, setSourceFilter] = useState("All");
    const [search, setSearch] = useState("");

    const getId = (lead) => lead._id || lead.id;

    const shorten = (text = "", max = 45) =>
        text.length > max ? text.slice(0, max) + "…" : text;

    const handleCopy = async (lead) => {
        try {
            await navigator.clipboard.writeText(lead.followUpMessage || "");
            setCopiedId(getId(lead));
            setTimeout(() => setCopiedId(null), 1500);
        } catch (err) {
            console.error("Copy failed:", err);
        }
    };

    const query = search.trim().toLowerCase();

    const visibleLeads = leads.filter((lead) => {
        const matchesStatus =
            statusFilter === "All" || (lead.status || "New") === statusFilter;

        const matchesSource =
            sourceFilter === "All" || lead.source === sourceFilter;

        const matchesSearch =
            !query ||
            [lead.name, lead.contact, lead.requirement]
                .join(" ")
                .toLowerCase()
                .includes(query);

        return matchesStatus && matchesSource && matchesSearch;
    });

    const clearFilters = () => {
        setStatusFilter("All");
        setSourceFilter("All");
        setSearch("");
    };

    const filtersActive =
        statusFilter !== "All" || sourceFilter !== "All" || query;

    return (
        <div className="lead-table-container">

            <h1>Lead Management</h1>
            <p>Manage and track all customer enquiries.</p>

            <div className="filter-bar">
                <input
                    type="text"
                    placeholder="Search name, contact or requirement..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All statuses</option>
                    {STATUSES.map((s) => (
                        <option key={s}>{s}</option>
                    ))}
                </select>

                <select
                    value={sourceFilter}
                    onChange={(e) => setSourceFilter(e.target.value)}
                >
                    <option value="All">All sources</option>
                    {SOURCES.map((s) => (
                        <option key={s}>{s}</option>
                    ))}
                </select>

                {filtersActive && (
                    <button onClick={clearFilters}>Clear</button>
                )}

                <span className="filter-count">
                    Showing {visibleLeads.length} of {leads.length}
                </span>
            </div>

            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Source</th>
                            <th>Requirement</th>
                            <th>Priority</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {visibleLeads.length === 0 ? (
                            <tr>
                                <td colSpan="8">
                                    {leads.length === 0
                                        ? "No leads available."
                                        : "No leads match your filters."}
                                </td>
                            </tr>
                        ) : (
                            visibleLeads.map((lead) => {
                                const id = getId(lead);
                                const isOpen = expandedId === id;

                                return (
                                    <React.Fragment key={id}>
                                        <tr>
                                            <td>{lead.name}</td>
                                            <td>{lead.contact}</td>
                                            <td>{lead.source}</td>

                                            <td title={lead.requirement}>
                                                {shorten(lead.requirement)}
                                            </td>

                                            <td>
                                                <span className={`priority ${lead.priority?.toLowerCase() || "pending"}`}>
                                                    {lead.priority || "Pending"}
                                                </span>
                                            </td>

                                            <td>{lead.category || "Pending"}</td>

                                            <td>
                                                <select
                                                    value={lead.status || "New"}
                                                    onChange={(e) =>
                                                        onStatusChange(id, e.target.value)
                                                    }
                                                >
                                                    {STATUSES.map((s) => (
                                                        <option key={s}>{s}</option>
                                                    ))}
                                                </select>
                                            </td>

                                            <td className="action-cell">
                                                <button onClick={() => onView(lead)}>
                                                    View
                                                </button>
                                                <button
                                                    className="msg-btn"
                                                    onClick={() => setExpandedId(isOpen ? null : id)}
                                                >
                                                    {isOpen ? "Hide" : "Message"}
                                                </button>
                                            </td>
                                        </tr>

                                        {isOpen && (
                                            <tr className="followup-row">
                                                <td colSpan="8">
                                                    <div className="followup-box">
                                                        <strong>WhatsApp follow-up</strong>
                                                        <p>
                                                            {lead.followUpMessage || "No message generated yet."}
                                                        </p>
                                                        {lead.followUpMessage && (
                                                            <button onClick={() => handleCopy(lead)}>
                                                                {copiedId === id ? "Copied ✓" : "Copy message"}
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </React.Fragment>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default LeadTable;