import Github from "./icons/github";
import Linkedin from "./icons/linkedin";
import CopyEmail from "./copy-email";
import PixelSeparator from "./pixel-separator";
import Download from "./icons/download";
import { buttonVariants } from "./ui/button";
import { cn } from "cn";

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
        className="inline-flex hover:text-primary"
      >
        <Github className="mr-2" />
        <span className=" ml-1 font-2xl font-extrabold font-heading">Github</span>
      </a>
      <PixelSeparator orientation="vertical" />

      <a
        href="https://www.linkedin.com/in/artur-kamus-3486a2451/"
        className="inline-flex hover:text-primary"
        target="_blank"
      >
        <Linkedin className="mr-2" />
        <span className="font-extrabold ml-1 font-2xl font-heading">LinkedIn</span>
      </a>
      <PixelSeparator orientation="vertical" />
      <CopyEmail />
    </div>
  );
}
