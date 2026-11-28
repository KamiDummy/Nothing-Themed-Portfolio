"use client";
import { useState } from "react";
import MailIcon from "./icons/mail";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const email = "krosh.inci@gmail.com";

  function copyEmail() {
    setCopied(true);
    navigator.clipboard.writeText(email);

    setTimeout(() => {
      setCopied(false);
    }, 1000);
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
