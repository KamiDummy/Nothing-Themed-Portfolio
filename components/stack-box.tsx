import { IconBrandPython } from "@tabler/icons-react";
import TypeScript from "./icons/typescript";
import ReactIcon from "./icons/react";
import Tailwind from "./icons/tailwind";

export default function StackBox({ stack }) {
  return (
    <div className="flex flex-col border-dotted border-2 border-foreground items-center justify-center gap-3 py-3">
      <Tailwind className="text-foreground size-9" />
      <p className="font-extrabold text-lg font-heading hidden md:block">{stack}</p>
    </div>
  );
}
