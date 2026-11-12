import { ComponentType } from "react";
interface StackBoxProps {
  icon: ComponentType<{ className?: string }>;
  stack: string;
}

export default function StackBox({ icon: Icon, stack }: StackBoxProps) {
  return (
    <div className="flex flex-col border-dotted border-2 border-foreground items-center justify-center gap-3 py-3">
      <Icon className="text-foreground size-9" />
      <p className="font-extrabold text-lg font-heading hidden md:block">{stack}</p>
    </div>
  );
}
