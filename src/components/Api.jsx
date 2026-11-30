import { useState, useEffect, useRef } from "react";
import "./Api.css";

// Base URL of PokeAPI and number of Pokemon loaded on the screen
const BASE_URL = "https://pokeapi.co/api/v2/";
const LIMIT = 30;

// Color for each Pokemon type
const TYPE_COLORS = {
  normal: "#9fa19f",
  fire: "#e62829",
  water: "#2980ef",
  grass: "#3fa129",
  electric: "#d4a600",
  ice: "#3dcef3",
  fighting: "#ff8000",
  poison: "#9141cb",
  ground: "#915121",
  flying: "#81b9ef",
  psychic: "#ef4179",
  bug: "#91a119",
  rock: "#afa981",
  ghost: "#704170",
  dragon: "#5060e1",
  dark: "#624d4e",
  steel: "#60a1b8",
  fairy: "#ef70ef",
};

// Readable name for each base stat
const STAT_NAMES = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Special Attack",
  "special-defense": "Special Defense",
  speed: "Speed",
};

// Request a URL and return the JSON. Throw an error if the response is not OK.
async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Invalid response");
  }
  return response.json();
}

// Official artwork of a Pokemon. If it does not exist, use the default sprite.
function getImage(pokemon) {
  const artwork = pokemon.sprites.other["official-artwork"].front_default;
  if (artwork) {
    return artwork;
  }
  return pokemon.sprites.front_default;
}

// Official artwork built from an id (used for the evolution family)
function getImageById(id) {
  return (
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/" +
    id +
    ".png"
  );
}

// Take the id from a URL like ".../pokemon-species/4/"
function getIdFromUrl(url) {
  const parts = url.split("/");
  return parts[parts.length - 2];
}

// 4 -> "#004"
function formatId(id) {
  return "#" + String(id).padStart(3, "0");
}

// PokeAPI gives height in decimeters and weight in hectograms
function formatHeight(height) {
  return height / 10 + " m";
}

function formatWeight(weight) {
  return weight / 10 + " kg";
}

// Turn the evolution chain (a tree) into stages.
// Each stage is a list, so branched evolutions (like Eevee) fit in the same stage.
function getEvolutionStages(chain) {
  const stages = [];
  let currentStage = [chain];
  while (currentStage.length > 0) {
    stages.push(currentStage.map((item) => item.species));
    // The next stage contains every Pokemon that the current ones evolve into
    let nextStage = [];
    currentStage.forEach((item) => {
      nextStage = nextStage.concat(item.evolves_to);
    });
    currentStage = nextStage;
  }
  return stages;
}

// Colored labels with the types of a Pokemon
function TypeList({ types }) {
  return (
    <span className="api-types">
      {types.map((item) => (
        <span
          key={item.type.name}
          className="api-type"
          style={{ backgroundColor: TYPE_COLORS[item.type.name] || "#777777" }}
        >
          {item.type.name}
        </span>
      ))}
    </span>
  );
}

// ===== Modal with the details of one Pokemon =====
// It uses the HTML <dialog> element, which already supports the Escape key,
// keeps the keyboard focus inside and shows a backdrop behind it.
function PokemonModal({ pokemon, onClose }) {
  const dialogRef = useRef(null);
  const [description, setDescription] = useState("");
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Open the dialog as soon as the component is shown
  useEffect(() => {
    if (!dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, []);

  // Load the extra information only when a card is selected
  useEffect(() => {
    async function loadDetails() {
      try {
        const species = await getJson(pokemon.species.url);

        // Prefer the English description and clean its line breaks
        const entry = species.flavor_text_entries.find(
          (item) => item.language.name === "en"
        );
        if (entry) {
          setDescription(entry.flavor_text.replace(/[\n\f\r]/g, " "));
        }

        // The species gives us the URL of its evolution chain
        const evolution = await getJson(species.evolution_chain.url);
        setStages(getEvolutionStages(evolution.chain));
      } catch {
        setError("Could not load the extra details. Check your connection.");
      }
      setLoading(false);
    }
    loadDetails();
  }, [pokemon]);

  // Closing the dialog fires its "close" event, which calls onClose
  function closeModal() {
    dialogRef.current.close();
  }

  // A click on the dark backdrop has the dialog itself as target
  function handleDialogClick(event) {
    if (event.target === dialogRef.current) {
      closeModal();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="api-modal"
      aria-labelledby="api-modal-title"
      onClose={onClose}
      onClick={handleDialogClick}
    >
      <div className="api-modal-content">
        <div className="api-modal-header">
          <div>
            <span className="api-id">{formatId(pokemon.id)}</span>
            <h2 id="api-modal-title" className="api-name">
              {pokemon.name}
            </h2>
          </div>
          <button
            className="api-modal-x"
            onClick={closeModal}
            aria-label="Close details"
          >
            ×
          </button>
        </div>

        <div className="api-modal-main">
          <div className="api-modal-image">
            <img src={getImage(pokemon)} alt={pokemon.name} />
          </div>

          <div className="api-modal-info">
            <TypeList types={pokemon.types} />

            {loading && <p className="api-message">Loading details...</p>}
            {error !== "" && <p className="api-error">{error}</p>}
            {description !== "" && (
              <p className="api-description">{description}</p>
            )}

            <div className="api-facts">
              <div className="api-fact">
                <span>Height</span>
                <strong>{formatHeight(pokemon.height)}</strong>
              </div>
              <div className="api-fact">
                <span>Weight</span>
                <strong>{formatWeight(pokemon.weight)}</strong>
              </div>
            </div>

            <h3>Abilities</h3>
            <ul className="api-abilities">
              {pokemon.abilities.map((item) => (
                <li key={item.ability.name}>
                  {item.ability.name.replaceAll("-", " ")}
                  {item.is_hidden && " (hidden)"}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3>Base stats</h3>
        <div className="api-stats">
          {pokemon.stats.map((item) => (
            <div className="api-stat" key={item.stat.name}>
              <span>{STAT_NAMES[item.stat.name]}</span>
              <strong>{item.base_stat}</strong>
              <span className="api-stat-bar">
                {/* 150 or more fills the whole bar */}
                <span
                  className="api-stat-fill"
                  style={{
                    width: Math.min(item.base_stat / 150, 1) * 100 + "%",
                  }}
                ></span>
              </span>
            </div>
          ))}
        </div>

        {stages.length > 0 && (
          <>
            <h3>Evolution family</h3>
            {stages.length === 1 ? (
              <p className="api-message">This Pokémon does not evolve.</p>
            ) : (
              <div className="api-evolutions">
                {stages.map((stage, index) => (
                  <div className="api-evolution-step" key={index}>
                    {index > 0 && (
                      <span className="api-arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                    <div className="api-evolution-stage">
                      {stage.map((species) => (
                        <div
                          key={species.name}
                          className={
                            species.name === pokemon.species.name
                              ? "api-evolution api-evolution-current"
                              : "api-evolution"
                          }
                        >
                          <img
                            src={getImageById(getIdFromUrl(species.url))}
                            alt={species.name}
                          />
                          <span>{species.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <div className="api-modal-footer">
          <button className="api-modal-close" onClick={closeModal}>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}

// ===== Main API screen =====
function Api({ onBack }) {
  // State: Pokemon list, search text, loading flag, error and selected Pokemon
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  // useEffect with [] runs only once, when the component is shown
  useEffect(() => {
    async function loadPokemons() {
      try {
        // 1. The list only gives the name and the URL of each Pokemon
        const data = await getJson(BASE_URL + "pokemon?limit=" + LIMIT);
        // 2. Request the details of all of them; Promise.all waits for every request
        const details = await Promise.all(
          data.results.map((item) => getJson(item.url))
        );
        setPokemons(details);
      } catch {
        setError("Could not load the Pokémon. Check your connection.");
      }
      setLoading(false);
    }
    loadPokemons();
  }, []);

  // Search by name or by number, ignoring uppercase and lowercase.
  // "25", "025" and "#025" all find Pikachu.
  const text = search.trim().toLowerCase().replace("#", "");
  const filteredPokemons = pokemons.filter((pokemon) => {
    if (text === "") {
      return true;
    }
    if (/^\d+$/.test(text)) {
      return pokemon.id === Number(text);
    }
    return pokemon.name.includes(text);
  });

  // Decide what to show using if/else
  let content;
  if (loading) {
    content = <p className="api-message">Loading Pokémon...</p>;
  } else if (error !== "") {
    content = <p className="api-message api-error">{error}</p>;
  } else if (filteredPokemons.length === 0) {
    content = <p className="api-message">No Pokémon match your search.</p>;
  } else {
    content = (
      <div className="api-grid">
        {filteredPokemons.map((pokemon) => (
          <button
            className="api-card"
            key={pokemon.id}
            onClick={() => setSelected(pokemon)}
          >
            <img src={getImage(pokemon)} alt={pokemon.name} />
            <span className="api-id">{formatId(pokemon.id)}</span>
            <span className="api-name">{pokemon.name}</span>
            <TypeList types={pokemon.types} />
            <span className="api-card-facts">
              <span>Height: {formatHeight(pokemon.height)}</span>
              <span>Weight: {formatWeight(pokemon.weight)}</span>
            </span>
            <span className="api-more">View details →</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="api-panel">
      <button className="api-back" onClick={() => onBack()}>
        Back
      </button>

      <input
        className="api-search"
        type="search"
        placeholder="Search by name or number..."
        aria-label="Search Pokémon by name or number"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {content}

      {/* The modal is only rendered when a Pokemon is selected */}
      {selected !== null && (
        <PokemonModal pokemon={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

export default Api;
