import { useState } from "react"
import { pokemons } from "./data/pokemons"
import "./App.css"
import Header from "./components/Header"
import FilterBar from "./components/FilterBar"
import PokemonCard from "./components/PokemonCard"

function App() {
  const [nature, setNature] = useState("tous");
  const [recherche, setRecherche] = useState('');
  const [carteCliquee, setCarteCliquee] = useState(null);

  const pokemonsFiltres = pokemons.filter((pokemon) => {
    if (nature === "tous") {
      return pokemon.nom.toLowerCase().includes(recherche.toLowerCase());
    } else {
      return pokemon.type === nature && pokemon.nom.toLowerCase().includes(recherche.toLowerCase());
    }
  });

  return (
    <div>
      <Header />
      <FilterBar 
        recherche={recherche} 
        setRecherche={setRecherche} 
        nature={nature} 
        setNature={setNature} 
      />

      <div className="grille-pokemons">
        {pokemonsFiltres.map((pokemon) => (
          <PokemonCard pokemon={pokemon} key={pokemon.nom} />
        ))}
      </div>
    </div>
  )
}

export default App