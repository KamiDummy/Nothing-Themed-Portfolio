import ProjectCard from "@/components/projects/project-card";
import type { Project } from "@/types";

export default function ProjectsList() {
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
      title: "Blog App",
      description:
        "Blog app made in fastapi, using postgres and serving jinja2 html templates, auth, file uploads, pagination, aws s3 and tests ",
      alt: "Blog app preview",
      tags: ["fastapi", "postgres", "sqlalchemy", "jinja2", "aws"],
      github: "https://github.com/KamiDummy/blog_app",
      liveUrl: "https://blog.kamidummy.com",
      image_url: "/projects/blog.webp",
    },
    {
      title: "Adventure Game",
      description: "A simple adventure game that utilizes ai to generate adventures on the go",
      tags: ["fastapi", "react", "langchain", "sqlalchemy"],
      github: "https://github.com/KamiDummy/adventure_game_ai",
      liveUrl: "https://adventure.kamidummy.com",
      alt: "adventure game preview",
      image_url: "/projects/adventure.webp",
    },
    {
      title: "NotALawyer",
      description:
        "An application that uses self hosted ai to read an uploaded document, query the law vector database and reference it in the document",
      tags: ["fastapi", "react", "postgres", "pgvector"],
      github: "https://github.com/KamiDummy/amd-act-3",
      liveUrl: "https://amd.kamidummy.com",
      alt: "NotALawyer preview",
      image_url: "/projects/notalawyer.webp",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map(({ title, description, tags, github, liveUrl, image_url, alt }, index) => (
        <ProjectCard
          eager={index < 3}
          title={title}
          description={description}
          alt={alt}
          image_url={image_url}
          tags={tags}
          key={title}
          github={github}
          liveUrl={liveUrl}
        />
      ))}
    </div>
  );
}
