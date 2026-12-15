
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

## Stage 03 - Fetch Single Pokemon

### Implementation

- Created the fetchPokemon(nameOrId) function.
- Used fetch(), then() and catch().
- Checked response.ok before parsing JSON.
- Connected the Search button to the input field.
- Created the displayPokemon(data) function.
- Displayed Pokemon name, ID, image, types and stats.
- Displayed error messages on the page.

### Functions

- fetchPokemon(nameOrId): Fetches Pokemon data
  by name or ID and returns a Promise.

- displayPokemon(data): Displays Pokemon details
  inside the HTML page.

### Tests

- Search by name: pikachu - Passed.
- Search by name: charmander - Passed.
- Search by name: squirtle - Passed.
- Search by ID: 25 - Passed.
- Invalid name: abcxyz - Passed.
- Error message displayed on the page - Passed.

### Problems and Solutions

- Initially, Pokemon data was displayed only in the console.
- Used innerHTML to display the data on the page.
- Error messages were initially displayed in the console.
- Used textContent to display errors to the user.

## Stage 04 - JSON Transformation

### Implementation

- Created the normalizePokemon(data) function.
- Transformed the original data into a smaller object.
- Used map() to extract Pokemon types.
- Displayed raw and normalized JSON using pre elements.
- Added CSS styling and scrolling for JSON output.
- Practiced JSON.stringify() and JSON.parse().
- Practiced Object.keys() and Object.values().

### Functions

- normalizePokemon(data): Returns a new object
  containing only the required Pokemon fields.
- JSON.stringify(): Converts an object to a JSON string.
- JSON.parse(): Converts a JSON string to an object.
- Object.keys(): Returns an array of object keys.
- Object.values(): Returns an array of object values.

### Object vs JSON String

A JavaScript object contains properties and values.
A JSON string is a text representation of data.
JSON strings can be converted back into objects.

### Tests

- Pokemon normalization - Passed.
- Raw JSON display - Passed.
- Normalized JSON display - Passed.
- JSON.stringify() - Passed.
- JSON.parse() - Passed.
- Object.keys() - Passed.
- Object.values() - Passed.

### Problems and Solutions

- The raw JSON output was very long.
- Added a maximum height and scrolling using CSS.


## Stage 05 - Fetch Multiple Pokemon

### Implementation

- Created a global array named pokemons.
- Created the fetchPokemonList() function.
- Connected the Load 20 Pokemon button.
- Used map() to create an array of Promises.
- Used Promise.all() to fetch Pokemon details.
- Normalized all 20 Pokemon.
- Displayed the data using console.table().
- Created an HTML table with Pokemon details.
- Added CSS styling to the table.

### Functions

- fetchPokemonList(): Fetches a list of 20 Pokemon.
- normalizePokemon(data): Converts raw data into
  a smaller object.
- displayPokemonTable(pokemons): Displays Pokemon
  data in an HTML table.

### Promise.all()

Promise.all() waits for all Promises to succeed.
It returns the results in their original order,
regardless of which request finishes first.

If one Promise fails, Promise.all() rejects
and the error is handled by catch().

### Tests

- Fetching 20 Pokemon names and URLs - Passed.
- Fetching full Pokemon details - Passed.
- Normalizing 20 Pokemon - Passed.
- Console table display - Passed.
- HTML table display - Passed.
- Pokemon images display - Passed.
- Table CSS styling - Passed.

### Problems and Solutions

- The first API request returned only names and URLs.
- Used Promise.all() to fetch the full details.

- The HTML table was not styled.
- Added CSS for borders, spacing and colors.

## Stage 05a - Render Pokemon Cards

### Implementation

- Added a Pokemon Gallery section in HTML.
- Created the renderPokemons(pokemons) function.
- Used document.createElement() to create cards.
- Used classList.add() to assign CSS classes.
- Used appendChild() to add cards to the DOM.
- Designed the gallery using CSS Grid.
- Added a message for an empty array.
- Cleared the gallery before each rendering.

### Functions

- renderPokemons(pokemons): Creates and displays
  Pokemon cards dynamically from an array.

### Tests

- Pokemon cards display - Passed.
- Pokemon images and details - Passed.
- Empty array message - Passed.
- Restoring the original gallery - Passed.
- Duplicate prevention - Passed.
- Responsive desktop layout - Passed.
- Responsive mobile layout - Passed.

### Problems and Solutions

- Cards initially appeared without styling.
- Used CSS Grid to organize the cards.

- Repeated rendering could create duplicate cards.
- Cleared the gallery before each rendering.

- An empty array could leave the gallery blank.
- Added a "No Pokemon found" message.


## Stage 06 - Array Exercises

### Implementation

Implemented 12 array operations using JavaScript. Each operation has a separate function and button. The results are displayed on the page.

### Functions

- `getPokemonNames()` - returns Pokemon names using map.
- `filterByAttack()` - filters Pokemon with attack greater than 60.
- `filterFirePokemons()` - finds Fire Pokemon using filter and includes.
- `findPokemonById()` - finds a Pokemon by ID.
- `sortByName()` - sorts Pokemon by name.
- `sortByAttack()` - sorts Pokemon by attack in descending order.
- `getAverageHP()` - calculates average HP using reduce.
- `getTotalAttack()` - calculates total attack using reduce.
- `getMaxAttackPokemon()` - finds the Pokemon with the highest attack.
- `hasHighHP()` - checks if any Pokemon has HP greater than 100.
- `allHavePositiveHP()` - checks if all Pokemon have positive HP.
- `getUniqueTypes()` - returns unique Pokemon types using Set.

### Tests

- Pokemon names: 20 names.
- Attack greater than 60: 9 Pokemon.
- Fire Pokemon: 3 Pokemon.
- Find by ID 6: Charizard.
- Sorting by name and attack: passed.
- Average HP: 55.90.
- Total attack: 1154.
- Highest attack: Beedrill (90).
- HP greater than 100: false.
- All HP positive: true.
- Unique types: grass, poison, fire, flying, water, bug, normal.
- Original array: 20 Pokemon in their original order.
- No JavaScript errors.

### Problems and Solutions

- The sort method changes the original array. I used the spread operator to create a copy before sorting.
- Some Pokemon have multiple types. I used Set to collect unique types without duplicates.
- The table and gallery are updated after filtering and sorting.