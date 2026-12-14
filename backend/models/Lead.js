const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
    {
        // Lead's personal details
        name: {
            type: String,
            required: true,
            trim: true
        },

        contact: {
            type: String,
            required: true,
            trim: true
        },

        // "email" or "phone", set by the controller
        contactType: {
            type: String,
            enum: ["email", "phone"]
        },

        // Where the lead came from
        source: {
            type: String,
            required: true,
            enum: [
                "Instagram",
                "WhatsApp",
                "Website",
                "Walk-in",
                "Referral"
            ]
        },

        // Customer's requirement
        requirement: {
            type: String,
            required: true,
            trim: true
        },

        // AI-generated priority
        priority: {
            type: String,
            enum: ["Hot", "Warm", "Cold"],
            default: "Warm"
        },

        // AI-generated customer category
        category: {
            type: String,
            enum: [
                "Individual",
                "Corporate",
                "Partnership",
                "Other"
            ],
            default: "Individual"
        },

        // AI-generated WhatsApp follow-up
        followUpMessage: {
            type: String,
            default: ""
        },

        // true = real AI output, false = fallback used because the AI call failed
        aiGenerated: {
            type: Boolean,
            default: false
        },

        // Lead management status
        status: {
            type: String,
            enum: [
                "New",
                "Contacted",
                "Interested",
                "Converted",
                "Lost"
            ],
            default: "New"
        }
    },
    {
        timestamps: true
    }
);

const Lead = mongoose.model("Lead", leadSchema);

module.exports = Lead;