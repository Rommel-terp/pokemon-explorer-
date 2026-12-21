let pokemonChart = null;

const searchButton = document.getElementById('searchButton');

searchButton.addEventListener('click', async () => {
    const pokemonName = document.getElementById('pokemonSearch').value.toLowerCase();

    if (pokemonName === '') {
        alert('Please enter a Pokemon name or number.');
        return;
    }

    try {
        const response = await fetch('/api/pokemon/' + pokemonName);

        if (!response.ok) {
            document.getElementById('pokemonResults').innerHTML = '<p>Pokemon not found. Try another name or number.</p>';
            return;
        }

        const pokemon = await response.json();


        const pokemonTypes = pokemon.types.map(type => type.type.name).join(', ');

        const pokemonAbilities = pokemon.abilities.map(ability => ability.ability.name).join(', ');

        const pokemonStats = pokemon.stats.map(stat => {
    return `<p>${stat.stat.name}: ${stat.base_stat}</p>`;
}).join('');

const statLabels = pokemon.stats.map(stat => stat.stat.name);

const statValues = pokemon.stats.map(stat => stat.base_stat);

        document.getElementById('pokemonResults').innerHTML = `
            <h2>${pokemon.name.toUpperCase()}</h2>

            <div class="pokemon-layout">
            <div class="pokemon-info">
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" width="450">
            <p>Pokemon Number: ${pokemon.id}</p>
            <p>Type: ${pokemonTypes}</p>
            <p>Abilities: ${pokemonAbilities}</p>
            <p>Height: ${pokemon.height}</p>
            <p>Weight: ${pokemon.weight}</p>
            <button class="button" id="favoriteButton">Save to Favorites</button>
        </div>

         <div class="pokemon-chart">
            <h3>Base Stats</h3> 
                <canvas id="pokemonChart"></canvas>
            </div>
            </div>
        `;

        document.getElementById('favoriteButton').addEventListener('click', async () => {
    try {
        const response = await fetch('/api/favorites', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                pokemon_id: pokemon.id,
                pokemon_name: pokemon.name,
                pokemon_image: pokemon.sprites.front_default
            })
        });

        if (response.ok) {
            alert('Pokemon saved to favorites!');
        } else {
            alert('Unable to save Pokemon.');
        }

    } catch (error) {
        console.log(error);
        alert('Something went wrong while saving.');
    }
});


                const chartCanvas = document.getElementById('pokemonChart');

        if (pokemonChart) {
            pokemonChart.destroy();
        }

        pokemonChart = new Chart(chartCanvas, {
            type: 'bar',
            data: {
                labels: statLabels,
                datasets: [{
                    label: pokemon.name.toUpperCase() + ' Base Stats',
                    data: statValues
                }]
            },
            options: {
                responsive: true,
                animation: {
                duration: 700,
                easing: 'easeOutQuart'
             },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    
    } catch (error) {
            console.log(error);
        document.getElementById('pokemonResults').innerHTML = '<p>Something went wrong. Please try again.</p>';
    }
});


async function loadFavorites() {
    try {
        const response = await fetch('/api/favorites');
        const favorites = await response.json();

        const favoritesList = document.getElementById('favoritesList');

        if (favorites.length === 0) {
            favoritesList.innerHTML = '<p>No favorites saved yet.</p>';
            return;
        }

        favoritesList.innerHTML = favorites.map(pokemon => `
            <div>
                <img src="${pokemon.pokemon_image}" alt="${pokemon.pokemon_name}" width="120">
                <h3>${pokemon.pokemon_name.toUpperCase()}</h3>
                <p>Pokemon Number: ${pokemon.pokemon_id}</p>
            </div>
        `).join('');

    } catch (error) {
        console.log(error);
    }
}

loadFavorites();


const pokemonMap = L.map('pokemonMap').setView([20, 0], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(pokemonMap);

L.marker([-3.4653, -62.2159]).addTo(pokemonMap)
    .bindPopup('Bulbasaur - Amazon Rainforest');

L.marker([19.8968, -155.5828]).addTo(pokemonMap)
    .bindPopup('Charmander - Hawaii volcanic regions');

L.marker([41.8781, -87.6298]).addTo(pokemonMap)
    .bindPopup('Squirtle - Great Lakes');

L.marker([35.0116, 135.7681]).addTo(pokemonMap)
    .bindPopup('Pikachu - Forests near Kyoto, Japan');

L.marker([60.472, 8.4689]).addTo(pokemonMap)
    .bindPopup('Lapras - Norwegian coastal waters');
