import Project from "./project";

export default function ProjectGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Project
        src="/projects/snoopify.webp"
        alt="snoopify preview"
        description="bla"
        name="Snoopify"
        tags={["react", "express"]}
      />
      <Project
        src="/projects/snoopify.webp"
        alt="snoopify preview"
        description="bla"
        name="Snoopify"
        tags={["react", "express"]}
      />
    </div>
  );
}
