import { createContext, useContext, useEffect, useState } from "react";

const Pokemon = createContext<any[]>([]);

function PokemonContextProvider({ children }) {
  const [pokemon, setPokemon] = useState<any[]>([]);
  const PokemonUrl = "https://pokeapi.co/api/v2/pokemon?offset=0&limit=50";

  const getPokemon = async () => {
    try {
      const response = await fetch(PokemonUrl, { method: "GET" });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      // console.log(data.results);
      const CallAllPokemon = data.results.map((item) =>
        fetch(item.url)
          .then((response) => response.json())
          .then((JSON) => JSON)
      );

      const pokemonList: any[] = [];

      Promise.all(CallAllPokemon).then((response) => {
        console.log(response);
        response.forEach((items) => {
          pokemonList.push({
            name: items.name,
            height: items.height,
            weight: items.weight,
            sprites: items.sprites,
          });
          // console.log(items)
        });
      });
      console.log("PokeMon", pokemonList);
      setPokemon(pokemonList);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getPokemon();
  }, []);

  return <Pokemon value={pokemon}>{children}</Pokemon>;
}

export default PokemonContextProvider;

export function usePokemonContext() {
  return useContext(Pokemon);
}
