"use client";
import { useState } from "react";
import MailIcon from "@/components/icons/mail";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const email = "contact@arturkamus.dev";

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 1000);
    } catch {}
  }

  return (
    <button type="button" className="inline-flex hover:text-primary" onClick={copyEmail}>
      <MailIcon className="mr-2" />
      <span aria-live="polite" className="font-extrabold ml-1 font-heading">
        {copied ? "Copied!" : "Email"}
      </span>
    </button>
  );
}
