import Github from "@/components/icons/github";
import Linkedin from "@/components/icons/linkedin";
import CopyEmail from "@/components/home/copy-email";
import PixelSeparator from "@/components/ui/pixel-separator";
import Download from "@/components/icons/download";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Socials() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <a
        href="/artur-kamus.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants())}
      >
        <Download /> Resume
      </a>
      <PixelSeparator orientation="vertical" />
      <a
        href="https://github.com/kamidummy"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex hover:text-primary"
      >
        <Github className="mr-2" />
        <span className=" ml-1 font-extrabold font-heading">Github</span>
      </a>
      <PixelSeparator orientation="vertical" />

      <a
        href="https://www.linkedin.com/in/arturkamus/"
        className="inline-flex hover:text-primary"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Linkedin className="mr-2" />
        <span className="font-extrabold ml-1 font-heading">LinkedIn</span>
      </a>
      <PixelSeparator orientation="vertical" />
      <CopyEmail />
    </div>
  );
}
