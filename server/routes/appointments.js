import express from 'express';

const router = express.Router();

// Mock database for appointments
const appointments = [];

router.post('/', (req, res) => {
    const { doctorId, doctorName, time, specialized } = req.body;

    if (!doctorId || !time) {
        return res.status(400).json({ error: 'Doctor and time are required' });
    }

    const newAppointment = {
        id: appointments.length + 1,
        doctorId,
        doctorName,
        time,
        status: 'Confirmed',
        createdAt: new Date()
    };

    appointments.push(newAppointment);

    res.json({
        success: true,
        message: `Appointment confirmed with ${doctorName} at ${time}.`,
        appointment: newAppointment
    });
});

export default router;
