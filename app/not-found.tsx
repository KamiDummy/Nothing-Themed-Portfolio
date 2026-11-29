import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};
export default function NotFound() {
  return (
    <main className="flex-1 items-center justify-center flex px-0 py-8 md:px-5">
      <div className="flex items-center justify-center ">
        <div className="flex flex-col justify-center items-center">
          <h1 className="font-heading font-extrabold text-9xl mb-10">404</h1>
          <Link href="/" className={cn(buttonVariants({ variant: "dot-matrix" }))}>
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
