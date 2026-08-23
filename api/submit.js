/**
 * Server-side Form Validation & Google Sheets Proxy
 * Vercel Serverless Function
 */

// Rate limiting store (in production, use Redis)
const rateLimitStore = new Map();

// Rate limit configuration
const RATE_LIMIT = {
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 5,       // 5 requests per window
};

// Google Sheets endpoint
const SHEET_URL = process.env.GOOGLE_SHEET_URL || 'https://script.google.com/macros/s/AKfycbwMfmjguD5X0W_zwTOTQ9m0IA-2Z0NW1XntJaLJtvd3Ecpn55fx84hc1QZsTgUuGAjPYA/exec';

// Validation rules
const VALIDATION_RULES = {
    fullName: { required: true, minLength: 2, maxLength: 100, pattern: /^[a-zA-Z\s'-]+$/ },
    email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, maxLength: 254 },
    phoneNumber: { required: true, pattern: /^[\+]?[\d\s\-\(\)]{10,20}$/, maxLength: 20 },
    college: { required: true, minLength: 2, maxLength: 200 },
    department: { required: true, minLength: 2, maxLength: 100 },
    yearOfStudy: { required: true, minLength: 1, maxLength: 50 },
    cityState: { required: true, minLength: 2, maxLength: 200 },
    linkedinProfile: { required: true, pattern: /^https?:\/\/(www\.)?linkedin\.com\/.+$/i, maxLength: 500 },
    resumeLink: { required: true, pattern: /^https?:\/\/.+$/i, maxLength: 500 },
    mentorMotivation: { required: true, minLength: 50, maxLength: 2000 },
    leadershipExperience: { required: true, minLength: 50, maxLength: 3000 },
    eventOrganization: { required: true, minLength: 50, maxLength: 2000 },
    problemSolving: { required: true, minLength: 50, maxLength: 3000 },
    deadlineManagement: { required: true, minLength: 30, maxLength: 2000 },
    leadershipQualities: { required: true, minLength: 50, maxLength: 2000 },
    leadershipFailure: { required: true, minLength: 50, maxLength: 3000 },
    selectionReason: { required: true, minLength: 50, maxLength: 2000 },
    mentorBeginners: { required: true, minLength: 50, maxLength: 2000 },
    conflictResolution: { required: true, minLength: 50, maxLength: 2000 },
    teamMotivation: { required: true, minLength: 50, maxLength: 2000 },
    inactiveMember: { required: true, minLength: 50, maxLength: 2000 },
    communicationStyle: { required: true, minLength: 30, maxLength: 2000 },
    organizationStrategy: { required: true, minLength: 50, maxLength: 2000 },
    innovationStrategy: { required: true, minLength: 50, maxLength: 2000 },
    eventImprovements: { required: true, minLength: 50, maxLength: 2000 },
    additionalInformation: { required: false, maxLength: 2000 },
    eventAvailability: { required: true, enum: ['Yes', 'No'] },
    mentorSupport: { required: true, enum: ['Yes', 'No'] },
    agreeResponsibilities: { required: true, type: 'boolean' },
    agreeSelection: { required: true, type: 'boolean' },
};

/**
 * Get client IP address
 */
function getClientIP(req) {
    const forwarded = req.headers['x-forwarded-for'];
    if (forwarded) {
        return forwarded.split(',')[0].trim();
    }
    return req.headers['x-real-ip'] || 'unknown';
}

/**
 * Check rate limit
 */
function checkRateLimit(ip) {
    const now = Date.now();
    const windowStart = now - RATE_LIMIT.windowMs;

    if (!rateLimitStore.has(ip)) {
        rateLimitStore.set(ip, []);
    }

    const requests = rateLimitStore.get(ip).filter(timestamp => timestamp > windowStart);
    rateLimitStore.set(ip, requests);

    if (requests.length >= RATE_LIMIT.maxRequests) {
        return false;
    }

    requests.push(now);
    return true;
}

/**
 * Sanitize string input
 */
function sanitizeString(str) {
    if (typeof str !== 'string') return '';
    return str
        .replace(/[<>]/g, '') // Remove potential HTML tags
        .replace(/javascript:/gi, '') // Remove javascript: protocol
        .replace(/on\w+=/gi, '') // Remove event handlers
        .trim()
        .substring(0, 5000); // Limit length
}

/**
 * Validate a single field
 */
function validateField(fieldName, value, rules) {
    if (!rules) return { valid: true };

    // Check required
    if (rules.required && (value === undefined || value === null || value === '')) {
        return { valid: false, error: `${fieldName} is required` };
    }

    // Skip further validation if not required and empty
    if (!rules.required && (value === undefined || value === null || value === '')) {
        return { valid: true };
    }

    // Type check for booleans
    if (rules.type === 'boolean' && typeof value !== 'boolean') {
        return { valid: false, error: `${fieldName} must be a boolean` };
    }

    // Enum check
    if (rules.enum && !rules.enum.includes(value)) {
        return { valid: false, error: `${fieldName} must be one of: ${rules.enum.join(', ')}` };
    }

    // String validations
    if (typeof value === 'string') {
        if (rules.minLength && value.length < rules.minLength) {
            return { valid: false, error: `${fieldName} must be at least ${rules.minLength} characters` };
        }
        if (rules.maxLength && value.length > rules.maxLength) {
            return { valid: false, error: `${fieldName} must be less than ${rules.maxLength} characters` };
        }
        if (rules.pattern && !rules.pattern.test(value)) {
            return { valid: false, error: `${fieldName} format is invalid` };
        }
    }

    return { valid: true };
}

/**
 * Validate all form data
 */
function validateFormData(data) {
    const errors = [];

    for (const [fieldName, rules] of Object.entries(VALIDATION_RULES)) {
        const value = data[fieldName];
        const result = validateField(fieldName, value, rules);

        if (!result.valid) {
            errors.push(result.error);
        }
    }

    return {
        valid: errors.length === 0,
        errors: errors,
    };
}

/**
 * Check for suspicious content
 */
function detectSuspiciousContent(data) {
    const suspiciousPatterns = [
        /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
        /javascript:/gi,
        /on\w+\s*=/gi,
        /data:text\/html/gi,
        /vbscript:/gi,
        /expression\(/gi,
        /<iframe/gi,
        /<object/gi,
        /<embed/gi,
        /<applet/gi,
    ];

    const suspiciousFields = [];

    for (const [key, value] of Object.entries(data)) {
        if (typeof value === 'string') {
            for (const pattern of suspiciousPatterns) {
                if (pattern.test(value)) {
                    suspiciousFields.push(key);
                    break;
                }
            }
        }
    }

    return {
        suspicious: suspiciousFields.length > 0,
        fields: suspiciousFields,
    };
}

/**
 * Main API handler
 */
module.exports = async (req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');

    // Handle preflight
    if (req.method === 'OPTIONS') {
        return res.status(200).json({ message: 'OK' });
    }

    // Only allow POST
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    // Get client IP for rate limiting
    const clientIP = getClientIP(req);

    // Check rate limit
    if (!checkRateLimit(clientIP)) {
        return res.status(429).json({
            error: 'Too many requests. Please try again later.',
            retryAfter: Math.ceil(RATE_LIMIT.windowMs / 1000),
        });
    }

    try {
        // Parse body
        const data = req.body;

        // Check if body exists
        if (!data || typeof data !== 'object') {
            return res.status(400).json({ error: 'Invalid request body' });
        }

        // Sanitize all string inputs
        const sanitizedData = {};
        for (const [key, value] of Object.entries(data)) {
            if (typeof value === 'string') {
                sanitizedData[key] = sanitizeString(value);
            } else {
                sanitizedData[key] = value;
            }
        }

        // Detect suspicious content
        const suspiciousCheck = detectSuspiciousContent(sanitizedData);
        if (suspiciousCheck.suspicious) {
            console.warn(`Suspicious content detected from IP ${clientIP}:`, suspiciousCheck.fields);
            return res.status(400).json({
                error: 'Invalid content detected in form submission',
            });
        }

        // Validate form data
        const validation = validateFormData(sanitizedData);
        if (!validation.valid) {
            return res.status(400).json({
                error: 'Validation failed',
                details: validation.errors,
            });
        }

        // Generate server-side timestamp
        sanitizedData.submittedAt = new Date().toISOString();
        sanitizedData.submittedIP = clientIP;

        // Forward to Google Sheets
        const response = await fetch(SHEET_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify(sanitizedData),
        });

        // Return success (no-cors always returns opaque response)
        return res.status(200).json({
            success: true,
            message: 'Application submitted successfully',
        });

    } catch (error) {
        console.error('Submission error:', error);
        return res.status(500).json({
            error: 'Internal server error. Please try again later.',
        });
    }
};
