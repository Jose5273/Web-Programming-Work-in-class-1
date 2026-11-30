import { TYPE_COLORS, formatPokemonName } from "../../utils/pokemonUtils.js";

// Colored labels with the types of a Pokémon.
function TypeList({ types = [] }) {
  if (!Array.isArray(types) || types.length === 0) {
    return null;
  }

  return (
    <span className="api-types">
      {types.map((item) => {
        const name = item?.type?.name;
        if (!name) {
          return null;
        }
        return (
          <span
            key={name}
            className="api-type"
            style={{ backgroundColor: TYPE_COLORS[name] || "#777777" }}
          >
            {formatPokemonName(name)}
          </span>
        );
      })}
    </span>
  );
}

export default TypeList;
