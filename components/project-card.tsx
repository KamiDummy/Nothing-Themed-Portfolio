import Image from "next/image";
import Github from "./icons/github";

interface ProjectProps {
  src: string;
  alt: string;
  name: string;
  description: string;
  tags: string[];
  website: string;
  github?: string;
}

export default function ProjectCard({
  src,
  alt,
  name,
  description,
  tags,
  website,
  github,
}: ProjectProps) {
  return (
    <div className=" relative  bg-card hover:border-foreground border-card  border  block hover:scale-101 overflow-hidden rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl focus:outline-none  p-5">
      <div className="overflow-hidden ">
        <Image src={src} alt={alt} height={550} width={300} className="aspect-video w-full " />
      </div>

      <div className="flex justify-between items-center ">
        <h3 className="font-heading font-extrabold text-3xl my-3">{name}</h3>

        {github && (
          <a href={github} className="relative z-8 hover:text-primary">
            <Github />
          </a>
        )}
      </div>

      <p>{description}</p>
      <div className="mt-3">
        {tags.map((tag) => (
          <span className="text-xs font-mono" key={tag}>
            {tag + " "}
          </span>
        ))}
      </div>
      <a href={website} className="hover:text-primary after:absolute after:inset-0"></a>
    </div>
  );
}
