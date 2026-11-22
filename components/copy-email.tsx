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
    <a className="inline-flex hover:text-primary cursor-pointer" onClick={copyEmail}>
      <MailIcon className="mr-2" />
      <span className="font-extrabold ml-1 font-2xl font-heading">
        {copied ? "Copied!" : "Email"}
      </span>
    </a>
  );
}
