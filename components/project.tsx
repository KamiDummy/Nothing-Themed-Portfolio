import Image from "next/image";

interface ProjectProps {
  src: string;
  alt: string;
  name: string;
  description: string;
  tags: string[];
}

export default function Project({ src, alt, name, description, tags }: ProjectProps) {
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

      <h3 className="text-foreground font-heading font-extrabold text-3xl my-3">{name}</h3>
      <p>{description}</p>
      <div>
        {tags.map((tag) => (
          <span className="font-extrabold text-xs font-heading" key={tag}>
            {tag}{" "}
          </span>
        ))}
      </div>
    </a>
  );
}
