import Link from "next/link";
import ThemeToggle from "./theme-toggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-24 items-center justify-between px-3 pb-10 backdrop-blur-[10px] [mask:linear-gradient(#000,#000,#0000)]">
      <nav className="flex gap-3 sm:gap-6 ">
        <Link
          href="/"
          className="transition-colors text-1xl sm:text-2xl md:text-3xl  hover:text-muted-foreground font-heading font-extrabold  tracking-wide"
        >
          home
        </Link>
        <Link
          href="/projects"
          className=" transition-colors text-1xl sm:text-2xl md:text-3xl  hover:text-muted-foreground font-heading font-extrabold  tracking-wide"
        >
          projects
        </Link>
        <Link
          href="/achievements"
          className="transition-colors text-1xl sm:text-2xl md:text-3xl  hover:text-muted-foreground font-heading font-extrabold tracking-wide"
        >
          achievements
        </Link>
      </nav>
      <ThemeToggle className="size-8 sm:size-9" />
    </header>
  );
}
