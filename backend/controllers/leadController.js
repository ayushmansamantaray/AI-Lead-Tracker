const mongoose = require("mongoose");
const Lead = require("../models/Lead");
const analyzeLead = require("../services/aiService");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9\s-]{10,15}$/;

// POST: Create a new lead
const createLead = async (req, res) => {
    try {
        const { name, source, requirement } = req.body;
        const contact = (req.body.contact || "").trim();

        if (!name || !contact || !source || !requirement) {
            return res.status(400).json({
                message: "Please provide all required lead details."
            });
        }

        let contactType;
        if (EMAIL_REGEX.test(contact)) {
            contactType = "email";
        } else if (PHONE_REGEX.test(contact)) {
            contactType = "phone";
        } else {
            return res.status(400).json({
                message: "Enter a valid email address or phone number."
            });
        }

        const aiResult = await analyzeLead({
            name,
            contact,
            source,
            requirement
        });

        const newLead = await Lead.create({
            name,
            contact: contactType === "email" ? contact.toLowerCase() : contact,
            contactType,
            source,
            requirement,
            priority: aiResult.priority,
            category: aiResult.category,
            followUpMessage: aiResult.followUpMessage,
            aiGenerated: aiResult.aiGenerated,
            status: "New"
        });

        return res.status(201).json({
            message: "Lead created and analyzed successfully!",
            lead: newLead
        });

    } catch (error) {
        console.error("Create Lead Error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: Object.values(error.errors)
                    .map((e) => e.message)
                    .join(", ")
            });
        }

        return res.status(500).json({
            message: "Failed to create lead."
        });
    }
};

// GET: Fetch all leads
const getLeads = async (req, res) => {
    try {
        const leads = await Lead.find().sort({ createdAt: -1 });

        return res.status(200).json({
            count: leads.length,
            leads
        });

    } catch (error) {
        console.error("Get Leads Error:", error);

        return res.status(500).json({
            message: "Failed to fetch leads."
        });
    }
};

// PATCH: Update lead status
const updateLeadStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "New",
            "Contacted",
            "Interested",
            "Converted",
            "Lost"
        ];

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid lead ID."
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid lead status."
            });
        }

        const updatedLead = await Lead.findByIdAndUpdate(
            id,
            { status },
            { new: true, runValidators: true }
        );

        if (!updatedLead) {
            return res.status(404).json({
                message: "Lead not found."
            });
        }

        return res.status(200).json({
            message: "Lead status updated successfully!",
            lead: updatedLead
        });

    } catch (error) {
        console.error("Update Lead Status Error:", error);

        return res.status(500).json({
            message: "Failed to update lead status."
        });
    }
};

module.exports = {
    createLead,
    getLeads,
    updateLeadStatus,
};