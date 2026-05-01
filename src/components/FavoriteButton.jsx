// components/FavoriteButton.jsx
import { ActionIcon } from "@mantine/core";
import { HeartIcon } from '@phosphor-icons/react';

export default function FavoriteButton({ active=false, onClick }) {
  return (
    <ActionIcon color={active ? "red" : "gray"} onClick={onClick}>
      <HeartIcon />
    </ActionIcon>
  );
}