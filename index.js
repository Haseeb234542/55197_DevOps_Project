const express = require('express');
const os = require('os');

const app = express();
const PORT = 3000;

let visitorCount = 0;

app.get('/', (req, res) => {
    visitorCount++;
    const timestamp = new Date().toLocaleString();
    const containerId = os.hostname(); 

    res.send(`
        <html>
        <body style="font-family: Arial; text-align: center; margin-top: 50px;">
            <h2>Node.js DevOps Project</h2>
            <p><b>Timestamp:</b> ${timestamp}</p>
            <p><b>Container ID:</b> ${containerId}</p>
            <p><b>Visitor Count:</b> ${visitorCount}</p>
        </body>
        </html>
    `);
});

// Health endpoint for your scaling/health demo later
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP' });
});

app.listen(PORT, () => {
    console.log(`App running on http://localhost:${PORT}`);
});