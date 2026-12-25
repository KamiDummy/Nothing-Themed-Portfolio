import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { ProfessionalProject } from "@/types";

export default function ProfessionalCard({
  title,
  year,
  description,
  details,
  tags,
  liveUrl,
}: ProfessionalProject) {
  function renderTags() {
    return tags.map((tag) => (
      <span className="text-xs font-mono" key={tag}>
        {tag + " "}
      </span>
    ));
  }

  return (
    <Dialog>
      <div className="relative flex flex-col border border-card bg-card p-5 shadow-lg transition-all duration-300 hover:scale-101 hover:border-foreground hover:shadow-xl has-focus-visible:ring-2 has-focus-visible:ring-ring">
        <div className="flex justify-between gap-4 font-mono text-sm">
          <span>{year}</span>
          {liveUrl && <span className="text-primary">live site</span>}
        </div>
        <h3 className="my-3 font-heading text-2xl font-extrabold sm:text-3xl">
          <DialogTrigger className="text-left outline-none after:absolute after:inset-0">
            {title}
          </DialogTrigger>
        </h3>
        <p className="mb-4">{description}</p>
        <div className="mt-auto">{renderTags()}</div>
      </div>

      <DialogContent>
        <DialogHeader className="pr-10">
          <DialogTitle>{title}</DialogTitle>
          <p className="font-mono text-sm">{year}</p>
        </DialogHeader>
        <div className="space-y-6 overflow-y-auto">
          <DialogDescription>{description}</DialogDescription>
          <dl className="space-y-4">
            {details.map(({ label, text }) => (
              <div key={label} className="grid gap-x-6 sm:grid-cols-[8rem_1fr]">
                <dt className="font-heading text-lg font-extrabold text-primary">{label}</dt>
                <dd className="leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <DialogFooter>
          <div>{renderTags()}</div>
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "lg" })}
            >
              Visit site
            </a>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
