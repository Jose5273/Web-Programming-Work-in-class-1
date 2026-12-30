// PokéAPI requests used by the API screen.
const API_URL = "https://pokeapi.co/api/v2";
export const POKEMON_LIMIT = 30;

async function request(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Request failed with status " + response.status);
  }
  return response.json();
}

// Keep one promise per URL, including requests still in flight.
// A failed request is removed so the user can retry it.
const cache = new Map();

function fetchJson(url) {
  if (!cache.has(url)) {
    const pending = request(url).catch((error) => {
      cache.delete(url);
      throw error;
    });
    cache.set(url, pending);
  }
  return cache.get(url);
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
