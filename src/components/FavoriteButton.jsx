// components/FavoriteButton.jsx
import { ActionIcon } from "@mantine/core";
import { IconStar } from "@tabler/icons-react";

export default function FavoriteButton({ active=false, onClick }) {
  return (
    <ActionIcon color={active ? "yellow" : "gray"} onClick={onClick}>
      <IconStar />
    </ActionIcon>
  );
}