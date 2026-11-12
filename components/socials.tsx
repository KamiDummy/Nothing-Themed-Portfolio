import { Separator } from "./ui/separator";
import Github from "./icons/github";
import Linkedin from "./icons/linkedin";
import MailIcon from "./icons/mail";

export default function Socials() {
  return (
    <div className="flex gap-4">
      <a href="https://github.com" className="inline-flex hover:text-primary">
        {/* TODO: STYLE THE SEPARATORS ADD IMAGE */}
        <Github className="mr-2" />
        <span className="font-extrabold ml-1 font-2xl font-heading">Github</span>
      </a>
      <Separator orientation="vertical" />

      <a href="https://github.com" className="inline-flex hover:text-primary">
        <Linkedin className="mr-2" />
        <span className="font-extrabold ml-1 font-2xl font-heading">LinkedIn</span>
      </a>
      <Separator orientation="vertical" />
      <a href="https://github.com" className="inline-flex hover:text-primary">
        <MailIcon className="mr-2" />
        <span className="font-extrabold ml-1 font-2xl font-heading">Email</span>
      </a>
    </div>
  );
}
