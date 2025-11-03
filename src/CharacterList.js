// src/CharacterList.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Container, Row, Col } from "react-bootstrap";

function CharacterList() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    axios.get("https://swapi.dev/api/people/")
      .then(response => setCharacters(response.data.results))
      .catch(error => console.error("Error al cargar personajes:", error));
  }, []);

  return (
    <Container className="mt-4">
      <Row>
        {characters.map((char, index) => (
          <Col key={index} md={4} className="mb-3">
            <Card>
              <Card.Body>
                <Card.Title>{char.name}</Card.Title>
                <Card.Text>
                  <strong>Altura:</strong> {char.height} cm <br />
                  <strong>Peso:</strong> {char.mass} kg <br />
                  <strong>Género:</strong> {char.gender}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default CharacterList;
