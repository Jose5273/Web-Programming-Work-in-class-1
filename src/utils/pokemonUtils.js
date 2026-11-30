// Colors and labels used to display Pokémon information.
export const TYPE_COLORS = {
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

export const STAT_NAMES = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Special Attack",
  "special-defense": "Special Defense",
  speed: "Speed",
};

const ARTWORK_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";

// Use the official artwork, then the default sprite, then artwork built from the id.
export function getPokemonImage(pokemon) {
  return (
    pokemon?.sprites?.other?.["official-artwork"]?.front_default ||
    pokemon?.sprites?.front_default ||
    getPokemonImageById(pokemon?.id) ||
    ""
  );
}

export function getPokemonImageById(id) {
  return id ? ARTWORK_URL + id + ".png" : "";
}

// Take the id from a URL like ".../pokemon-species/4/".
export function getPokemonIdFromUrl(url) {
  if (typeof url !== "string") {
    return "";
  }
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1] || "";
}

// 4 -> "#004"
export function formatPokemonId(id) {
  return "#" + String(id ?? "?").padStart(3, "0");
}

// PokéAPI gives height in decimetres and weight in hectograms.
export function formatHeight(height) {
  return Number.isFinite(height) ? height / 10 + " m" : "Unknown";
}

export function formatWeight(weight) {
  return Number.isFinite(weight) ? weight / 10 + " kg" : "Unknown";
}

// "mr-mime" -> "mr mime"
export function formatPokemonName(name) {
  return typeof name === "string" ? name.replaceAll("-", " ") : "";
}

// Flavor text comes with line breaks and form feeds.
export function formatFlavorText(text) {
  return typeof text === "string" ? text.replace(/[\n\f\r]+/g, " ").trim() : "";
}

// Turn the evolution chain (a tree) into stages.
// Each stage is a list, so branched evolutions fit in the same stage.
export function getEvolutionStages(chain) {
  const stages = [];
  let currentStage = [chain];

  while (currentStage.length > 0) {
    stages.push(currentStage.map((item) => item.species));
    let nextStage = [];
    currentStage.forEach((item) => {
      nextStage = nextStage.concat(item.evolves_to);
    });
    currentStage = nextStage;
  }

  return stages;
}
