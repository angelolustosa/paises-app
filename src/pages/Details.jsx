// pages/Details.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCountries } from "../services/api";
import { Container, Image, Text } from "@mantine/core";

export default function Details() {
  const { code } = useParams();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    getCountries().then((data) => {
      const found = data.find((c) => c.cca3 === code);
      setCountry(found);
    });
  }, [code]);

  if (!country) return <p>Carregando...</p>;

  return (
    <Container>
      <Image src={country.flags.png} width={300} />
      <Text size="xl">{country.name.common}</Text>
      <Text>Capital: {country.capital}</Text>
      <Text>População: {country.population}</Text>
      <Text>Região: {country.region}</Text>
    </Container>
  );
}