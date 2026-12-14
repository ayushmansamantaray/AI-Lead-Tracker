const express = require("express");
const router = express.Router();

const {
    createLead,
    getLeads,
    updateLeadStatus,
} = require("../controllers/leadController");

// Get all leads
router.get("/", getLeads);

// Add a new lead
router.post("/", createLead);

// Update lead status
router.patch("/:id/status", updateLeadStatus);


module.exports = router;