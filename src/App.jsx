// src/App.jsx
import { useEffect, useState } from "react";
import { Container, Grid, MantineProvider } from "@mantine/core";
import { getCountries } from "./services/api";
import SearchBar from "./components/SearchBar";
import CountryCard from "./components/CountryCard";

export default function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getCountries().then(setCountries);
  }, []);

  const filtered = countries.filter((c) =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MantineProvider withNormalizeCSS withGlobalStyles>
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
          {countries.map((country) => (
            <div
              key={country.cca3}
              style={{
                flex: "1 1 300px", // 👈 tamanho base do card
                maxWidth: "350px", // 👈 impede de ficar gigante
              }}
            >
              <CountryCard country={country} />
            </div>
          ))}
        </div>
      </Container>
    </MantineProvider>
  );
}