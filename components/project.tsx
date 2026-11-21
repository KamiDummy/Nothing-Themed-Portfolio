import Image from "next/image";
import { Button } from "./ui/button";
import Github from "./icons/github";

interface ProjectProps {
  src: string;
  alt: string;
  name: string;
  description: string;
  tags: string[];
}

export default function ProjectCard({ src, alt, name, description, tags }: ProjectProps) {
  return (
    <a className="border-foreground border-dotted border-2  group block overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl focus:outline-none  p-5">
      <div className="overflow-hidden ">
        <Image
          src={src}
          alt={alt}
          height={550}
          width={300}
          className="aspect-video w-full border-dotted border border-foreground"
        />
      </div>

      <div className="flex justify-between items-center ">
        <h3 className="text-foreground font-heading font-extrabold text-3xl my-3">{name}</h3>
        <div className="grid grid-cols-2 gap-3 ">
          {/* TODO: demo icon and href */}
          <Github />
          <Github />
        </div>
      </div>

      <p>{description}</p>
      <div>
        {tags.map((tag) => (
          <span className="font-extrabold text-xs font-heading" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
}
