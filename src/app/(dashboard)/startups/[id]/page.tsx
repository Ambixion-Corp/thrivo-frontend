import { StartupProfileClient } from "@/features/startups/components/StartupProfileClient";

export default async function StartupProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;

  return (
    <div className="min-h-screen">
      <StartupProfileClient id={resolvedParams.id} />
    </div>
  );
}
