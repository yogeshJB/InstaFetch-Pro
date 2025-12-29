const axios = require('axios');

async function proxyMedia(req, res) {
    const { url } = req.query;

    if (!url) {
        return res.status(400).json({ error: 'URL is required' });
    }

    try {
        const response = await axios({
            url: decodeURIComponent(url),
            method: 'GET',
            responseType: 'stream'
        });

        // Copy meaningful headers
        res.set('Content-Type', response.headers['content-type']);
        res.set('Content-Length', response.headers['content-length']);

        response.data.pipe(res);
    } catch (error) {
        console.error('Proxy error:', error.message);
        res.status(500).json({ error: 'Failed to proxy media' });
    }
}

module.exports = {
    proxyMedia
};
