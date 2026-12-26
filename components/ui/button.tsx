import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Pill button with green→red glow gradient
const buttonVariants = cva(
  "group/btn relative isolate inline-flex max-w-full items-center justify-center gap-2 overflow-hidden whitespace-normal rounded-full text-center text-sm font-semibold tracking-[0.01em] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:relative [&_svg]:z-10 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:scale-110",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-emerald-500 via-green-500 to-[#ff2d55] bg-[length:180%_100%] bg-left text-white shadow-[0_12px_34px_-8px_rgba(34,229,132,0.7),inset_0_1px_0_rgba(255,255,255,0.4)] ring-1 ring-white/25 before:absolute before:inset-0 before:-translate-x-[130%] before:bg-gradient-to-r before:from-transparent before:via-white/35 before:to-transparent before:transition-transform before:duration-700 before:ease-out hover:-translate-y-0.5 hover:bg-right hover:shadow-[0_20px_46px_-10px_rgba(255,45,85,0.8),inset_0_1px_0_rgba(255,255,255,0.45)] hover:before:translate-x-[130%]",
        outline:
          "border border-white/15 bg-white/[0.06] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md before:absolute before:inset-0 before:-translate-x-[130%] before:bg-gradient-to-r before:from-transparent before:via-emerald-400/20 before:to-transparent before:transition-transform before:duration-700 hover:-translate-y-0.5 hover:border-emerald-400/70 hover:bg-white/10 hover:shadow-[0_16px_40px_-14px_rgba(34,229,132,0.7)] hover:before:translate-x-[130%]",
        ghost: "text-muted-foreground hover:-translate-y-0.5 hover:bg-white/10 hover:text-foreground",
      },
      size: {
        default: "min-h-11 px-6 py-2.5",
        sm: "min-h-11 px-4 py-2 text-[13px]",
        lg: "min-h-12 px-6 py-3 text-base sm:px-8",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
