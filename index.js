const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

app.get('/api/pokemon/:name', async (req, res) => {
    try {
        const pokemonName = req.params.name.toLowerCase();

        const response = await fetch('https://pokeapi.co/api/v2/pokemon/' + pokemonName);

        if (!response.ok) {
            return res.status(404).json({ error: 'Pokemon not found' });
        }

        const pokemonData = await response.json();

        res.json(pokemonData);

    } catch (error) {
        res.status(500).json({ error: 'Unable to get Pokemon information' });
    }
});

app.listen(port, () => {
    console.log(`Pokemon Explorer is running on port: ${port}`);
});
