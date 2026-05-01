// src/App.jsx
import { useEffect, useState } from "react";
import { Button, Container, Grid, Group, MantineProvider } from "@mantine/core";
import { getCountries } from "./services/api";
import SearchBar from "./components/SearchBar";
import CountryCard from "./components/CountryCard";
import { Link, Outlet } from "react-router-dom";

export default function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    getCountries().then(setCountries);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFav = (country) => {
    const exists = favorites.some((f) => f.cca3 === country.cca3);

    if (exists) {
      setFavorites(favorites.filter((f) => f.cca3 !== country.cca3));
    } else {
      setFavorites([...favorites, country]);
    }
  };

  const filtered = countries.filter((c) =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MantineProvider withNormalizeCSS withGlobalStyles>
      <Container size="lg" py="xl">

        {/* 🔝 Menu */}
        <Group mb="md">
          <Button component={Link} to="/">Home</Button>
          <Button component={Link} to="/favorites">Favoritos</Button>
        </Group>

        {/* 🔎 Busca compartilhada */}
        <SearchBar value={search} onChange={setSearch} />

        {/* 🔥 envia tudo para as páginas */}
        <Outlet context={{ filtered, favorites, toggleFav }} />
      </Container>
    </MantineProvider>
  );
}

{/* <MantineProvider withNormalizeCSS withGlobalStyles>
      <Container size="lg" py="xl">
        <SearchBar value={search} onChange={setSearch} />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            justifyContent: "center", // 👈 centraliza quando tem poucos
          }}
        >
          {filtered.map((country) => (
            <div
              key={country.cca3}
              style={{
                flex: "1 1 300px", // 👈 tamanho base do card
                maxWidth: "350px", // 👈 impede de ficar gigante
              }}
            >
              <CountryCard
                country={country}
                isFav={favorites.some((f) => f.cca3 === country.cca3)}
                toggleFav={toggleFav}
              />
            </div>
          ))}
        </div>
      </Container>
    </MantineProvider> */}