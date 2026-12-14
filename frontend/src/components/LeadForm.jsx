import React, { useState } from "react";

const EMPTY_FORM = {
    name: "",
    contact: "",
    source: "Instagram",
    requirement: ""
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[0-9\s-]{10,15}$/;

function LeadForm({ onLeadAdded }) {

    const [formData, setFormData] = useState(EMPTY_FORM);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError("");
        setSuccess("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const contact = formData.contact.trim();

        if (!formData.name.trim() || !contact || !formData.requirement.trim()) {
            setError("Please fill all fields.");
            return;
        }

        if (!emailRegex.test(contact) && !phoneRegex.test(contact)) {
            setError("Enter a valid email (name@example.com) or phone number (+91 90000 00001).");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            await onLeadAdded({
                ...formData,
                name: formData.name.trim(),
                contact,
                requirement: formData.requirement.trim()
            });

            setFormData(EMPTY_FORM);
            setSuccess("Lead saved and analyzed by AI ✓");

        } catch (err) {
            console.error(err);
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to add lead. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-container">

            <h1>Add New Lead</h1>
            <p>Enter customer enquiry details below.</p>

            <form onSubmit={handleSubmit}>

                <label>Customer Name</label>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter customer name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <label>Phone / Email</label>
                <input
                    type="text"
                    name="contact"
                    placeholder="Enter phone or email"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                />

                <label>Lead Source</label>
                <select
                    name="source"
                    value={formData.source}
                    onChange={handleChange}
                >
                    <option>Instagram</option>
                    <option>WhatsApp</option>
                    <option>Website</option>
                    <option>Walk-in</option>
                    <option>Referral</option>
                </select>

                <label>Customer Requirement</label>
                <textarea
                    name="requirement"
                    placeholder="Describe customer requirements..."
                    value={formData.requirement}
                    onChange={handleChange}
                    rows="5"
                    required
                />

                {error && <p className="form-error">{error}</p>}
                {success && <p className="form-success">{success}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Processing with AI..." : "Save Lead & Analyze"}
                </button>

            </form>
        </div>
    );
}

export default LeadForm;