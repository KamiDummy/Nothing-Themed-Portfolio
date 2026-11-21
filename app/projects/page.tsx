import ProjectCard from "@/components/project-card";
import type { Project } from "../types";

export default function Projects() {
  const projects: Project[] = [
    {
      title: "Snoopify",
      description: "Spotify clone",
      tags: ["fastapi, socketio"],
      github: "",
      liveUrl: "",
      image_url: "/projects/snoopify.webp",
    },
    {
      title: "Snoopify2",
      description: "Spotify clone",
      tags: ["fastapi, socketio"],
      github: "",
      liveUrl: "",
      image_url: "/projects/snoopify.webp",
    },
    {
      title: "Snoopify3",
      description: "Spotify clone",
      tags: ["fastapi, socketio"],
      github: "",
      liveUrl: "",
      image_url: "/projects/snoopify.webp",
    },
    {
      title: "Snoopify4",
      description: "Spotify clone",
      tags: ["fastapi, socketio"],
      github: "",
      liveUrl: "",
      image_url: "/projects/snoopify.webp",
    },
  ];
  return (
    <div className="space-y-8">
      <h1 className="text-foreground font-heading font-extrabold text-6xl">Projects</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ title, description, tags, github, liveUrl, image_url }) => (
          <ProjectCard
            name={title}
            description={description}
            alt={title}
            src={image_url}
            tags={tags}
            key={title}
          />
        ))}
      </div>
    </div>
  );
}
