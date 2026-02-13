"use client";

import { useEffect, useRef, useState, ElementRef } from "react";
import axios from "axios";
import qs from "query-string";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useSocket } from "@/components/providers/socket-provider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useChatSocket } from "@/hooks/use-chat-socket";
import type { Member, Message, Profile } from "@/generated/prisma";
import { UserAvatar } from "@/components/user-avatar";
import { Loader2, ServerCrash } from "lucide-react";
import { MemberRole } from "@/generated/prisma";

type MessageWithMemberWithProfile = Message & {
    member: Member & {
        profile: Profile
    }
}

interface ChatMessagesProps {
    name: string;
    member: Member;
    chatId: string;
    apiUrl: string;
    socketUrl: string;
    socketQuery: Record<string, string>;
    paramKey: "channelId" | "conversationId";
    paramValue: string;
    type: "channel" | "conversation";
}

const DATE_FORMAT = "d MMM yyyy, HH:mm";
// const MESSAGES_BATCH = 20; // Using default from API which is 10

export const ChatMessages = ({
    name,
    member,
    chatId,
    apiUrl,
    socketUrl,
    socketQuery,
    paramKey,
    paramValue,
    type,
}: ChatMessagesProps) => {
    const queryKey = `chat:${chatId}`;
    const addKey = `chat:${chatId}:messages`;
    const updateKey = `chat:${chatId}:messages:update`;

    const chatRef = useRef<ElementRef<"div">>(null);
    const bottomRef = useRef<ElementRef<"div">>(null);

    const [messages, setMessages] = useState<MessageWithMemberWithProfile[]>([]);
    // We need to implement infinite scroll properly or just simple load for now
    // For MVP, I will implement simple load + socket updates.
    // To fully implement infinite scroll (useChatQuery), I would need TanStack Query.
    // I notice I haven't installed TanStack Query. 
    // I will stick to the previous simple axios fetch but adapted for props.

    const [isLoading, setIsLoading] = useState(true);

    // Fetch initial messages
    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const url = qs.stringifyUrl({
                    url: apiUrl,
                    query: { [paramKey]: paramValue },
                });
                const response = await axios.get(url);
                // API returns { items: [], nextCursor: ... }
                // My previous implementation expected array.
                // I updated the API to return { items }.
                setMessages(response.data.items || response.data);
            } catch (error) {
                console.error("Failed to fetch messages:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchMessages();
    }, [apiUrl, paramKey, paramValue]);

    // Subscribe to new messages via socket
    useChatSocket({
        addKey,
        updateKey,
        queryKey,
        onNewMessage: (message: MessageWithMemberWithProfile) => {
            setMessages((prev) => [message, ...prev]); // Prepend logic if messages are ordered desc?
            // Wait, my API orders desc (newest first).
            // But UI displays oldest at top?
            // Typically request returns desc (newest first).
            // We need to reverse them for display? OR display flex-col-reverse?
            // Discord displays newest at bottom.
            // If API returns desc, index 0 is NEWEST.
            // So we should reverse the array for display?
            // Let's check previous implementation.
            // Previous impl: setMessages((prev) => [...prev, message]);
            // And ScrollArea.
        },
    });

    // Hook for scrolling? I haven't implemented useChatScroll yet?
    // User metadata says use-chat-scroll is NOT open.
    // I will use simple scroll to bottom ref.

    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    if (isLoading) {
        return (
            <div className="flex flex-1 flex-col justify-center items-center">
                <Loader2 className="h-7 w-7 text-zinc-500 animate-spin my-4" />
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Loading messages...
                </p>
            </div>
        );
    }

    // Sort messages for display (Oldest First)
    // If API returns desc (Newest First), we reverse it.
    // Let's assume API returns desc.
    const displayMessages = [...messages].reverse();

    return (
        <div ref={chatRef} className="flex-1 flex flex-col py-4 overflow-y-auto custom-scrollbar">
            {/* Intro */}
            <div className="flex-1" />
            <div className="space-y-2 px-4 mb-4">
                {type === "channel" && (
                    <div className="h-[75px] w-[75px] rounded-full bg-zinc-500 dark:bg-zinc-700 flex items-center justify-center">
                        <span className="text-5xl text-white font-bold">#</span>
                    </div>
                )}
                {type === "conversation" && (
                    <UserAvatar
                        src={type === "conversation" ? undefined : undefined} // We need the other user's avatar here? 
                        // ChatHeader has it. ChatMessages "name" prop has it? No image url passed to ChatMessages?
                        // I should pass imageUrl to ChatMessages?
                        // For now, I'll skip the big avatar intro for DMs or use name char.
                        className="h-[75px] w-[75px] md:h-[75px] md:w-[75px]"
                    />
                )}
                <p className="text-xl md:text-3xl font-bold">
                    {type === "channel" ? "Welcome to #" : ""}{name}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                    {type === "channel"
                        ? `This is the start of the #${name} channel.`
                        : `This is the start of your conversation with ${name}.`
                    }
                </p>
            </div>

            <div className="flex flex-col gap-1 mt-auto">
                {displayMessages.map((message, index) => {
                    // Logic for grouping messages
                    const prevMessage = displayMessages[index - 1];
                    const isSameUser = prevMessage?.memberId === message.memberId;
                    // ... (rest of render logic similar to before)

                    return (
                        <div key={message.id} className="group flex items-center p-4 transition w-full hover:bg-black/5">
                            <div className="group flex gap-x-2 items-start w-full">
                                <div className="cursor-pointer hover:drop-shadow-md transition">
                                    <UserAvatar src={message.member.profile.imageUrl} />
                                </div>
                                <div className="flex flex-col w-full">
                                    <div className="flex items-center gap-x-2">
                                        <div className="flex items-center">
                                            <p className="font-semibold text-sm hover:underline cursor-pointer">
                                                {message.member.profile.name}
                                            </p>
                                        </div>
                                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                                            {format(new Date(message.createdAt), DATE_FORMAT)}
                                        </span>
                                    </div>
                                    <p className={cn(
                                        "text-sm text-zinc-600 dark:text-zinc-300",
                                        message.deleted && "italic text-zinc-500 dark:text-zinc-400 text-xs mt-1"
                                    )}>
                                        {message.content}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
            <div ref={bottomRef} />
        </div>
    );
};
