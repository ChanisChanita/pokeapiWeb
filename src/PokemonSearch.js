import React, { useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Form, Button, InputGroup, Spinner } from "react-bootstrap";

function PokemonSearch() {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);

  const cargarPokemons = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=30");
      const detalles = await Promise.all(
        response.data.results.map(async (p, index) => {
          const info = await axios.get(p.url);
          return {
            id: info.data.id,
            name: info.data.name,
            height: info.data.height,
            weight: info.data.weight,
            base_experience: info.data.base_experience,
            type: info.data.types[0].type.name,
            image: info.data.sprites.other["official-artwork"].front_default,
          };
        })
      );
      setPokemons(detalles);
      setFiltered(detalles);
    } catch (error) {
      console.error("Error al cargar Pokémon:", error);
    } finally {
      setLoading(false);
    }
  };

  const buscarPokemon = (texto) => {
    setSearch(texto);
    const resultado = pokemons.filter((p) =>
      p.name.toLowerCase().includes(texto.toLowerCase())
    );
    setFiltered(resultado);
  };

  return (
    <Container>
      <InputGroup className="mb-3 mt-4">
        <Form.Control
          placeholder="Buscar Pokémon..."
          value={search}
          onChange={(e) => buscarPokemon(e.target.value)}
        />
        <Button variant="primary" onClick={cargarPokemons} disabled={loading}>
          {loading ? <Spinner animation="border" size="sm" /> : "CARGAR POKÉMON"}
        </Button>
      </InputGroup>

      <Row>
        {filtered.map((poke) => (
          <Col key={poke.id} md={3} className="mb-4">
            <Card className="tarjeta-pokemon">
              <Card.Img
                variant="top"
                src={poke.image}
                alt={poke.name}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/200x200?text=No+Image";
                }}
              />
              <Card.Body>
                <Card.Title className="nombre">{poke.name}</Card.Title>
                <Card.Text className="detalle">
                  <strong>Tipo:</strong> {poke.type} <br />
                  <strong>Altura:</strong> {poke.height / 10} m <br />
                  <strong>Peso:</strong> {poke.weight / 10} kg <br />
                  <strong>Experiencia base:</strong> {poke.base_experience}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PokemonSearch;
