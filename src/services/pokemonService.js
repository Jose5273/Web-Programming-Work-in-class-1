// PokéAPI requests used by the API screen.
const API_URL = "https://pokeapi.co/api/v2";
export const POKEMON_LIMIT = 30;

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Request failed with status " + response.status);
  }
  return response.json();
}

// Load the list and then the details of each Pokémon.
export async function fetchPokemonList(limit = POKEMON_LIMIT) {
  const data = await fetchJson(API_URL + "/pokemon?limit=" + limit);
  return Promise.all(data.results.map((item) => fetchJson(item.url)));
}

export function fetchPokemonSpecies(url) {
  return fetchJson(url);
}

export function fetchEvolutionChain(url) {
  return fetchJson(url);
}
