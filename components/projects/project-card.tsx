import Image from "next/image";
import Github from "@/components/icons/github";

interface ProjectProps {
  title: string;
  alt: string;
  description: string;
  tags: string[];
  github?: string;
  liveUrl: string;
  image_url: string;
  eager?: boolean;
}

export default function ProjectCard({
  image_url,
  alt,
  title,
  description,
  tags,
  liveUrl,
  github,
  eager,
}: ProjectProps) {
  return (
    <div className=" relative bg-card hover:border-foreground border-card  border  block hover:scale-101 overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl has-focus-visible:ring-2 has-focus-visible:ring-ring  p-5">
      <div className="overflow-hidden ">
        <Image
          src={image_url}
          alt={alt}
          width={1920}
          height={1080}
          sizes="(min-width: 768px) 50vw, 100vw"
          loading={eager ? "eager" : "lazy"}
          className="aspect-video w-full object-cover"
        />
      </div>

      <div className="flex justify-between items-center ">
        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl my-3">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 "
          >
            {title}
          </a>
        </h2>

        {github && (
          <a
            href={github}
            aria-label={`${title} on GitHub`}
            className="relative z-8 hover:text-primary"
          >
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
    </div>
  );
}
