import { Separator } from "./ui/separator";
import Github from "./icons/github";
import Linkedin from "./icons/linkedin";
import CopyEmail from "./copy-email";
import PixelSeparator from "./pixel-separator";

export default function Socials() {
  return (
    <div className="flex gap-4">
      <a href="https://github.com/kamidummy" className="inline-flex hover:text-primary">
        {/* ADD Resume */}
        <Github className="mr-2" />
        <span className=" ml-1 font-2xl font-extrabold font-heading">Github</span>
      </a>
      <PixelSeparator orientation="vertical" />

      <a
        href="https://www.linkedin.com/in/artur-kamus-3486a2451/"
        className="inline-flex hover:text-primary"
      >
        <Linkedin className="mr-2" />
        <span className="font-extrabold ml-1 font-2xl font-heading">LinkedIn</span>
      </a>
      <PixelSeparator orientation="vertical" />
      <CopyEmail />
    </div>
  );
}
