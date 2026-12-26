import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative flex flex-col items-center overflow-x-clip px-4 pb-20 pt-32 text-center sm:pb-28 sm:pt-40">
      <div
        aria-hidden
        className="absolute left-1/2 top-24 h-64 w-[28rem] -translate-x-1/2 rounded-full bg-emerald-600/15 blur-3xl"
      />
      <p className="relative bg-gradient-to-r from-[#22e584] to-[#ff2d55] bg-clip-text font-display text-7xl sm:text-8xl font-bold text-transparent">
        404
      </p>
      <h1 className="relative mt-4 font-display text-2xl font-bold uppercase tracking-wide text-foreground">Page Not Found</h1>
      <p className="relative mt-3 max-w-md leading-relaxed text-muted-foreground">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className={`${buttonVariants({ size: "lg" })} relative mt-8`}>
        <ArrowLeft aria-hidden /> Back to Home
      </Link>
    </div>
  );
}
