import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.07em]",
  {
    variants: {
      variant: {
        neutra: "border-ink/28 text-muted",
        proprio: "border-dashed border-ink/28 text-muted",
        disponivel: "border-live/40 bg-live/8 text-live",
      },
    },
    defaultVariants: { variant: "neutra" },
  },
);

export interface BadgeProps
  extends React.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { badgeVariants };
