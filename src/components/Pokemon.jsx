import { Suspense, useEffect, useState } from "react";
import PokemonCard from "./PokemonCard";

export default function Pokemon() {
  const [allPokemonData, setallPokemonData] = useState([]);
  //! search pokemon data
  const [inputText, setinputText] = useState("");
  const API = "https://pokeapi.co/api/v2/pokemon?limit=200&offset=0";
  const fetchPokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      const detailPokemonData = data.results.map(async (currentPokemon) => {
        const response = await fetch(currentPokemon.url);
        const pokemonData = await response.json();
        return pokemonData;
      });
      const detailedResponse = await Promise.all(detailPokemonData);
      setallPokemonData(detailedResponse);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchPokemon();
  }, []);
  //! search funtionality
  const searchPokeData = allPokemonData.filter((currPoke) =>
    currPoke.name.toLowerCase().includes(inputText.toLowerCase())
  );
  return (
    <>
      <section>
        <h1 className="my-10 font-bold text-4xl text-black ">
          Lets Catch Pokémon
        </h1>
        <input
          type="search"
          className="bg-white mb-6 text-md p-2 w-86 text-black "
          placeholder="Search Pokémon"
          value={inputText}
          onChange={(e) => setinputText(e.target.value)}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {searchPokeData.map((poke) => {
            return <PokemonCard poke={poke} key={poke.id}></PokemonCard>;
          })}
        </div>
      </section>
    </>
  );
}
