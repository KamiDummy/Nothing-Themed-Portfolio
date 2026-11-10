import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-screen flex items-center justify-center ">
      <div className="flex flex-col justify-center items-center">
        <p className="font-heading font-extrabold text-9xl mb-10">404</p>
        <Link href="/" className={cn(buttonVariants({ variant: "dot-matrix" }))}>
          Home
        </Link>
      </div>
    </div>
  );
}
