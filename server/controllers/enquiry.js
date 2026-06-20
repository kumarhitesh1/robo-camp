const Enquiry = require('../models/Enquiry');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9\s-]{7,15}$/;

const createEnquiry = async (req, res) => {
  const { name, email, phone, workshop } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and phone are required',
    });
  }

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address',
    });
  }

  if (!PHONE_REGEX.test(phone)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid phone number',
    });
  }

  try {
    const enquiry = await Enquiry.create({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      workshop,
    });

    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: enquiry,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Something went wrong while saving your enquiry',
    });
  }
};

module.exports = { createEnquiry };