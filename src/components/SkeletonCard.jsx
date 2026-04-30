// components/SkeletonCard.jsx
import { Card, Skeleton } from "@mantine/core";

export default function SkeletonCard() {
  return (
    <Card>
      <Skeleton height={140} mb="sm" />
      <Skeleton height={20} width="60%" />
      <Skeleton height={15} width="40%" mt="sm" />
    </Card>
  );
}