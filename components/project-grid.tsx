import Project from "./project";
import { Button } from "./ui/button";

export default function ProjectGrid() {
  return (
    <section>
      <div className="flex justify-between mb-2">
        <h2 className="text-3xl font-extrabold font-heading">My projects</h2>
        <Button
          variant={"ghost"}
          className="underline text-xl font-extrabold font-heading hover:text-primary"
        >
          View more
        </Button>
      </div>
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
    </section>
  );
}
