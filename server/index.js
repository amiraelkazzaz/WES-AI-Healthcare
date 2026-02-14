import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

import chatRoutes from './routes/chat.js';
import appointmentRoutes from './routes/appointments.js';

app.use(cors());
app.use(express.json());

app.use('/api/chat', chatRoutes);
app.use('/api/appointments', appointmentRoutes);

app.get('/', (req, res) => {
  res.send('WES AI Smart Patient Platform API');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});