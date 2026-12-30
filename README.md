# Web Programming Work in Class 1

Educational React application with six screens: Login, Dashboard, Sum, Calculator,
Pokémon API and Form. The project uses React state for navigation, plain CSS
for the responsive layout, and the public [PokéAPI](https://pokeapi.co/) for
the Pokémon data.

## Features

| Screen | What it does |
|--------|--------------|
| Login | Validates the demo credentials and opens the dashboard. Shows messages for empty fields and incorrect credentials. |
| Dashboard | Opens each exercise and shows how many you visited in the current session. |
| Sum | Adds two numbers, including integers, decimals, negative numbers and zero. Uses `step="any"` and rejects empty, invalid or non-finite values. |
| Calculator | Performs addition, subtraction, multiplication and division. Includes `C`, `DEL`, `00` and the decimal point. Division by zero and non-finite results show `Error`, and any number key recovers. |
| API | Loads the first 30 Pokémon, searches them by name or number, and opens a details modal with artwork, types, height, weight, abilities, base stats and evolution branches. |
| Form | Collects name, email, gender, country, interests, comments and terms acceptance. Validates the fields, supports Clear and shows a simulated success message. |

Use Dashboard to return from an exercise. Log out ends the demo session.

## Technologies and verified versions

| Technology | Version |
|------------|---------|
| React | 19.3.1 |
| React DOM | 19.3.1 |
| Vite | 8.4.0 |
| `@vitejs/plugin-react` | 6.3.0 |
| oxlint | 1.95.0 |
| Node.js | 24.22.0 |
| npm | 11.19.1 |

The versions above were checked with `npm ls --depth=0`, `node --version` and
`npm --version` in the environment used for this update. The project uses
JavaScript (JSX) and basic CSS. It does not use TypeScript, React Router,
Redux, Axios, Tailwind, Bootstrap or any other CSS framework.

## Requirements

- Node.js and npm compatible with Vite 8.
- A modern browser with support for the HTML `<dialog>` element.
- Internet access for the API screen. The other screens work offline.

## Installation and execution

Install the dependencies from the lock file:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the URL shown in the terminal, normally
`http://localhost:5173`.

`npm install` also works when the lock file needs to be created or updated.

## Available npm scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates the production build in `dist/`. |
| `npm run lint` | Checks the source code with oxlint. |
| `npm run preview` | Serves the production build locally. |

## Demo credentials

- Username: `admin`
- Password: `1234`

The credentials are validated only in the browser. They are not sent to a
server or stored.

## Final directory structure

```text
index.html
package.json
package-lock.json
vite.config.js
public/
  favicon.svg
src/
  main.jsx
  App.jsx
  App.css
  components/
    Icon.jsx
    Login/
      Login.jsx
      Login.css
    Menu/
      Menu.jsx
      Menu.css
    Sum/
      Sum.jsx
      Sum.css
    Calculator/
      Calculator.jsx
      Calculator.css
    Api/
      Api.jsx
      Api.css
      PokemonCard.jsx
      PokemonModal.jsx
      TypeList.jsx
    Form/
      Form.jsx
      Form.css
  services/
    pokemonService.js
  utils/
    pokemonUtils.js
```

## Component responsibilities

| File | Responsibility |
|------|----------------|
| `src/main.jsx` | Mounts the React application and imports the global styles. |
| `src/App.jsx` | Keeps the active screen in React state and handles navigation, visited exercises and logout. |
| `src/App.css` | Global reset and base styles shared by every screen. |
| `Login/Login.jsx` | Login form, validation and demo credential check. |
| `Menu/Menu.jsx` | Dashboard cards and session progress. |
| `Sum/Sum.jsx` | Sum form, validation and result calculation. |
| `Calculator/Calculator.jsx` | Calculator state, operations and error recovery. |
| `Api/Api.jsx` | Loads the Pokémon list, filters it and controls the selected Pokémon. |
| `Api/PokemonCard.jsx` | One card in the Pokémon grid. |
| `Api/PokemonModal.jsx` | Details dialog, species data, stats and evolution branches. |
| `Api/TypeList.jsx` | Colored labels for Pokémon types. |
| `Form/Form.jsx` | Controlled inputs, live preview, validation and simulated submission. |
| `services/pokemonService.js` | PokéAPI requests, request caching and the 30-Pokémon limit. |
| `utils/pokemonUtils.js` | Image, name, number, measurement and evolution formatting helpers. |

## Navigation

Navigation is based on React state in `App.jsx`; there is no router. The
possible screens are `login`, `menu`, `sum`, `calculator`, `api` and `form`.
The dashboard calls `onNavigate` when you open an exercise. The shared header
provides logout and each exercise has a Dashboard button. Reloading returns
to Login and clears the visit count.

## PokéAPI endpoints and data flow

The API screen uses these public endpoints:

1. `GET https://pokeapi.co/api/v2/pokemon?limit=30` returns the first 30
   Pokémon names and detail URLs.
2. `GET <pokemon detail URL>` is requested for each of those 30 Pokémon. The
   card uses the id, name, artwork, types, height and weight.
3. `GET https://pokeapi.co/api/v2/pokemon-species/{id}/` is requested when a
   card is opened. The modal uses the English flavor text and the evolution
   chain URL.
4. `GET https://pokeapi.co/api/v2/evolution-chain/{id}/` returns the evolution
   tree. The modal converts it into complete paths so branched families keep
   the correct parent for every evolution.

Artwork is resolved in this order: official artwork from the Pokémon detail
response, the default sprite, then the official artwork URL built from the
Pokémon id. If a description or evolution chain is missing, the modal shows a
clear fallback message instead of failing.

The modal tracks loading and error states, ignores responses after it is
closed, and can be closed with the `×` button, the Close button, the Escape key
or a click on the backdrop.

## Search behavior

Search is limited to the first 30 Pokémon loaded by the API screen. It works
locally on the loaded data, without extra requests. The user can search by
name (case-insensitive) or by number; `25`, `025` and `#025` all find Pikachu.
If nothing matches, the screen shows a message.

The search input updates immediately. A 350 ms debounce delays filtering until
typing pauses. The effect clears the previous timer on each change and on
unmount. Clearing the input restores all cards immediately.

The service caches promises by URL for the lifetime of the page. This shares
in-flight requests across React Strict Mode effects and reuses results when
revisiting the explorer. Failed requests are removed so they can be retried.

## Pokémon details modal and evolutions

The modal shows the Pokémon artwork, id, name, types, description, height,
weight, abilities and six base stats. The evolution section renders one row per
complete evolution path. For example, a branched family shows separate paths
such as `Eevee → Vaporeon` and `Eevee → Jolteon`. A Pokémon with no evolution
shows a message, and a missing evolution chain shows that the data is not
available.

## Responsive design

The dark theme uses shared CSS variables, Flexbox and Grid. The profile preview
sits alongside the form on desktop and above it on smaller screens. The number
inputs stack on phones, the calculator keeps four columns and the explorer
uses a compact two-column layout on phones.

## Form validation

- Name is required after trimming spaces.
- Email must match a simple `text@text.text` pattern.
- The terms and conditions checkbox is required.
- Name and email show errors on blur. Submit focuses the first invalid field.
- The live preview reflects edits immediately. Comments are limited to 200 characters.
- After submission, Edit profile preserves your entries and Start over clears them.
- Clear resets every field, error and the success message.
- Submit is simulated in the browser. No data is sent to a server.

## Visual design

The login artwork is a static React atom made from ASCII characters in
`Login/ReactAtom.jsx`. The HTML `pre` element preserves spaces and line breaks.
A monospace font aligns the orbits, and a CSS gradient colors the text.
The dashboard uses a code symbol and the profile preview uses initials.

## Team

Universidad Central del Ecuador · Web Programming

José Cuadro · David Lemache · Darwin Topanta

## Team responsibilities

The table keeps the responsibilities documented in the original project and
updates the file paths to the final structure.

| Member | Files |
|--------|-------|
| Member 1 | `src/main.jsx`, `src/App.jsx`, `src/App.css`, `src/components/Login/`, `src/components/Menu/`, Vite setup |
| Member 2 | `src/components/Sum/`, `src/components/Calculator/` |
| Member 3 | `src/components/Api/`, `src/components/Form/`, `src/services/pokemonService.js`, `src/utils/pokemonUtils.js` |

## Known limitations

- The API screen loads only the first 30 Pokémon. Search does not query the
  complete PokéAPI catalog.
- The application needs internet access for Pokémon data and artwork.
- Login and the form are local simulations. There is no backend, database or
  persistent storage.
- JavaScript numbers have limited precision above `2^53 - 1`. Very large Sum
  or Calculator results can be rounded, and results outside the finite range
  show an error.
- Reloading the page returns to Login because navigation is state-based.
- The repository does not include an automated test suite; verification is
  performed manually and with browser automation.

## PokéAPI attribution

Pokémon data and artwork are provided by [PokéAPI](https://pokeapi.co/).
Pokémon and Pokémon character names are trademarks of Nintendo, Creatures Inc.
and GAME FREAK Inc. This project is educational and is not affiliated with or
endorsed by those companies.
