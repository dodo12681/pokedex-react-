function PokemonCard({ pokemon }) {
  return (
    <div className="carte-pokemon">
      <img src={pokemon.image} />
      <h2>{pokemon.nom}</h2>
      <span className={`badge-type badge-${pokemon.type.toLowerCase()}`}>{pokemon.type}</span>
      <p>PV : {pokemon.pv}</p>
      <ul>
        {pokemon.attaques.map((attaque) => (
          <li key={attaque}>{attaque}</li>
        ))}
      </ul>
    </div>
  )
}

export default PokemonCard