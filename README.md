# Web Programming Work in Class 1

Educational React application with six screens: Login, Menu, Sum, Calculator,
Pokémon API and Form. The project uses React state for navigation, plain CSS
for the responsive layout, and the public [PokéAPI](https://pokeapi.co/) for
the Pokémon data.

## Features

| Screen | What it does |
|--------|--------------|
| Login | Validates the demo credentials and opens the menu. Shows messages for empty fields and incorrect credentials. |
| Menu | Opens Sum, Calculator, API or Form, and includes Logout. |
| Sum | Adds two numbers, including integers, decimals, negative numbers and zero. Uses `step="any"` and rejects empty, invalid or non-finite values. |
| Calculator | Performs addition, subtraction, multiplication and division. Includes `C`, `DEL`, `00` and the decimal point. Division by zero and non-finite results show `Error`, and any number key recovers. |
| API | Loads the first 30 Pokémon, searches them by name or number, and opens a details modal with artwork, types, height, weight, abilities, base stats and evolution branches. |
| Form | Collects name, email, gender, country, interests, comments and terms acceptance. Validates the fields, supports Clear and shows a simulated success message. |

Every screen except Login and Menu has a Back button that returns to the Menu.
Logout returns to Login.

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
| `src/App.jsx` | Keeps the active screen in React state and handles navigation, Back and Logout. |
| `src/App.css` | Global reset and base styles shared by every screen. |
| `Login/Login.jsx` | Login form, validation and demo credential check. |
| `Menu/Menu.jsx` | Main menu buttons and Logout. |
| `Sum/Sum.jsx` | Sum form, validation and result calculation. |
| `Calculator/Calculator.jsx` | Calculator state, operations and error recovery. |
| `Api/Api.jsx` | Loads the Pokémon list, filters it and controls the selected Pokémon. |
| `Api/PokemonCard.jsx` | One card in the Pokémon grid. |
| `Api/PokemonModal.jsx` | Details dialog, species data, stats and evolution branches. |
| `Api/TypeList.jsx` | Colored labels for Pokémon types. |
| `Form/Form.jsx` | Form state, validation, Clear and simulated submission. |
| `services/pokemonService.js` | PokéAPI requests and the 30-Pokémon limit. |
| `utils/pokemonUtils.js` | Image, name, number, measurement and evolution formatting helpers. |

## Navigation

Navigation is based on React state in `App.jsx`; there is no router. The
possible screens are `login`, `menu`, `sum`, `calculator`, `api` and `form`.
The Menu receives an `onNavigate` callback, the feature screens receive
`onBack`, and the Menu receives `onLogout`. Reloading the page always returns
to Login because the screen is not stored in the URL.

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

## Pokémon details modal and evolutions

The modal shows the Pokémon artwork, id, name, types, description, height,
weight, abilities and six base stats. The evolution section renders one row per
complete evolution path. For example, a branched family shows separate paths
such as `Eevee → Vaporeon` and `Eevee → Jolteon`. A Pokémon with no evolution
shows a message, and a missing evolution chain shows that the data is not
available.

## Responsive design

The layout uses Flexbox, CSS Grid, `clamp()` and media queries. The main panels
have flexible widths and maximum widths: Login 440 px, Sum 700 px, Calculator
520 px, Form 720 px and API 1440 px. The Pokémon grid changes from one column
on phones to two, three, four and five columns as space grows. The Sum fields
stack on small screens, the Calculator keeps its four-column keypad, and the
API modal switches from one column to two columns at 768 px.

The final layout was checked at 360×800, 768×1024, 1366×768 and 1920×1080.
No horizontal overflow was found on Login, Menu, Sum, Calculator, API, the API
modal or Form.

## Form validation

- Name is required after trimming spaces.
- Email must match a simple `text@text.text` pattern.
- The terms and conditions checkbox is required.
- Errors are shown next to the affected fields.
- Clear resets every field, error and the success message.
- Submit is simulated in the browser. No data is sent to a server.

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
