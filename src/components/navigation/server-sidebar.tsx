"use client";

import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useModal } from "@/hooks/use-modal-store";

interface ServerSidebarProps {
    servers: {
        id: string;
        name: string;
        imageUrl: string;
    }[];
    activeServerId?: string;
}

export const ServerSidebar = ({ servers, activeServerId }: ServerSidebarProps) => {
    const router = useRouter();
    const { onOpen } = useModal();

    return (
        <div className="flex h-full w-[72px] flex-col items-center space-y-2 bg-dc-server-bg py-3">
            {/* Home Button */}
            <button
                onClick={() => router.push("/me")}
                className="group relative mb-2 flex h-12 w-12 items-center justify-center overflow-hidden rounded-[24px] bg-dc-bg-primary transition-all hover:rounded-[16px] hover:bg-dc-accent"
            >
                <svg
                    className="h-6 w-6 text-dc-green transition-colors group-hover:text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M19.73 4.87l-3.98-.64-1.79-3.62a.5.5 0 00-.9 0L11.28 4.23l-3.98.64a.5.5 0 00-.28.86l2.88 2.81-.68 3.97a.5.5 0 00.73.53L13.5 11l3.55 1.87a.5.5 0 00.73-.53l-.68-3.97 2.88-2.81a.5.5 0 00-.28-.86z" />
                </svg>
            </button>

            {/* Divider */}
            <div className="mx-auto h-[2px] w-8 rounded-full bg-dc-border" />

            {/* Server list */}
            {servers.map((server) => (
                <div key={server.id} className="group relative">
                    {/* Active indicator */}
                    <div
                        className={cn(
                            "absolute -left-1 top-1/2 w-1 -translate-y-1/2 rounded-r-full bg-dc-text-primary transition-all",
                            activeServerId === server.id ? "h-10" : "h-0 group-hover:h-5"
                        )}
                    />
                    <button
                        onClick={() => router.push(`/servers/${server.id}`)}
                        className={cn(
                            "relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-[24px] transition-all hover:rounded-[16px]",
                            activeServerId === server.id
                                ? "rounded-[16px] bg-dc-accent"
                                : "bg-dc-bg-primary hover:bg-dc-accent"
                        )}
                    >
                        {server.imageUrl ? (
                            <img
                                src={server.imageUrl}
                                alt={server.name}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <span className="text-sm font-semibold text-dc-text-primary">
                                {server.name.charAt(0).toUpperCase()}
                            </span>
                        )}
                    </button>
                </div>
            ))}

            {/* Add server button */}
            <button
                onClick={() => onOpen("createServer")}
                className="group flex h-12 w-12 items-center justify-center rounded-[24px] bg-dc-bg-primary transition-all hover:rounded-[16px] hover:bg-dc-green"
            >
                <svg
                    className="h-6 w-6 text-dc-green transition-colors group-hover:text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
            </button>
        </div>
    );
};
