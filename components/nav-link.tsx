"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  href: string;
  children: string;
}

export default function NavLink({ href, children }: NavLinkProps) {
  const pathName = usePathname();
  const isActive = href === "/" ? pathName === "/" : pathName.startsWith(href);
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className="transition-colors  text-lg sm:text-2xl md:text-3xl hover:text-muted-foreground font-heading font-extrabold tracking-wide aria-[current=page]:text-primary  underline-offset-8"
    >
      {children}
    </Link>
  );
}
