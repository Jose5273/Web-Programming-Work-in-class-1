import { useEffect, useState } from "react";
import "./Api.css";
import PokemonCard from "./PokemonCard.jsx";
import PokemonModal from "./PokemonModal.jsx";
import { fetchPokemonList } from "../../services/pokemonService.js";

// API screen: loads the first 30 Pokémon and filters them by name or number.
function Api({ onBack }) {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  // Load the list only once, when the screen is shown.
  // The cancelled flag avoids state updates after leaving the screen.
  useEffect(() => {
    let cancelled = false;

    async function loadPokemons() {
      try {
        const details = await fetchPokemonList();
        if (!cancelled) {
          setPokemons(details);
        }
      } catch {
        if (!cancelled) {
          setError("Could not load the Pokémon. Check your connection.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPokemons();

    return () => {
      cancelled = true;
    };
  }, []);

  // Search by name or number, ignoring case.
  // "25", "025" and "#025" all find Pikachu.
  const text = search.trim().toLowerCase().replace("#", "");
  const filteredPokemons = pokemons.filter((pokemon) => {
    if (text === "") {
      return true;
    }
    if (/^\d+$/.test(text)) {
      return pokemon.id === Number(text);
    }
    return (pokemon.name ?? "").includes(text);
  });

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
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onSelect={setSelected}
          />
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

      {/* The modal is only rendered when a Pokémon is selected. */}
      {selected !== null && (
        <PokemonModal
          key={selected.id}
          pokemon={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

export default Api;
