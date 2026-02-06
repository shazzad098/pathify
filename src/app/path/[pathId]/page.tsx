import { prisma } from "@/lib/db";
import PathSidebar from "@/components/PathSidebar";
import LessonView from "@/components/LessonView";

export default async function PathPage({ params }: { params: { pathId: string } }) {
  const path = await prisma.path.findUnique({
    where: { id: params.pathId },
    include: { video: true },
  });

  if (!path) return <div className="p-8">Path not found</div>;

  return (
    <main className="min-h-screen grid grid-cols-12">
      <aside className="col-span-3 border-r p-4">
        <PathSidebar pathId={path.id} modulesJson={path.modulesJson as any} />
      </aside>
      <section className="col-span-9 p-6">
        <LessonView pathId={path.id} modulesJson={path.modulesJson as any} />
      </section>
    </main>
  );
}
