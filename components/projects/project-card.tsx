import Image from "next/image";
import Github from "@/components/icons/github";
import type { OpenSourceProject } from "@/types";

type ProjectCardProps = OpenSourceProject & { eager?: boolean };

export default function ProjectCard({
  image_url,
  alt,
  title,
  description,
  tags,
  liveUrl,
  github,
  eager,
}: ProjectCardProps) {
  return (
    <div className=" relative bg-card hover:border-foreground border-card flex flex-col border hover:scale-101 overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl has-focus-visible:ring-2 has-focus-visible:ring-ring  p-5">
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
        <h3 className="font-heading font-extrabold text-2xl sm:text-3xl my-3">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 "
          >
            {title}
          </a>
        </h3>

        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} on GitHub`}
            className="relative z-8 hover:text-primary"
          >
            <Github />
          </a>
        )}
      </div>

      <p className="mb-3">{description}</p>
      <div className="mt-auto">
        {tags.map((tag) => (
          <span className="text-xs font-mono" key={tag}>
            {tag + " "}
          </span>
        ))}
      </div>
    </div>
  );
}
