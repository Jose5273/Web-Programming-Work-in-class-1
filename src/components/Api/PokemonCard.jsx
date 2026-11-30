import TypeList from "./TypeList.jsx";
import {
  formatHeight,
  formatPokemonId,
  formatPokemonName,
  formatWeight,
  getPokemonImage,
} from "../../utils/pokemonUtils.js";

// Card shown in the grid. It is a button so it can be opened with mouse or keyboard.
function PokemonCard({ pokemon, onSelect }) {
  return (
    <button type="button" className="api-card" onClick={() => onSelect(pokemon)}>
      <img src={getPokemonImage(pokemon)} alt={formatPokemonName(pokemon.name)} />
      <span className="api-id">{formatPokemonId(pokemon.id)}</span>
      <span className="api-name">{formatPokemonName(pokemon.name)}</span>
      <TypeList types={pokemon.types} />
      <span className="api-card-facts">
        <span>Height: {formatHeight(pokemon.height)}</span>
        <span>Weight: {formatWeight(pokemon.weight)}</span>
      </span>
      <span className="api-more">View details →</span>
    </button>
  );
}

export default PokemonCard;
