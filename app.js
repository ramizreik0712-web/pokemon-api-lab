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

function getPokemonNames(pokemons) {
    return pokemons.map(pokemon => pokemon.name);
}

const mapNamesBtn = document.getElementById("mapNamesBtn");

mapNamesBtn.addEventListener("click", function () {
    const names = getPokemonNames(pokemons);

    document.getElementById("arrayResults").textContent =
        names.join(", ");
});

function filterByAttack(pokemons) {
    return pokemons.filter(pokemon => pokemon.attack > 60);
}

const filterAttackBtn = document.getElementById("filterAttackBtn");

filterAttackBtn.addEventListener("click", function () {
    const filtered = filterByAttack(pokemons);

    document.getElementById("arrayResults").textContent =
        "Found " + filtered.length + " Pokemon";

    displayPokemonTable(filtered);

    renderPokemons(filtered);
});

function filterFirePokemons(pokemons) {
    return pokemons.filter(pokemon => pokemon.types.includes("fire"));
}

const filterFireBtn = document.getElementById("filterFireBtn");

filterFireBtn.addEventListener("click", function () {
    const filtered = filterFirePokemons(pokemons);

    document.getElementById("arrayResults").textContent =
        "Found " + filtered.length + " Pokemon";

    displayPokemonTable(filtered);

    renderPokemons(filtered);
});

function findPokemonById(pokemons, id) {
    return pokemons.find(pokemon => pokemon.id === id);
}


const findIdInput = document.getElementById("findIdInput");
const findIdBtn = document.getElementById("findIdBtn");

findIdBtn.addEventListener("click", function () {
    const id = Number(findIdInput.value);

    const pokemon = findPokemonById(pokemons, id);

    if (pokemon) {
        document.getElementById("arrayResults").textContent =
            "Found: " + pokemon.name;

        displayPokemonTable([pokemon]);
        renderPokemons([pokemon]);
    } else {
        document.getElementById("arrayResults").textContent =
            "Pokemon not found.";

        displayPokemonTable([]);
        renderPokemons([]);
    }
});

function sortByName(pokemons) {
    return [...pokemons].sort(
        (a, b) => a.name.localeCompare(b.name)
    );
}

function sortByAttack(pokemons) {
    return [...pokemons].sort(
        (a, b) => b.attack - a.attack
    );
}

const sortNameBtn = document.getElementById("sortNameBtn");
const sortAttackBtn = document.getElementById("sortAttackBtn");

sortNameBtn.addEventListener("click", function () {
    const sorted = sortByName(pokemons);

    document.getElementById("arrayResults").textContent =
        "Sorted by name";

    displayPokemonTable(sorted);
    renderPokemons(sorted);
});

sortAttackBtn.addEventListener("click", function () {
    const sorted = sortByAttack(pokemons);

    document.getElementById("arrayResults").textContent =
        "Sorted by attack";

    displayPokemonTable(sorted);
    renderPokemons(sorted);
});

function getAverageHP(pokemons) {
    if (pokemons.length === 0) {
        return 0;
    }

    const totalHP = pokemons.reduce(
        (total, pokemon) => total + pokemon.hp, 0
    );

    return totalHP / pokemons.length;
}

const averageHPBtn = document.getElementById("averageHPBtn");

averageHPBtn.addEventListener("click", function () {
    const average = getAverageHP(pokemons);

    document.getElementById("arrayResults").textContent =
        "Average HP: " + average.toFixed(2);
});

function getTotalAttack(pokemons) {
    return pokemons.reduce(
        (total, pokemon) => total + pokemon.attack, 0
    );
}

const totalAttackBtn = document.getElementById("totalAttackBtn");

totalAttackBtn.addEventListener("click", function () {
    const total = getTotalAttack(pokemons);

    document.getElementById("arrayResults").textContent =
        "Total Attack: " + total;
});

function getMaxAttackPokemon(pokemons) {
    if (pokemons.length === 0) {
        return null;
    }

    return pokemons.reduce((max, pokemon) => {
        if (pokemon.attack > max.attack) {
            return pokemon;
        }

        return max;
    }, pokemons[0]);
}

const maxAttackBtn = document.getElementById("maxAttackBtn");

maxAttackBtn.addEventListener("click", function () {
    const pokemon = getMaxAttackPokemon(pokemons);

    if (pokemon) {
        document.getElementById("arrayResults").textContent =
            "Highest Attack: " + pokemon.name + " (" + pokemon.attack + ")";
    } else {
        document.getElementById("arrayResults").textContent =
            "No Pokemon found.";
    }
});

function hasHighHP(pokemons) {
    return pokemons.some(pokemon => pokemon.hp > 100);
}
const highHPBtn = document.getElementById("highHPBtn");

highHPBtn.addEventListener("click", function () {
    const result = hasHighHP(pokemons);

    document.getElementById("arrayResults").textContent =
        "Any Pokemon with HP > 100? " + result;
});

function allHavePositiveHP(pokemons) {
    return pokemons.every(pokemon => pokemon.hp > 0);
}

const positiveHPBtn = document.getElementById("positiveHPBtn");

positiveHPBtn.addEventListener("click", function () {
    const result = allHavePositiveHP(pokemons);

    document.getElementById("arrayResults").textContent =
        "All Pokemon have positive HP? " + result;
});

function getUniqueTypes(pokemons) {
    const types = new Set();

    pokemons.forEach(pokemon => {
        pokemon.types.forEach(type => {
            types.add(type);
        });
    });

    return [...types];
}

const uniqueTypesBtn = document.getElementById("uniqueTypesBtn");

uniqueTypesBtn.addEventListener("click", function () {
    const types = getUniqueTypes(pokemons);

    document.getElementById("arrayResults").textContent =
        "Unique Types: " + types.join(", ");
});