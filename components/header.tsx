import Link from "next/link";
import ThemeToggle from "./theme-toggle";

export default function Header() {
  return (
    <header className="w-full sticky top-0 z-10 px-3 py-4 items-center flex justify-between">
      <nav className="flex gap-6 ">
        <Link
          href="/"
          className="text-foreground transition-colors text-3xl font-heading  hover:text-muted-foreground"
        >
          home
        </Link>
        <Link
          href="/projects"
          className="text-foreground transition-colors text-3xl font-heading hover:text-muted-foreground"
        >
          projects
        </Link>
        <Link
          href="/studies"
          className="text-foreground transition-colors text-3xl font-heading hover:text-muted-foreground"
        >
          studies
        </Link>
      </nav>
      <ThemeToggle />
    </header>
  );
}
