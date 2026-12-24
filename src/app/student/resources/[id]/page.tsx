import { notFound } from "next/navigation";
import { STUDENT_RESOURCES } from "@/lib/data";
import { ResourceDetailClient } from "@/components/ResourceDetailClient";

export function generateStaticParams() {
  return STUDENT_RESOURCES.map((item) => ({ id: item.id }));
}

export default function StudentResourceDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const resource = STUDENT_RESOURCES.find((r) => r.id === params.id);
  if (!resource) {
    notFound();
  }
  return <ResourceDetailClient resource={resource} />;
}
