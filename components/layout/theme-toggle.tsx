"use client";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import Moon from "@/components/icons/moon";
import Sun from "@/components/icons/sun";
export default function ThemeToggle({ className }: { className: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      size="icon-lg"
      variant="ghost"
      aria-label="Toggle theme"
      className={className}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Moon className={`size-full hidden dark:block`} />
      <Sun className={"size-full dark:hidden"} />
    </Button>
  );
}
