import { ComponentType } from "react";
interface StackBoxProps {
  icon: ComponentType<{ className?: string }>;
  stack: string;
}

export default function StackBox({ icon: Icon, stack }: StackBoxProps) {
  return (
    <div className="flex flex-col bg-card items-center justify-center gap-3 py-3">
      <Icon className=" size-9" />
      <p className="text-lg font-mono sr-only md:not-sr-only">{stack}</p>
    </div>
  );
}
