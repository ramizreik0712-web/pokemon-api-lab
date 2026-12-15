let pokemons = [];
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
        .then(data => {
            displayPokemon(data);

            const pokemon = normalizePokemon(data);

            console.log("Raw Data:", data);
            console.log("Normalized Data:", pokemon);
            const jsonString = JSON.stringify(pokemon);
            const parsedPokemon = JSON.parse(jsonString);

            console.log("JSON String:", jsonString);
            console.log("Parsed Object:", parsedPokemon);

            console.log("Keys:", Object.keys(pokemon));
            console.log("Values:", Object.values(pokemon));

            console.log(typeof pokemon);
            console.log(typeof jsonString);
            console.log(typeof parsedPokemon);
            document.getElementById("rawJson").textContent =
                JSON.stringify(data, null, 2);

            document.getElementById("normalizedJson").textContent =
                JSON.stringify(pokemon, null, 2);
        })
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

function normalizePokemon(data) {
    return {
        id: data.id,
        name: data.name,
        types: data.types.map(t => t.type.name),
        hp: data.stats[0].base_stat,
        attack: data.stats[1].base_stat,
        defense: data.stats[2].base_stat,
        speed: data.stats[5].base_stat,
        image: data.sprites.front_default
    };
}

function fetchPokemonList() {
    return fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to load Pokemon list");
            }

            return response.json();
        });
}

const loadAllBtn = document.getElementById("loadAllBtn");

loadAllBtn.addEventListener("click", function () {
    fetchPokemonList()
        .then(data => {
            const promises = data.results.map(pokemon => {
                return fetch(pokemon.url)
                    .then(response => {
                        if (!response.ok) {
                            throw new Error("Failed to load Pokemon");
                        }

                        return response.json();
                    });
            });

            return Promise.all(promises);
        })
        .then(data => {
            pokemons = data.map(pokemon => normalizePokemon(pokemon));

            console.table(pokemons);

            displayPokemonTable(pokemons);
            renderPokemons(pokemons);

        })
        .catch(error => {
            console.error(error.message);
        });
});

function displayPokemonTable(pokemons) {
    const results = document.getElementById("results");

    let html = `
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Image</th>
                    <th>Types</th>
                    <th>HP</th>
                    <th>Attack</th>
                    <th>Defense</th>
                    <th>Speed</th>
                </tr>
            </thead>
            <tbody>
    `;

    pokemons.forEach(pokemon => {
        html += `
            <tr>
                <td>${pokemon.id}</td>
                <td>${pokemon.name}</td>
                <td><img src="${pokemon.image}" alt="${pokemon.name}"></td>
                <td>${pokemon.types.join(", ")}</td>
                <td>${pokemon.hp}</td>
                <td>${pokemon.attack}</td>
                <td>${pokemon.defense}</td>
                <td>${pokemon.speed}</td>
            </tr>
        `;
    });

    html += "</tbody></table>";

    results.innerHTML = html;
}

function renderPokemons(pokemons) {
    const gallery = document.getElementById("pokemonGallery");

    gallery.innerHTML = "";
    if (pokemons.length === 0) {
        gallery.textContent = "No Pokemon found.";
        return;
    }

    pokemons.forEach(pokemon => {
        const card = document.createElement("div");

        card.classList.add("pokemon-card");

        card.innerHTML = `
            <img src="${pokemon.image}" alt="${pokemon.name}">
            <h3>${pokemon.name}</h3>
            <p>ID: ${pokemon.id}</p>
            <p>Types: ${pokemon.types.join(", ")}</p>
            <p>HP: ${pokemon.hp}</p>
            <p>Attack: ${pokemon.attack}</p>
        `;

        gallery.appendChild(card);
    });
}