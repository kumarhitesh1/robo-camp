const express = require("express");
const { createEnquiry } = require('../controllers/enquiry');

const router = express.Router();

router.post("/enquiry", createEnquiry);

module.exports = router;
