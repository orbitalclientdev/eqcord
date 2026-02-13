import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "primary" | "destructive" | "ghost" | "outline";
    size?: "default" | "sm" | "lg" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dc-accent disabled:pointer-events-none disabled:opacity-50",
                    {
                        "bg-dc-bg-chat-input text-dc-text-primary hover:bg-dc-hover":
                            variant === "default",
                        "bg-dc-accent text-white hover:bg-dc-accent-hover":
                            variant === "primary",
                        "bg-dc-red text-white hover:bg-red-600":
                            variant === "destructive",
                        "hover:bg-dc-hover text-dc-text-secondary hover:text-dc-text-primary":
                            variant === "ghost",
                        "border border-dc-border bg-transparent hover:bg-dc-hover text-dc-text-primary":
                            variant === "outline",
                    },
                    {
                        "h-10 px-4 py-2": size === "default",
                        "h-8 px-3 text-xs": size === "sm",
                        "h-11 px-8": size === "lg",
                        "h-10 w-10": size === "icon",
                    },
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";

export { Button };
