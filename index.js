const express = require('express');
const cors = require('cors');
require('dotenv').config();
const schoolRoutes = require('./routes/schoolRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', schoolRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.send('School Management API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
