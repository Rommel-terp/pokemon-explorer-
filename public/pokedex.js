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
        </div>

         <div class="pokemon-chart">
            <h3>Base Stats</h3> 
                <canvas id="pokemonChart"></canvas>
            </div>
            </div>
        `;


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