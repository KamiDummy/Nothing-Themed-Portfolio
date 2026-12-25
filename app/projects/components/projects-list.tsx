import ProjectCard from "@/components/projects/project-card";
import type { OpenSourceProject } from "@/types";

export default function ProjectsList() {
  const projects: OpenSourceProject[] = [
    {
      title: "Lovdle",
      description:
        "a daily word game where every answer is a compliment, with accounts, automated tests and deploys, and ai hints coming soon",
      tags: ["next.js", "express", "postgres", "prisma", "docker"],
      github: "https://github.com/KamiDummy/Lovdle",
      liveUrl: "https://lovdle.kamidummy.com",
      alt: "lovdle preview",
      image_url: "/projects/lovdle.webp",
    },
    {
      title: "NotALawyer",
      description:
        "an application that uses self hosted ai to read an uploaded document, query the law vector database and reference it in the document, made in a team for the AMD Developer Hackathon Act III",
      tags: ["fastapi", "react", "postgres", "pgvector"],
      github: "https://github.com/KamiDummy/amd-act-3",
      liveUrl:
        "https://lablab.build/ai-hackathons/amd-developer-hackathon-act-iii/tigran-arturovich/notalawyer",
      alt: "NotALawyer preview",
      image_url: "/projects/notalawyer.webp",
    },
    {
      image_url: "/projects/portfolio.webp",
      alt: "portfolio website preview",
      description: "nothing themed portfolio website written in next.js",
      title: "Nothing Portfolio",
      tags: ["next.js", "tailwind"],
      liveUrl: "https://github.com/KamiDummy/Nothing-Themed-Portfolio",
    },
    {
      image_url: "/projects/snoopify.webp",
      alt: "snoopify preview",
      description:
        "spotify themed music app, with music playback, realtime music activity and chat between users ",
      title: "Snoopify",
      tags: ["express", "react", "socketio", "mongodb", "shadcn", "clerk"],
      liveUrl: "https://snoopify.kamidummy.com",
      github: "https://github.com/KamiDummy/snoopify",
    },
    {
      title: "Blog App",
      description:
        "blog app made in fastapi, using postgres and serving jinja2 html templates, auth, file uploads, pagination, aws s3 and tests ",
      alt: "Blog app preview",
      tags: ["fastapi", "postgres", "sqlalchemy", "jinja2", "aws"],
      github: "https://github.com/KamiDummy/blog_app",
      liveUrl: "https://blog.kamidummy.com",
      image_url: "/projects/blog.webp",
    },
    {
      title: "Adventure Game",
      description: "a simple adventure game that utilizes ai to generate adventures on the go",
      tags: ["fastapi", "react", "langchain", "sqlalchemy"],
      github: "https://github.com/KamiDummy/adventure_game_ai",
      liveUrl: "https://adventure.kamidummy.com",
      alt: "adventure game preview",
      image_url: "/projects/adventure.webp",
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
