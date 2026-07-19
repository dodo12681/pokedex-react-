function FilterBar({ recherche, setRecherche, nature, setNature }) {
  return (
    <>
      <input 
        className="barre-recherche"
        type="text" 
        placeholder="Rechercher un Pokémon..."
        value={recherche} 
        onChange={(e) => setRecherche(e.target.value)} 
      />

      <div className="filtres">
        <button className="bouton-filtre" onClick={() => setNature("tous")}>Tous</button>
        <button className="bouton-filtre" onClick={() => setNature("Feu")}>Feu</button>
        <button className="bouton-filtre" onClick={() => setNature("Eau")}>Eau</button>
        <button className="bouton-filtre" onClick={() => setNature("Plante")}>Plante</button>
        <button className="bouton-filtre" onClick={() => setNature("Electrik")}>Électrik</button>
        <button className="bouton-filtre" onClick={() => setNature("Roche")}>Roche</button>
      </div>
    </>
  )
}

export default FilterBar