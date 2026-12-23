const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const {notFound, errorHandler} = require('./middleware/errorHandler');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api/profiles', profileRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'Server is running'
    })
});

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});

