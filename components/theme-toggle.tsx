"use client";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import Moon from "./icons/moon";
import Sun from "./icons/sun";
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      size="icon-lg"
      variant="ghost"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Moon className={`size-9 hidden dark:block`} />
      <Sun className={"size-9 dark:hidden"} />
    </Button>
  );
}
