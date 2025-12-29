require('dotenv').config();
const express = require('express');
const cors = require('cors');
const instagramService = require('./instagram.service');
const proxyController = require('./proxy.controller');
const rateLimiter = require('./rate-limiter.middleware');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(rateLimiter);

// Health check
app.get('/health', (req, res) => res.send({ status: 'ok' }));

// API Routes
app.get('/api/stories/:username', async (req, res) => {
    try {
        const { username } = req.params;
        const stories = await instagramService.getStories(username);
        res.json(stories);
    } catch (error) {
        console.error('Error fetching stories:', error);
        res.status(500).json({ error: error.message || 'Failed to fetch stories' });
    }
});

app.get('/api/proxy', proxyController.proxyMedia);

// Serve static frontend in production
const path = require('path');
const frontendPath = path.join(__dirname, '../../frontend/dist/frontend');
app.use(express.static(frontendPath));

app.get('*', (req, res) => {
    if (req.path.startsWith('/api')) {
        return res.status(404).json({ error: 'API endpoint not found' });
    }
    res.sendFile(path.join(frontendPath, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    // Initialize Instagram login on start
    instagramService.login().catch(console.error);
});
