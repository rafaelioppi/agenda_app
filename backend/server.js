import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import appointmentRoutes from './routes/appointments.js';
import './db.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/appointments', appointmentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
