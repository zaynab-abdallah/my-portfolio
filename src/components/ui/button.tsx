import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-border bg-transparent text-foreground hover:bg-secondary hover:border-primary/50",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-secondary hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        hero: "bg-primary text-primary-foreground font-semibold hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)] hover:-translate-y-0.5",
        heroOutline: "border-2 border-primary/50 bg-transparent text-primary hover:bg-primary/10 hover:border-primary font-semibold",
        // T2.4 design-system variants (T2.3 tokens). They replace the base transition-all
        // with color/shadow/transform only; the lift is skipped under reduced motion.
        brand:
          "bg-primary text-primary-foreground font-semibold shadow-soft transition-[color,background-color,border-color,box-shadow,transform] duration-base ease-out-soft hover:shadow-glow motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0",
        brandOutline:
          "border border-primary/40 bg-transparent text-primary font-semibold transition-[color,background-color,border-color,box-shadow,transform] duration-base ease-out-soft hover:border-primary/70 hover:bg-primary/10 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-lg px-8 text-base",
        xl: "h-14 rounded-lg px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    // T2.4: compound classes come after the size classes, so tailwind-merge drops the
    // size's rounded-md/rounded-lg and these two variants use the T2.3 control radius.
    compoundVariants: [
      { variant: ["brand", "brandOutline"], className: "rounded-[var(--radius-control)]" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
