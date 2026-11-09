import Link from "next/link";
import Moon from "./icons/moon";

export default function Header() {
  return (
    <header className="w-full px-3 py-4 items-center flex justify-between">
      <nav className="flex gap-6 ">
        <Link
          href="/home"
          className="text-foreground transition-colors text-3xl font-heading font-extrabold  hover:text-muted-foreground"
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
      <Moon className="size-8 text-foreground hover:text-primary" />
    </header>
  );
}
