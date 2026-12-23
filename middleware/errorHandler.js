const notFound = (req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
};

const errorHandler = (err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Invalid JSON format' });
    }

    console.error(err.stack);
    const status = err.status || 500;
    res.status(status).json({ error: status < 500 ? err.message : 'Internal server error' });
};

module.exports = { notFound, errorHandler };