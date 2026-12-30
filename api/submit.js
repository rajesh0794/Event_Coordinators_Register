/**
 * Server-side Form Validation & Google Sheets Proxy
 * Vercel Serverless Function
 */

const SHEET_URL = process.env.GOOGLE_SHEET_URL || 'https://script.google.com/macros/s/AKfycbwMfmjguD5X0W_zwTOTQ9m0IA-2Z0NW1XntJaLJtvd3Ecpn55fx84hc1QZsTgUuGAjPYA/exec';

function sendJSON(res, statusCode, data) {
    res.statusCode = statusCode;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.end(JSON.stringify(data));
}

module.exports = async (req, res) => {
    // Handle preflight
    if (req.method === 'OPTIONS') {
        return sendJSON(res, 200, { message: 'OK' });
    }

    // Only allow POST
    if (req.method !== 'POST') {
        return sendJSON(res, 405, { error: 'Method not allowed' });
    }

    try {
        let data = req.body;

        if (typeof data === 'string') {
            try { data = JSON.parse(data); } catch (e) {
                return sendJSON(res, 400, { error: 'Invalid JSON' });
            }
        }

        if (!data || typeof data !== 'object') {
            return sendJSON(res, 400, { error: 'Invalid request body' });
        }

        const requiredFields = ['fullName', 'email', 'phoneNumber', 'college'];
        for (const field of requiredFields) {
            if (!data[field] || data[field].toString().trim() === '') {
                return sendJSON(res, 400, { error: 'Missing required field: ' + field });
            }
        }

        // Forward to Google Sheets
        const sheetResponse = await fetch(SHEET_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify(data),
        });

        if (!sheetResponse.ok) {
            return sendJSON(res, 502, { error: 'Could not submit application. Please try again.' });
        }

        return sendJSON(res, 200, {
            success: true,
            message: 'Application submitted successfully',
        });

    } catch (error) {
        console.error('Submission error:', error.message);
        return sendJSON(res, 500, {
            error: 'Submission failed. Please try again.',
        });
    }
};
