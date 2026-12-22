// components/ui/button.tsx
import * as React from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-ring/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-b from-[#7C3AED] to-[#4C1D95] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] border border-[#8B5CF6]/50 hover:from-[#8B5CF6] hover:to-[#6D28D9] transition-all",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-border/80 bg-background/40 backdrop-blur-md hover:bg-secondary/50 hover:border-primary/50 hover:text-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-secondary/70 hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2 has-[>svg]:px-4",
        sm: "h-8 px-3 text-xs has-[>svg]:px-2.5",
        lg: "h-12 px-7 text-base has-[>svg]:px-6",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

type ButtonProps = Omit<ButtonPrimitive.Props, "nativeButton"> &
  VariantProps<typeof buttonVariants> & {
    /**
     * When true, renders the child element (e.g. <a>) instead of a native
     * <button>. Automatically sets `nativeButton={false}` for Base UI.
     */
    asChild?: boolean;
  };

function Button({
  className,
  variant,
  size,
  asChild,
  children,
  ...props
}: ButtonProps) {
  const Comp = ButtonPrimitive as React.ComponentType<
    ButtonPrimitive.Props & { nativeButton?: boolean }
  >;

  // If asChild, pass the child as render target and disable nativeButton
  if (asChild && React.isValidElement(children)) {
    return (
      <Comp
        data-slot="button"
        className={cn(buttonVariants({ variant, size, className }))}
        nativeButton={false}
        render={children}
        {...props}
      />
    );
  }

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </Comp>
  );
}

export { Button, buttonVariants };