import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { Mail } from "lucide-react";
import { Separator } from "./ui/separator";

export default function Socials() {
  return (
    <div className="flex gap-4">
      <a href="https://github.com" className="inline-flex hover:text-primary">
        {/* TODO: STYLE THE SEPARATORS ADD IMAGE */}
        <IconBrandGithub />
        <span className="font-extrabold ml-1 font-2xl font-heading">Github</span>
      </a>
      <Separator orientation="vertical" />

      <a href="https://github.com" className="inline-flex hover:text-primary">
        <IconBrandLinkedin />
        <span className="font-extrabold ml-1 font-2xl font-heading">LinkedIn</span>
      </a>
      <Separator orientation="vertical" />
      <a href="https://github.com" className="inline-flex hover:text-primary">
        <Mail /> <span className="font-extrabold ml-1 font-2xl font-heading">Email</span>
      </a>
    </div>
  );
}
