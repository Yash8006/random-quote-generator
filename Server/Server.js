const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
app.use(cors());

app.get('/quote', async (req, res) => {
    try {
        const response = await fetch('https://random-quote-generator2.p.rapidapi.com/randomQuote', {
            method: 'GET',
            headers: {
                'X-RapidAPI-Key': process.env.RAPIDAPI_KEY || 'YOUR_RAPIDAPI_KEY_HERE',
                'X-RapidAPI-Host': 'random-quote-generator2.p.rapidapi.com'
            }
        });

        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Error fetching quote:', error);
        res.status(500).json({ error: 'Failed to fetch quote' });
    }
});

app.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
});
