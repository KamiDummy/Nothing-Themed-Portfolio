import Link from "next/link";
import ProjectCard from "@/components/projects/project-card";
export default function ProjectGrid() {
  return (
    <section>
      <div className="flex justify-between mb-2">
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading">Projects</h2>
        <Link
          href="/projects"
          className="underline text-xl sm:text-2xl flex items-center  font-mono hover:text-primary"
        >
          view more
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <ProjectCard
          eager
          image_url="/projects/lovdle.webp"
          alt="lovdle preview"
          description="a daily word game where every answer is a compliment, with accounts, automated tests and deploys, and ai hints coming soon"
          title="Lovdle"
          tags={["next.js", "express", "postgres", "prisma", "docker"]}
          liveUrl="https://lovdle.kamidummy.com"
          github="https://github.com/KamiDummy/Lovdle"
        />
        <ProjectCard
          eager
          image_url="/projects/snoopify.webp"
          alt="snoopify preview"
          description="spotify themed music app, with music playback, realtime music activity and chat between users "
          title="Snoopify"
          tags={["express", "react", "socketio", "mongodb", "shadcn", "clerk"]}
          liveUrl="https://snoopify.kamidummy.com"
          github="https://github.com/KamiDummy/snoopify"
        />
      </div>
    </section>
  );
}
