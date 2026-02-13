"use client";

import { useEffect } from "react";
import { useSocket } from "@/components/providers/socket-provider";
import type { MessageWithMemberWithProfile } from "@/types";

interface UseChatSocketProps {
    addKey: string;
    updateKey: string;
    queryKey: string;
    onNewMessage?: (message: MessageWithMemberWithProfile) => void;
}

export const useChatSocket = ({
    addKey,
    updateKey,
    queryKey,
    onNewMessage
}: UseChatSocketProps) => {
    const { socket } = useSocket();

    useEffect(() => {
        if (!socket) return;

        socket.on(updateKey, (message: MessageWithMemberWithProfile) => {
            // Update logic omitted for MVP
        });

        socket.on(addKey, (message: MessageWithMemberWithProfile) => {
            if (onNewMessage) {
                onNewMessage(message);
            }
        });

        return () => {
            socket.off(addKey);
            socket.off(updateKey);
        };
    }, [socket, addKey, updateKey, onNewMessage]);
};
