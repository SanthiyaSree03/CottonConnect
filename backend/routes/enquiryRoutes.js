const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Enquiry = require("../models/Enquiry");
const verifyToken = require("../middleware/authMiddleware");

router.post("/", async (req, res) => {
  try {
    const { name, company, email, phone, product, quantity, message } =
      req.body;

    if (!name || !email || !phone || !product || !quantity) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const newEnquiry = new Enquiry({
      name,
      company,
      email,
      phone,
      product,
      quantity,
      message,
    });

    await newEnquiry.save();

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully!",
      enquiry: newEnquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to submit enquiry",
      error: error.message,
    });
  }
});
// Get all enquiries
router.get("/", verifyToken, async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      enquiries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch enquiries",
      error: error.message,
    });
  }
});
// Update enquiry status
router.patch("/:id/status", verifyToken, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["Pending", "Contacted", "Completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry status",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry ID",
      });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    );

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry status updated successfully",
      enquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update enquiry status",
    });
  }
});
module.exports = router;
