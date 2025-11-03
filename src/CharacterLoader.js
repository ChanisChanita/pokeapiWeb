// src/CharacterLoader.js
import React, { useState } from "react";
import axios from "axios";
import { Container, Form, Row, Col, Card } from "react-bootstrap";

function CharacterLoader() {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState("");

  const buscar = async (valor) => {
    setSearch(valor);
    if (valor.length > 0) {
      const res = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=300`);
      const filtrados = res.data.results.filter(p =>
        p.name.toLowerCase().includes(valor.toLowerCase())
      );
      setCharacters(filtrados.sort((a, b) => a.name.localeCompare(b.name)));
    } else {
      setCharacters([]);
    }
  };

  return (
    <Container className="mt-4">
      <Form.Control
        type="text"
        placeholder="Buscar Pokémon..."
        value={search}
        onChange={(e) => buscar(e.target.value)}
      />
      <Row className="mt-3">
        {characters.map((c, i) => (
          <Col key={i} md={3} className="mb-3">
            <Card>
              <Card.Body>
                <Card.Title className="text-capitalize">{c.name}</Card.Title>
                <Card.Text>
                  <a href={c.url} target="_blank" rel="noopener noreferrer">
                    Ver detalles
                  </a>
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default CharacterLoader;
