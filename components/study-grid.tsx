import Link from "next/link";
import Study from "./study-box";
// TODO: add better styling and interactivity
export default function StudyGrid() {
  return (
    <section>
      <div className="flex justify-between mb-2">
        <h2 className="text-3xl font-extrabold font-heading">My studies</h2>
        <Link
          href="/studies"
          className="underline text-xl font-extrabold font-heading hover:text-primary"
        >
          View more
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Study src="/projects/snoopify.webp" alt="snoopify preview" name="Snoopify" />
        <Study src="/projects/snoopify.webp" alt="snoopify preview" name="Snoopify" />
      </div>
    </section>
  );
}
