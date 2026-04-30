// src/components/SearchBar.jsx
import { TextInput } from "@mantine/core";

export default function SearchBar({ value, onChange }) {
  return (
    <TextInput
      placeholder="Buscar país..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      radius="md"
      size="md"
      mb="lg"
    />
  );
}