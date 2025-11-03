// src/DataLoader.js
import React, { useState } from "react";
import axios from "axios";
import { Button, Spinner, Container } from "react-bootstrap";

function DataLoader() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const cargarDatos = () => {
    setLoading(true);
    axios.get("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then(response => {
        setData(response.data.results);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error al cargar datos:", error);
        setLoading(false);
      });
  };

  return (
    <Container className="mt-4">
      <Button onClick={cargarDatos} disabled={loading}>
        {loading ? <Spinner animation="border" size="sm" /> : "Cargar Pokémon"}
      </Button>
      <ul className="mt-3">
        {data.map((item, index) => <li key={index}>{item.name}</li>)}
      </ul>
    </Container>
  );
}

export default DataLoader;
