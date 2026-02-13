"use client";

import { useParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useModal } from "@/hooks/use-modal-store";
import { ServerHeader } from "./server-header";
import type { Channel, ChannelType, Server, MemberRole } from "@/generated/prisma";
import type { ServerWithMembersWithProfiles } from "@/types";

import { UserFooter } from "@/components/navigation/user-footer";

interface ChannelSidebarProps {
    server: ServerWithMembersWithProfiles;
    role?: MemberRole;
}

const channelTypeIcons: Record<string, string> = {
    TEXT: "#",
    AUDIO: "🔊",
    VIDEO: "📹",
};

export const ChannelSidebar = ({ server, role }: ChannelSidebarProps) => {
    const params = useParams();
    const router = useRouter();
    const { onOpen } = useModal();

    const textChannels = server?.channels.filter((ch) => ch.type === "TEXT") || [];
    const audioChannels = server?.channels.filter((ch) => ch.type === "AUDIO") || [];
    const videoChannels = server?.channels.filter((ch) => ch.type === "VIDEO") || [];

    const renderChannelGroup = (label: string, channels: Channel[], type: string) => {
        if (channels.length === 0) return null;
        return (
            <div className="mb-2">
                <div className="flex items-center justify-between px-2 py-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-dc-text-muted">
                        {label}
                    </span>
                    {(role === "ADMIN" || role === "MODERATOR") && (
                        <button
                            onClick={() => onOpen("createChannel", { server })}
                            className="text-dc-text-muted transition-colors hover:text-dc-text-secondary"
                        >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                        </button>
                    )}
                </div>
                {channels.map((channel) => (
                    <button
                        key={channel.id}
                        onClick={() =>
                            router.push(`/servers/${server.id}/channels/${channel.id}`)
                        }
                        className={cn(
                            "group flex w-full items-center gap-1.5 rounded-md px-2 py-[6px] text-sm transition-colors",
                            params?.channelId === channel.id
                                ? "bg-dc-hover text-dc-text-primary"
                                : "text-dc-text-muted hover:bg-dc-hover/50 hover:text-dc-text-secondary"
                        )}
                    >
                        <span className="text-base leading-none opacity-70">
                            {channelTypeIcons[channel.type]}
                        </span>
                        <span className="truncate">{channel.name}</span>
                    </button>
                ))}
            </div>
        );
    };

    return (
        <div className="flex h-full w-60 flex-col bg-dc-bg-secondary">
            {/* Server header */}
            <ServerHeader server={server} role={role} />

            {/* Channel list */}
            <div className="flex-1 overflow-y-auto px-2 pt-4">
                {renderChannelGroup("Text Channels", textChannels, "TEXT")}
                {renderChannelGroup("Voice Channels", audioChannels, "AUDIO")}
                {renderChannelGroup("Video Channels", videoChannels, "VIDEO")}
            </div>

            {/* User Footer */}
            <UserFooter />
        </div>
    );
};
