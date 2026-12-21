const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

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

app.get('/api/favorites', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('favorites')
            .select('*');

        if (error) {
            return res.status(500).json({ error: error.message });
        }

        res.json(data);

    } catch (error) {
        res.status(500).json({ error: 'Unable to get favorites' });
    }
});

app.post('/api/favorites', async (req, res) => {
    try {
        const { pokemon_id, pokemon_name, pokemon_image } = req.body;

        const { data, error } = await supabase
            .from('favorites')
            .insert([
                {
                    pokemon_id: pokemon_id,
                    pokemon_name: pokemon_name,
                    pokemon_image: pokemon_image
                }
            ]);

        if (error) {
            return res.status(500).json({ error: error.message });
        }

        res.json({ message: 'Pokemon saved to favorites!' });

    } catch (error) {
        res.status(500).json({ error: 'Unable to save favorite' });
    }
});

app.listen(port, () => {
    console.log(`Pokemon Explorer is running on port: ${port}`);
});
