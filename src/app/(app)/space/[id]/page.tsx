import { SpaceDetailsPage } from "@/src/features/spaces/components/space-details/space-details-page";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <SpaceDetailsPage spaceId={id} />;
}
