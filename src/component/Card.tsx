//ตัวรับดาต้ามาแสดง

import { useContext } from "react";
import PokemonContext from "./PokemonContext";

function Card() {
    const { pokemon } = useContext(PokemonContext);
    console.log("Card component", pokemon)

    return (
        <div>
            {pokemon.map((item) => (
                <div key={item.name}>
                    <h1>{item.name}</h1>
                    <img src={item.sprites.front_default} alt={item.name} />
                    <p>Height: {item.height}</p>
                    <p>Weight: {item.weight}</p>
                </div>
            ))}
        </div>
    );
  return <div></div>;
}

export default Card;
