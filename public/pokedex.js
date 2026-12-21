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

        document.getElementById('pokemonResults').innerHTML = `
            <h2>${pokemon.name.toUpperCase()}</h2>
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" width="200">
            <p>Pokemon Number: ${pokemon.id}</p>
            <p>Height: ${pokemon.height}</p>
            <p>Weight: ${pokemon.weight}</p>
        `;

    } catch (error) {
        document.getElementById('pokemonResults').innerHTML = '<p>Something went wrong. Please try again.</p>';
    }
});