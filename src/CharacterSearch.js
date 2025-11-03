// src/CharacterSearch.js
import React, { useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Form, Button, InputGroup } from "react-bootstrap";

function CharacterSearch() {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  const cargarPersonajes = async () => {
    try {
      const response = await axios.get("https://swapi.dev/api/people/?format=json");
      const chars = response.data.results;
      setCharacters(chars);
      setFiltered(chars);
    } catch (error) {
      console.error("Error al cargar personajes:", error);
    }
  };

  const buscarPersonaje = (texto) => {
    setSearch(texto);
    const resultado = characters.filter((p) =>
      p.name.toLowerCase().includes(texto.toLowerCase())
    );
    setFiltered(resultado);
  };

  return (
    <Container>
      <InputGroup className="mb-3 mt-4">
        <Form.Control
          placeholder="Buscar personajes..."
          value={search}
          onChange={(e) => buscarPersonaje(e.target.value)}
        />
        <Button variant="primary" onClick={cargarPersonajes}>
          CARGAR PERSONAJES
        </Button>
      </InputGroup>

      <Row>
        {filtered.map((char, index) => (
          <Col key={index} md={4} className="mb-4">
            <Card className="tarjeta-personaje">
              <Card.Img
                variant="top"
                src={`https://starwars-visualguide.com/assets/img/characters/${index + 1}.jpg`}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/200x200?text=Sin+Imagen";
                }}
                alt={char.name}
              />
              <Card.Body>
                <Card.Title className="nombre">{char.name}</Card.Title>
                <Card.Text>
                  <strong>Género:</strong> {char.gender} <br />
                  <strong>Año de nacimiento:</strong> {char.birth_year}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default CharacterSearch;
