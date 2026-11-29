import Github from "@/components/icons/github";
import Linkedin from "@/components/icons/linkedin";
import MailIcon from "@/components/icons/mail";

export default function Footer() {
  return (
    <footer className="flex h-auto flex-col items-center justify-center gap-y-3 rounded-lg p-5 text-sm md:flex-row md:justify-between md:gap-y-0">
      <div className="font-mono">© 2026 Artur Kamus</div>
      <div className="flex gap-4">
        <a
          href="https://github.com/kamidummy"
          aria-label="GitHub"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex hover:text-primary"
        >
          <Github />
        </a>

        <a
          href="https://www.linkedin.com/in/artur-kamus-3486a2451/"
          aria-label="LinkedIn"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex hover:text-primary"
        >
          <Linkedin />
        </a>
        <a
          href="mailto:contact@arturkamus.dev"
          aria-label="Email"
          className="inline-flex hover:text-primary"
        >
          <MailIcon />
        </a>
      </div>
    </footer>
  );
}
