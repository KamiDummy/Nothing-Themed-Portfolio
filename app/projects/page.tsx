import ProjectCard from "@/components/project";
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
      title: "Snoopify",
      description: "Spotify clone",
      tags: ["fastapi, socketio"],
      github: "",
      liveUrl: "",
      image_url: "/projects/snoopify.webp",
    },
    {
      title: "Snoopify",
      description: "Spotify clone",
      tags: ["fastapi, socketio"],
      github: "",
      liveUrl: "",
      image_url: "/projects/snoopify.webp",
    },
    {
      title: "Snoopify",
      description: "Spotify clone",
      tags: ["fastapi, socketio"],
      github: "",
      liveUrl: "",
      image_url: "/projects/snoopify.webp",
    },
  ];
  return (
    <div className="flex flex-wrap">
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
  );
}
