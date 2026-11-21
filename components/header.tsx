import Link from "next/link";
import ThemeToggle from "./theme-toggle";

export default function Header() {
  return (
    <header className="w-full sticky top-0 z-10 px-3 py-3 sm:py-4  flex items-center justify-between">
      <nav className="flex gap-3 sm:gap-6 ">
        <Link
          href="/"
          className=" transition-colors text-2xl sm:text-3xl font-heading  hover:text-muted-foreground"
        >
          home
        </Link>
        <Link
          href="/projects"
          className=" transition-colors text-2xl sm:text-3xl font-heading hover:text-muted-foreground"
        >
          projects
        </Link>
        <Link
          href="/studies"
          className=" transition-colors text-2xl sm:text-3xl font-heading hover:text-muted-foreground"
        >
          studies
        </Link>
      </nav>
      <ThemeToggle />{" "}
    </header>
  );
}
