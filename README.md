
# Pokemon API Lab

Web Development Course - Tel-Hai

## Project Description

This project is a preparation lab for working with
Pokemon API, JavaScript, JSON, arrays and browser storage.

The project uses HTML, CSS and JavaScript without frameworks.

## Stage 01 - Project Setup

### Implementation

- Created a local Git repository.
- Created index.html, style.css, app.js, README.md and .gitignore.
- Created the basic HTML structure.
- Added basic CSS styling.
- Connected the JavaScript file.

### Tests

- HTML page loads successfully.
- CSS styles are displayed correctly.
- JavaScript console message is displayed successfully.
- No JavaScript errors in the console.

### Problems and Solutions

- CSS was not displayed initially.
- Saved the files and refreshed the browser.
- The CSS styling was displayed correctly.


## Stage 02 - API Investigation

### Endpoints Tested

- https://pokeapi.co/api/v2/pokemon?limit=20
- https://pokeapi.co/api/v2/pokemon/pikachu
- https://pokeapi.co/api/v2/pokemon/charmander
- https://pokeapi.co/api/v2/type/fire
- https://pokeapi.co/api/v2/ability

### List vs Single Pokemon

The list endpoint returns Pokemon names and URLs.
The single Pokemon endpoint returns detailed information
such as ID, name, images, types, stats and abilities.

### Nested Objects and Arrays

The API returns data in JSON format.
The response contains objects, arrays and nested objects.

Examples of accessing Pokemon data:

- ID: data.id
- Name: data.name
- Image: data.sprites.front_default
- Type: data.types[0].type.name
- HP: data.stats[0].base_stat
- Attack: data.stats[1].base_stat
- Defense: data.stats[2].base_stat
- Speed: data.stats[5].base_stat
- Ability: data.abilities[0].ability.name

### Pagination

- limit: Number of results to request.
- offset: Number of results to skip.

For example, limit=10 and offset=20 returns
results 21 to 30.

### Tests

- Successfully received a list of 20 Pokemon.
- Successfully received Pikachu details.
- Successfully received Charmander details.
- Successfully received Fire type information.
- Successfully received a list of abilities.

### Problems and Solutions

- The Pikachu endpoint was initially blocked.
- Opening the original URL manually solved the problem.