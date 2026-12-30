import { useEffect, useState } from "react";
import "./Api.css";
import Icon from "../Icon.jsx";
import PokemonCard from "./PokemonCard.jsx";
import PokemonModal from "./PokemonModal.jsx";
import { fetchPokemonList } from "../../services/pokemonService.js";

// API screen: loads the first 30 Pokémon and filters them by name or number.
function Api() {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  const [query, setQuery] = useState("");
  const [attempt, setAttempt] = useState(0);

  // Restart the timer on each keystroke. Clearing the search resets the grid immediately.
  useEffect(() => {
    if (!search.trim()) return;
    const timer = setTimeout(() => setQuery(search), 350);
    return () => clearTimeout(timer);
  }, [search]);

  // Request the list on entry or retry.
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
  }, [attempt]);

  // Search by name or number, ignoring case.
  // "25", "025" and "#025" all find Pikachu.
  const text = query.trim().toLowerCase().replace("#", "");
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
    content = (
      <div className="api-message">
        <p role="alert" className="api-error">
          {error}
        </p>
        <button
          onClick={() => {
            setLoading(true);
            setError("");
            setAttempt(attempt + 1);
          }}
        >
          Try again
        </button>
      </div>
    );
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
      <h1>Pokémon explorer</h1>
      <p>Explore the first 30 Pokémon from PokéAPI.</p>
      <div className="with-icon">
        <Icon name="search" />

        <input
          className="api-search"
          type="search"
          placeholder="Search by name or number..."
          aria-label="Search Pokémon by name or number"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            if (!event.target.value.trim()) setQuery("");
          }}
        />
      </div>
      {!loading && !error && (
        <p role="status">
          {filteredPokemons.length} of {pokemons.length} Pokémon
        </p>
      )}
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
