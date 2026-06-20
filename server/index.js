const dotenv= require('dotenv');
dotenv.config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

const enquiryRoute = require('./routes/enquiry');

app.use('/api', enquiryRoute);

app.get('/', (req, res) => {
  res.json({ success: true, message: 'Kidrove Workshop API is running' });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});