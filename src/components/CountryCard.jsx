// src/components/CountryCard.jsx
import { Card, Image, Text, Group } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";

export default function CountryCard({ country, isFav, toggleFav }) {
    const nav = useNavigate();

    const getFlag = (country) => {
        if (country.name.common === "Afghanistan") {
            return "https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_the_Taliban.svg";
        }

        return country.flags.png;
    };

    return (
        <Card
            shadow="sm"
            withBorder
            style={{
                cursor: "pointer",
                height: "100%", // 👈 faz todos ocuparem mesma altura
                width: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between", // 👈 distribui conteúdo
            }}
        >
            <div onClick={() => nav(`/details/${country.cca3}`)}>
                <Image
                    //src={country.flags.png}
                    src={getFlag(country)}
                    height={160} />
            </div>

            <div>
                {/* <Group justify="space-between" mt="sm">
                    <Text fw={600} lineClamp={1}>
                        {country.name.common}
                    </Text>

                    <FavoriteButton
                        active={isFav}
                        onClick={() => toggleFav(country)}
                    />
                </Group> */}

                <Group justify="space-between" mt="sm">
                    <Text fw={600}>{country.name.common}</Text>
                    <FavoriteButton active={isFav} onClick={() => toggleFav(country)} />
                </Group>

                <Text size="sm" c="dimmed">
                    {country.region}
                </Text>
            </div>
        </Card>
    );
}