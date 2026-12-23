const validateProfile = (req, res, next) => {
    const body = req.body || {};
    const required = ['name', 'email', 'title', 'biography'];
    
    const invalid = requiered.filter(
        (field) => typeof body[field] !== 'string' || body[field].trim() === ''
    );

    if (invalid.length > 0) {
        return res.status(400).json({ error: `Missing or invalid fields: ${invalid.join(', ')}` });
    }

    if (!/^\S+@\S+\.\S+$/.test(body.email)) {
        return res.status(400).json({error: 'Invalid email format'});
    }

    next();
};

module.exports = validateProfile;