import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import PokemonSearch from "./PokemonSearch";
import "./App.css";

function App() {
  return (
    <div className="App">
      <h1 className="titulo">Pokédex</h1>
      <PokemonSearch />
    </div>
  );
}

export default App;
