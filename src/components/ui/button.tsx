import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border-[1.5px] font-body font-semibold leading-none no-underline transition-[transform,background-color,border-color,color] duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-signal disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        wa: "border-wa bg-wa text-[#F7F5EF] hover:border-wa-hover hover:bg-wa-hover",
        escura:
          "border-ink bg-ink text-on-night hover:border-ink/80 hover:bg-night-2",
        glass:
          "border-white/15 bg-[rgba(22,22,22,0.65)] text-paper backdrop-blur-md hover:border-white/30 hover:bg-[rgba(22,22,22,0.8)]",
        ghost:
          "border-ink/20 bg-transparent text-ink hover:border-ink/50 hover:bg-paper-2",
        claro:
          "border-on-night/16 bg-transparent text-on-night hover:border-on-night/70 hover:bg-on-night/8",
      },
      size: {
        sm: "min-h-11 px-3.5 py-2.5 text-[0.9rem]",
        md: "min-h-11 px-5 py-3.5 text-[0.98rem]",
        lg: "min-h-12 px-6 py-4 text-[1.02rem]",
        xl: "min-h-13 px-7 py-5 text-[1.08rem]",
      },
    },
    defaultVariants: { variant: "ghost", size: "md" },
  },
);

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { buttonVariants };
