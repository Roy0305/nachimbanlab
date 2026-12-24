import { notFound } from "next/navigation";
import { CAREER_RESOURCES } from "@/lib/data";
import { ResourceDetailClient } from "@/components/ResourceDetailClient";

export function generateStaticParams() {
  return CAREER_RESOURCES.map((item) => ({ id: item.id }));
}

export default function CareerResourceDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const resource = CAREER_RESOURCES.find((r) => r.id === params.id);
  if (!resource) {
    notFound();
  }
  return <ResourceDetailClient resource={resource} />;
}
