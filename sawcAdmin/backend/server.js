require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/admin', require('./routes/AdminRoutes'));
app.use('/api/volunteers', require('./routes/VolunteerRoutes'));
app.use('/api/ngos', require('./routes/NGORoutes'));
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => {
  res.send('SAWC Backend Running 🚀');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
