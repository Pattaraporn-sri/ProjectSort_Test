import "./App.css";
import PokemonContextProvider from "./component/PokemonContext";
import List from "./component/List";

const Api = () => {
  // const [pokemon, setPokemon] = useState<{ name: string; url: string }[]>([]);
  // const pokemonUrl = "https://pokeapi.co/api/v2/pokemon?offset=0&limit=50";

  // const getPokemon = async () => {
  //   try {
  //     const response = await fetch(pokemonUrl);
  //     if (!response.ok) {
  //       throw new Error(`HTTP error! status: ${response.status}`);
  //     }
  //     const data = await response.json();
  //     setPokemon(data.results);
  //   } catch (error) {
  //     console.error("Error fetching data:", error);
  //   }
  // };

  // useEffect(() => {
  //   getPokemon();
  // });

  return (
    <div>
      <PokemonContextProvider>
        <List></List>
      </PokemonContextProvider>
    </div>
  );
};

export default Api;
