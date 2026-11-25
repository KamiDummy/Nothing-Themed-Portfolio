import Link from "next/link";
import ProjectCard from "./project-card";
// TODO: add better styling and interactivity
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
          image_url="/projects/portfolio.webp"
          alt="portfolio website preview"
          description="nothing themed portfolio website, written in next.js without any ai written code"
          title="Nothing Portfolio"
          tags={["next.js", "tailwind"]}
          liveUrl="#"
          github="https://github.com/KamiDummy/Nothing-Themed-Portfolio"
        />
        <ProjectCard
          image_url="/projects/snoopify.webp"
          alt="snoopify preview"
          description="Spotify themed music app, with music playback, realtime music activity and chat between users "
          title="Snoopify"
          tags={["express", "react", "socketio", "mongodb", "shadcn", "clerk"]}
          liveUrl="https://snoopify.kamidummy.com"
          github="https://github.com/KamiDummy/snoopify"
        />
      </div>
    </section>
  );
}
