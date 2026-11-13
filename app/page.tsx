import Hero from "@/components/hero";
import Project from "@/components/project";
import ProjectGrid from "@/components/project-grid";
import Stack from "@/components/stack";

export default function Home() {
  return (
    <main className="flex-1 px-0 py-8 md:px-5">
      <div className="mx-auto max-w-6xl space-y-12 px-0 py-8 md:space-y-16 md:px-4 md:py-12">
        <Hero />
        <Stack />
        <ProjectGrid />
      </div>
    </main>
  );
}
