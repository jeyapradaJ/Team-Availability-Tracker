
const express = require("express");
const router = express.Router();
const TeamMember = require("../models/TeamMember");

// Get all team members
router.get("/", async (req, res) => {
    try {
        const members = await TeamMember.find();
        res.json(members);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update team member availability
router.put("/:id", async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Available", "Busy", "Away"].includes(status)) {
            return res.status(400).json({
                message: "Invalid availability status"
            });
        }

        const member = await TeamMember.findOneAndUpdate(
            { id: Number(req.params.id) },
            { status },
            { new: true, runValidators: true }
        );

        if (!member) {
            return res.status(404).json({
                message: "Team member not found"
            });
        }

        res.json(member);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

