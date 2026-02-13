"use client";

import { cn } from "@/lib/utils";
import { useRef, useEffect, ReactNode } from "react";

interface ScrollAreaProps {
    children: ReactNode;
    className?: string;
    autoScroll?: boolean;
}

export const ScrollArea = ({ children, className, autoScroll = false }: ScrollAreaProps) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (autoScroll && scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    });

    return (
        <div
            ref={scrollRef}
            className={cn("overflow-y-auto", className)}
        >
            {children}
        </div>
    );
};
