function fetchPokemon(nameOrId) {
    return fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Pokemon not found");
            }

            return response.json();
        });
}

const pokemonInput = document.getElementById("pokemonInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function () {
    const nameOrId = pokemonInput.value.trim().toLowerCase();

    fetchPokemon(nameOrId)
        .then(data => displayPokemon(data))
        .catch(error => {
            document.getElementById("pokemonDetails").textContent =
                error.message;
        });
});

function displayPokemon(data) {
    const details = document.getElementById("pokemonDetails");

    details.innerHTML = `
        <h3>${data.name}</h3>
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <p>ID: ${data.id}</p>
        <p>Type: ${data.types.map(t => t.type.name).join(", ")}</p>
        <p>HP: ${data.stats[0].base_stat}</p>
        <p>Attack: ${data.stats[1].base_stat}</p>
        <p>Defense: ${data.stats[2].base_stat}</p>
        <p>Speed: ${data.stats[5].base_stat}</p>
    `;
}