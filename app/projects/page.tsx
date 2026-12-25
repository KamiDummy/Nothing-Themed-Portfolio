import ProfessionalList from "./components/professional-list";
import ProjectsList from "./components/projects-list";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack web projects by Artur Kamus, built with React, Next.js, Express and FastAPI.",
};
export default function Projects() {
  return (
    <main className="flex-1 px-0 py-8 md:px-5">
      <div className="space-y-8">
        <h1 className="font-heading font-bold  text-4xl sm:text-6xl">Projects</h1>
        <div className="flex flex-col gap-12">
          <section>
            <h2 className="mb-2 font-heading text-3xl font-extrabold">Open Source</h2>
            <p className="mb-4">projects with minimal to no ai use in development.</p>
            <ProjectsList />
          </section>
          <section>
            <h2 className="mb-2 font-heading text-3xl font-extrabold">Professional</h2>
            <p className="mb-4">projects with ai use in development in a professional setting.</p>
            <ProfessionalList />
          </section>
        </div>
      </div>
    </main>
  );
}
