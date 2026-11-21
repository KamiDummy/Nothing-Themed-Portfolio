import Link from "next/link";
import ThemeToggle from "./theme-toggle";

export default function Header() {
  return (
    <header className="w-full sticky top-0 z-10 px-3 py-3 sm:py-4  flex items-center justify-between">
      <nav className="flex gap-3 sm:gap-6 ">
        <Link
          href="/"
          className="transition-colors text-2xl sm:text-3xl  hover:text-muted-foreground font-heading font-extrabold  tracking-wide"
        >
          home
        </Link>
        <Link
          href="/projects"
          className=" transition-colors text-2xl sm:text-3xl  hover:text-muted-foreground font-heading font-extrabold  tracking-wide"
        >
          projects
        </Link>
        <Link
          href="/studies"
          className="transition-colors text-2xl sm:text-3xl  hover:text-muted-foreground font-heading font-extrabold tracking-wide"
        >
          studies
        </Link>
      </nav>
      <ThemeToggle />{" "}
    </header>
  );
}
