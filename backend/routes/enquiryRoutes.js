const express = require("express");
const router = express.Router();

const Enquiry = require("../models/Enquiry");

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

module.exports = router;
