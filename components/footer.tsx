import Github from "./icons/github";

export default function Footer() {
  return (
    <footer className="border-dashed border-foreground border-2  flex h-auto flex-col items-center justify-center gap-y-3 rounded-lg p-5 text-sm md:flex-row md:justify-between md:gap-y-0">
      <div>© 2026 Artur Kamus</div>
      <div>
        <div className="flex gap-x-3">
          <Github />
          <Github />
          <Github />
          <Github />
        </div>
      </div>
    </footer>
  );
}
