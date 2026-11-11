import { IconBrandPython } from "@tabler/icons-react";

export default function StackBox({ stack }) {
  return (
    <div className="flex flex-col border-dotted border-2 border-foreground items-center justify-center gap-3 py-3">
      <IconBrandPython className="text-foreground" />
      <p className="font-extrabold text-lg font-heading hidden md:block">{stack}</p>
    </div>
  );
}
