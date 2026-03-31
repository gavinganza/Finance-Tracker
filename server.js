const express = require('express');
const path = require('path');
const os = require('os');
const https = require('https');
const fs = require('fs');

const app = express();
const PORT = 3000;


app.use(express.static(path.join(__dirname, 'public')));


const RAPID_API_KEY = "a955871fa0msh4d899d762199563p1be6fbjsn76e041149896";


const sendFormattedData = (res, rawData, source) => {
    try {
        const parsedData = typeof rawData === 'string' ? JSON.parse(rawData) : rawData;
        const coins = parsedData.data.coins;

        const formattedData = coins.map(coin => ({
            name: coin.name,
            symbol: coin.symbol,
            price: Number(parseFloat(coin.price).toFixed(2)),
            change: coin.change + '%',
            marketCap: '$' + (parseFloat(coin.marketCap) / 1000000000).toFixed(2) + 'B'
        }));

        res.json({
            status: "success",
            source: source,
            server: os.hostname(),
            data: formattedData
        });
    } catch (e) {
        console.error("Format Error:", e);
        res.status(500).json({ error: "Data formatting error" });
    }
};


const serveFallback = (res) => {
    fs.readFile(path.join(__dirname, 'prices.json'), 'utf8', (err, fileData) => {
        if (err) return res.status(500).json({ error: "All data sources failed" });
        sendFormattedData(res, fileData, "local_fallback");
    });
};

app.get('/api/finance', (req, res) => {
    const options = {
        hostname: 'coinranking1.p.rapidapi.com',
        path: '/coins?limit=15',
        method: 'GET',
        headers: {
            'x-rapidapi-key': RAPID_API_KEY,
            'x-rapidapi-host': 'coinranking1.p.rapidapi.com'
        }
    };

    const request = https.request(options, (apiRes) => {
        let data = '';
        apiRes.on('data', (chunk) => { data += chunk; });
        apiRes.on('end', () => {
            if (apiRes.statusCode === 200) {
                sendFormattedData(res, data, "live_rapidapi");
            } else {
                console.error(`API returned status: ${apiRes.statusCode}`);
                serveFallback(res);
            }
        });
    });

    request.on('error', (err) => {
        console.error("API Connection Error:", err.message);
        serveFallback(res);
    });
    request.end();
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});