import React, { useState } from "react";

function LeadDetails({ lead, onClose }) {
    const [copied, setCopied] = useState(false);

    if (!lead) return null;

    const message = lead.followUpMessage || "";

    const copyMessage = async () => {
        try {
            await navigator.clipboard.writeText(message);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch (error) {
            console.error("Copy failed:", error);
        }
    };

    return (
        <div className="details-container">

            <div className="details-header">
                <h2>Lead Details</h2>

                <button onClick={onClose}>
                    Close
                </button>
            </div>

            <div className="details-content">

                <h3>Customer Information</h3>

                <p><strong>Name:</strong> {lead.name}</p>
                <p>
                    <strong>Contact{lead.contactType ? ` (${lead.contactType})` : ""}:</strong>{" "}
                    {lead.contact}
                </p>
                <p><strong>Source:</strong> {lead.source}</p>
                <p><strong>Requirement:</strong> {lead.requirement}</p>
                {lead.createdAt && (
                    <p>
                        <strong>Added:</strong>{" "}
                        {new Date(lead.createdAt).toLocaleString()}
                    </p>
                )}

                <hr />

                <h3>AI Analysis</h3>

                <p>
                    <strong>Priority:</strong>{" "}
                    <span className={`priority ${lead.priority?.toLowerCase() || "pending"}`}>
                        {lead.priority || "Pending"}
                    </span>
                </p>

                <p>
                    <strong>Category:</strong>{" "}
                    {lead.category || "Pending"}
                </p>

                <p>
                    <strong>Status:</strong> {lead.status || "New"}
                </p>

                <hr />

                <h3>AI Follow-up Message (WhatsApp)</h3>

                <div className="message-box">
                    {message || "AI message not available yet."}
                </div>

                <button
                    onClick={copyMessage}
                    disabled={!message}
                >
                    {copied ? "Copied ✓" : "Copy WhatsApp Message"}
                </button>

            </div>
        </div>
    );
}

export default LeadDetails;