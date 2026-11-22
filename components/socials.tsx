import { Separator } from "./ui/separator";
import Github from "./icons/github";
import Linkedin from "./icons/linkedin";
import CopyEmail from "./copy-email";

export default function Socials() {
  return (
    <div className="flex gap-4">
      <a href="https://github.com/kamidummy" className="inline-flex hover:text-primary">
        {/* TODO: STYLE THE SEPARATORS ADD IMAGE */}
        <Github className="mr-2" />
        <span className=" ml-1 font-2xl font-extrabold font-heading">Github</span>
      </a>
      <Separator orientation="vertical" />

      <a
        href="https://www.linkedin.com/in/artur-kamus-3486a2451/"
        className="inline-flex hover:text-primary"
      >
        <Linkedin className="mr-2" />
        <span className="font-extrabold ml-1 font-2xl font-heading">LinkedIn</span>
      </a>
      <Separator orientation="vertical" />
      <CopyEmail />
    </div>
  );
}
