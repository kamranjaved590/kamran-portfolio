import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Simple pill button: solid amber primary, plain outline secondary
const buttonVariants = cva(
  "group/btn relative isolate inline-flex max-w-full items-center justify-center gap-2 overflow-hidden whitespace-normal rounded-full text-center text-sm font-semibold tracking-[0.01em] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:relative [&_svg]:z-10 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:scale-110",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-amber-400",
        outline:
          "border border-white/20 bg-transparent text-foreground hover:border-primary hover:text-primary",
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
