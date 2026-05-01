// pages/Favorites.jsx
import { useOutletContext } from "react-router-dom";
import CountryCard from "../components/CountryCard";

export default function Favorites() {
  const { filtered, favorites, toggleFav } = useOutletContext();

  // 🔥 aplica filtro + favoritos
  const onlyFavorites = filtered.filter((c) =>
    favorites.some((f) => f.cca3 === c.cca3)
  );

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
      {onlyFavorites.map((country) => (
        <div key={country.cca3} style={{ flex: "1 1 300px", maxWidth: 350 }}>
          <CountryCard
            country={country}
            isFav={true}
            toggleFav={toggleFav}
          />
        </div>
      ))}
    </div>
  );
}