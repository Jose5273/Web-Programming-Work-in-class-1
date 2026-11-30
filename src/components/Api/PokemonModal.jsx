import { useEffect, useRef, useState } from "react";
import TypeList from "./TypeList.jsx";
import {
  fetchEvolutionChain,
  fetchPokemonSpecies,
} from "../../services/pokemonService.js";
import {
  STAT_NAMES,
  formatHeight,
  formatPokemonId,
  formatPokemonName,
  formatWeight,
  getEvolutionStages,
  getPokemonIdFromUrl,
  getPokemonImage,
  getPokemonImageById,
} from "../../utils/pokemonUtils.js";

// Modal with the details of one Pokémon.
// It uses the HTML <dialog> element, which supports the Escape key and
// keeps the keyboard focus inside while showing a backdrop.
function PokemonModal({ pokemon, onClose }) {
  const dialogRef = useRef(null);
  const [description, setDescription] = useState("");
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Open the dialog as soon as the component is shown.
  useEffect(() => {
    if (!dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, []);

  // Load the extra information only when a card is selected.
  useEffect(() => {
    async function loadDetails() {
      try {
        const species = await fetchPokemonSpecies(pokemon.species.url);

        // Prefer the English description and clean its line breaks.
        const entry = species.flavor_text_entries.find(
          (item) => item.language.name === "en"
        );
        if (entry) {
          setDescription(entry.flavor_text.replace(/[\n\f\r]/g, " "));
        }

        // The species gives us the URL of its evolution chain.
        const evolution = await fetchEvolutionChain(species.evolution_chain.url);
        setStages(getEvolutionStages(evolution.chain));
      } catch {
        setError("Could not load the extra details. Check your connection.");
      }
      setLoading(false);
    }
    loadDetails();
  }, [pokemon]);

  // Closing the dialog fires its "close" event, which calls onClose.
  function closeModal() {
    dialogRef.current.close();
  }

  // A click on the dark backdrop has the dialog itself as target.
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
            <span className="api-id">{formatPokemonId(pokemon.id)}</span>
            <h2 id="api-modal-title" className="api-name">
              {formatPokemonName(pokemon.name)}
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
            <img
              src={getPokemonImage(pokemon)}
              alt={formatPokemonName(pokemon.name)}
            />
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
                  {formatPokemonName(item.ability.name)}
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
                {/* 150 or more fills the whole bar. */}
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
                            src={getPokemonImageById(
                              getPokemonIdFromUrl(species.url)
                            )}
                            alt={formatPokemonName(species.name)}
                          />
                          <span>{formatPokemonName(species.name)}</span>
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

export default PokemonModal;
