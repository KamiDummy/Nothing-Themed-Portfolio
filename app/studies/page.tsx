import type { Studies } from "../types";
import StudyCard from "@/components/study-card";

export default function Studies() {
  const studies: Studies[] = [
    {
      src: "/projects/snoopify.webp",
      alt: "snoopify preview",
      name: "FCC",
      href: "https://google.com",
    },
    {
      src: "/projects/snoopify.webp",
      alt: "snoopify preview",
      name: "Diploma",
      href: "https://google.com",
    },
  ];
  return (
    <div className="space-y-8">
      <h1 className="text-foreground font-heading font-extrabold text-6xl">Studies</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {studies.map(({ src, alt, name, href }) => (
          <StudyCard name={name} alt={alt} src={src} key={name} href={href} />
        ))}
      </div>
    </div>
  );
}
