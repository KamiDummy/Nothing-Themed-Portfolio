import ThemeToggle from "@/components/layout/theme-toggle";
import NavLink from "@/components/layout/nav-link";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex  flex-wrap h-24 items-center justify-between px-3 pb-10 backdrop-blur-[10px] [mask:linear-gradient(#000,#000,#0000)]">
      <nav className="flex gap-3 sm:gap-6 ">
        <NavLink href="/">home</NavLink>
        <NavLink href="/projects">projects</NavLink>
        <NavLink href="/achievements">achievements</NavLink>
      </nav>
      <ThemeToggle className="size-6 sm:size-7 md:size-9" />
    </header>
  );
}
