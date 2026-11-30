import { Fragment, useEffect, useRef, useState } from "react";
import TypeList from "./TypeList.jsx";
import {
  fetchEvolutionChain,
  fetchPokemonSpecies,
} from "../../services/pokemonService.js";
import {
  STAT_NAMES,
  formatFlavorText,
  formatHeight,
  formatPokemonId,
  formatPokemonName,
  formatWeight,
  getEvolutionPaths,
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
  const [evolutionPaths, setEvolutionPaths] = useState([]);
  const [evolutionStatus, setEvolutionStatus] = useState("loading");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Open the dialog as soon as the component is shown.
  useEffect(() => {
    if (!dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, []);

  // Load the extra information only when a card is selected.
  // The cancelled flag avoids state updates after the modal is closed.
  useEffect(() => {
    let cancelled = false;

    async function loadDetails() {
      try {
        const speciesUrl = pokemon.species?.url;
        if (!speciesUrl) {
          if (!cancelled) {
            setDescription("No description is available for this Pokémon.");
            setEvolutionStatus("unavailable");
          }
          return;
        }

        const species = await fetchPokemonSpecies(speciesUrl);
        if (cancelled) {
          return;
        }

        // Prefer the English description and clean its line breaks.
        const entries = Array.isArray(species.flavor_text_entries)
          ? species.flavor_text_entries
          : [];
        const entry =
          entries.find((item) => item.language?.name === "en") || entries[0];
        setDescription(
          entry?.flavor_text
            ? formatFlavorText(entry.flavor_text)
            : "No description is available for this Pokémon."
        );

        // The species gives us the URL of its evolution chain.
        const chainUrl = species.evolution_chain?.url;
        if (!chainUrl) {
          setEvolutionStatus("unavailable");
          return;
        }

        const evolution = await fetchEvolutionChain(chainUrl);
        if (cancelled) {
          return;
        }

        setEvolutionPaths(getEvolutionPaths(evolution.chain));
        setEvolutionStatus("ready");
      } catch {
        if (!cancelled) {
          setError("Could not load the extra details. Check your connection.");
          setEvolutionStatus("unavailable");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadDetails();

    return () => {
      cancelled = true;
    };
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

  const abilities = Array.isArray(pokemon.abilities) ? pokemon.abilities : [];
  const stats = Array.isArray(pokemon.stats) ? pokemon.stats : [];
  const hasEvolution = evolutionPaths.some((path) => path.length > 1);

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
            {abilities.length > 0 ? (
              <ul className="api-abilities">
                {abilities.map((item) => {
                  const name = item?.ability?.name;
                  if (!name) {
                    return null;
                  }
                  return (
                    <li key={name}>
                      {formatPokemonName(name)}
                      {item.is_hidden && " (hidden)"}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="api-message">No abilities available.</p>
            )}
          </div>
        </div>

        <h3>Base stats</h3>
        {stats.length > 0 ? (
          <div className="api-stats">
            {stats.map((item, index) => {
              const statName = item?.stat?.name || "stat-" + index;
              const baseStat = Number(item?.base_stat) || 0;
              return (
                <div className="api-stat" key={statName}>
                  <span>
                    {STAT_NAMES[statName] || formatPokemonName(statName)}
                  </span>
                  <strong>{baseStat}</strong>
                  <span className="api-stat-bar">
                    {/* 150 or more fills the whole bar. */}
                    <span
                      className="api-stat-fill"
                      style={{
                        width: Math.min(baseStat / 150, 1) * 100 + "%",
                      }}
                    ></span>
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="api-message">No stats available.</p>
        )}

        <h3>Evolution family</h3>
        {evolutionStatus === "loading" && (
          <p className="api-message">Loading evolution data...</p>
        )}
        {evolutionStatus === "unavailable" && (
          <p className="api-message">Evolution data is not available.</p>
        )}
        {evolutionStatus === "ready" && !hasEvolution && (
          <p className="api-message">This Pokémon does not evolve.</p>
        )}
        {evolutionStatus === "ready" && hasEvolution && (
          <div className="api-evolutions">
            {evolutionPaths
              .filter((path) => path.length > 1)
              .map((path, pathIndex) => (
                <div className="api-evolution-path" key={pathIndex}>
                  {path.map((species, index) => (
                    <Fragment key={species.name + "-" + index}>
                      {index > 0 && (
                        <span className="api-arrow" aria-hidden="true">
                          →
                        </span>
                      )}
                      <div
                        className={
                          species.name === pokemon.species?.name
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
                    </Fragment>
                  ))}
                </div>
              ))}
          </div>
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
