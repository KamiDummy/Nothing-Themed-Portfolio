import ProjectCard from "@/components/project-card";
import type { Project } from "../types";

export default function Projects() {
  const projects: Project[] = [
    {
      image_url: "/projects/portfolio.webp",
      alt: "portfolio website preview",
      description:
        "nothing themed portfolio website, written in next.js without any ai written code",
      title: "Nothing Portfolio",
      tags: ["next.js", "tailwind"],
      liveUrl: "#",
      github: "https://github.com/KamiDummy/Nothing-Themed-Portfolio",
    },
    {
      image_url: "/projects/snoopify.webp",
      alt: "snoopify preview",
      description:
        "Spotify themed music app, with music playback, realtime music activity and chat between users ",
      title: "Snoopify",
      tags: ["express", "react", "socketio", "mongodb", "shadcn", "clerk"],
      liveUrl: "https://snoopify.kamidummy.com",
      github: "https://github.com/KamiDummy/snoopify",
    },
    {
      title: "Snoopify2",
      description: "Spotify clone",
      tags: ["fastapi, socketio"],
      github: "",
      liveUrl: "",
      alt: "",
      image_url: "/projects/snoopify.webp",
    },
    {
      title: "Snoopify3",
      description: "Spotify clone",
      tags: ["fastapi, socketio"],
      github: "",
      liveUrl: "",
      alt: "",
      image_url: "/projects/snoopify.webp",
    },
  ];
  return (
    <div className="space-y-8">
      <h1 className=" font-heading font-extrabold text-6xl">Projects</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ title, description, tags, github, liveUrl, image_url }) => (
          <ProjectCard
            title={title}
            description={description}
            alt={title}
            image_url={image_url}
            tags={tags}
            key={title}
            github={github}
            liveUrl={liveUrl}
          />
        ))}
      </div>
    </div>
  );
}
