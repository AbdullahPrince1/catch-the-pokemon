export default function PokemonCard({ poke }) {

  return (
    <>
      <div className="rounded-xl shadow-sm bg-[#D9E9CF] text-black flex flex-col items-center p-2">
        <figure>
          <img
            className="object-cover h-56 p-2"
            src={poke.sprites.other.dream_world.front_default}
            alt="Shoes"
          />
        </figure>
        <div className="p-2">
          <div className=" text-center my-3">
            <h2 className="font-bold text-2xl">{poke.name}</h2>
            <div className="flex items-center justify-center gap-3 mt-4">
              {poke.types.map((res, id) => (
                <h3 key={id} className="bg-green-500 w-24 rounded-l-2xl rounded-r-2xl px-6 py-1 text-white">
                  {res.type.name}
                </h3>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2">
            <span className="font-medium">Height: {poke.height}</span>
            <span className="font-medium">Weight: {poke.weight}</span>
            <span className="font-medium">
              Speed: {poke.stats[5].base_stat}
            </span>
            <span className="font-medium">
              Experience: {poke.base_experience}
            </span>
            <span className="font-medium">
              Attack: {poke.stats[1].base_stat}
            </span>
            <span className="font-medium">
              Abilities: {poke.abilities[0].ability.name}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
