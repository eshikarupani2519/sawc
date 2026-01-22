import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
// import adminRoutes from './routes/AdminRoutes.js';
import volunteerRoutes from './routes/VolunteerRoutes.js';
import ngoRoutes from './routes/NGORoutes.js';
dotenv.config();


const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/volunteers', volunteerRoutes);
app.use('/api/ngos', ngoRoutes);
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => {
  res.send('SAWC Backend Running 🚀');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
