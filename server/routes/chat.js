import express from 'express';
import { specialists } from '../data/specialists.js';

const router = express.Router();

router.post('/', (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    const lowerMsg = message.toLowerCase();
    let response = "I can help you find the right specialist. Please describe your symptoms.";
    let specialty = null;

    // Simple keyword matching for symptoms
    if (lowerMsg.includes('headache') || lowerMsg.includes('dizzy') || lowerMsg.includes('migraine')) {
        specialty = "Neurologist";
        response = "Based on your symptoms (headache/dizziness), I recommend seeing a Neurologist.";
    } else if (lowerMsg.includes('heart') || lowerMsg.includes('chest') || lowerMsg.includes('palpitation')) {
        specialty = "Cardiologist";
        response = "Chest pain can be serious. Please visit the Emergency Department or see a Cardiologist immediately.";
    } else if (lowerMsg.includes('bone') || lowerMsg.includes('joint') || lowerMsg.includes('fracture') || lowerMsg.includes('knee')) {
        specialty = "Orthopedist";
        response = "For bone and joint issues, an Orthopedist is the best choice.";
    } else if (lowerMsg.includes('fever') || lowerMsg.includes('flu') || lowerMsg.includes('cough') || lowerMsg.includes('cold')) {
        specialty = "General Physician";
        response = "A General Physician can help with fever and common illnesses.";
    }

    // Find matching doctors
    let recommendedDoctors = [];
    if (specialty) {
        recommendedDoctors = specialists.filter(doc => doc.specialty === specialty);

        if (recommendedDoctors.length > 0) {
            const docNames = recommendedDoctors.map(d => `${d.name} (Available: ${d.availability.join(', ')})`).join('\n- ');
            response += `\n\nHere are some recommended specialists:\n- ${docNames}`;
        } else {
            response += `\n\nUnfortunately, no ${specialty} is currently available.`;
        }
    }

    res.json({ response, specialty, doctors: recommendedDoctors });
});

export default router;
