import React from "react";
import { usePokemonContext } from "./PokemonContext";
import Card from "./Card";

//จัวดึงดาต้าเพื่อมาส่ง
function List() {
  const Data = usePokemonContext();
  console.log("List component", Data);

  return (
    <>
      {Data.map((pokemon) => (
        <div key={pokemon.name}>
          <h1>{pokemon.name}</h1>
          <img src={pokemon.sprites} />
          <p>weight: {pokemon.weight}</p>
          <p>heiight: {pokemon.height}</p>
        </div>
      ))}
    </>
  );
}

export default List;
