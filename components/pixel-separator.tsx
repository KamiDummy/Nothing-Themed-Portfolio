import { cn } from "cn";

type PixelSeparatorProps = React.HTMLAttributes<HTMLDivElement> & {
  orientation?: "horizontal" | "vertical";
};

// A line of dots drawn with a repeating radial-gradient, so it fills any length.
// Dot color is currentColor; override with a text-* class.
export default function PixelSeparator({
  orientation = "horizontal",
  className,
  ...props
}: PixelSeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn(
        "shrink-0 text-foreground",
        "bg-[radial-gradient(circle,currentColor_1.5px,transparent_1.6px)] bg-size-[5px_5px] bg-center",
        orientation === "vertical" ? "w-1 self-stretch bg-repeat-y" : "h-1 w-full bg-repeat-x",
        className
      )}
      {...props}
    />
  );
}
