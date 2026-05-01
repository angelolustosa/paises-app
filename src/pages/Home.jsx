// pages/Home.jsx
import { useOutletContext } from "react-router-dom";
import CountryCard from "../components/CountryCard";

export default function Home() {
  const { filtered, favorites, toggleFav } = useOutletContext();

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
      {filtered.map((country) => (
        <div key={country.cca3} style={{ flex: "1 1 300px", maxWidth: 350 }}>
          <CountryCard
            country={country}
            isFav={favorites.some((f) => f.cca3 === country.cca3)}
            toggleFav={toggleFav}
          />
        </div>
      ))}
    </div>
  );
}