const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/authDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Routes
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});