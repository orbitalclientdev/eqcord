"use client";

import { Check, Copy, RefreshCw } from "lucide-react";
import { useState } from "react";
import axios from "axios";

import { useModal } from "@/hooks/use-modal-store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const InviteModal = () => {
    const { onOpen, isOpen, onClose, type, data } = useModal();
    const { server } = data;

    const isModalOpen = isOpen && type === "invite";
    const [copied, setCopied] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Invite URL generation
    const origin = typeof window !== "undefined" && window.location.origin ? window.location.origin : "";
    const inviteUrl = `${origin}/invite/${server?.inviteCode}`;

    const onCopy = () => {
        navigator.clipboard.writeText(inviteUrl);
        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        }, 1000);
    }

    const onNew = async () => {
        try {
            setIsLoading(true);
            const response = await axios.patch(`/api/servers/${server?.id}/invite-code`);
            onOpen("invite", { server: response.data });
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    }

    if (!isModalOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />
            {/* Modal Content */}
            <div className="relative w-full max-w-md rounded-lg bg-dc-bg-primary p-0 shadow-xl overflow-hidden">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-center text-dc-text-primary mb-4">
                        Invite Friends
                    </h2>
                    <div className="p-6">
                        <label className="uppercase text-xs font-bold text-dc-text-secondary dark:text-secondary/70">
                            Server Invite Link
                        </label>
                        <div className="flex items-center mt-2 gap-x-2">
                            <Input
                                className="bg-dc-bg-secondary border-0 text-dc-text-primary focus-visible:ring-0 focus-visible:ring-offset-0"
                                value={inviteUrl}
                                readOnly
                                disabled={isLoading}
                            />
                            <Button disabled={isLoading} onClick={onCopy} size="icon" className="bg-dc-bg-secondary hover:bg-dc-bg-tertiary">
                                {copied
                                    ? <Check className="w-4 h-4 text-green-500" />
                                    : <Copy className="w-4 h-4 text-dc-text-primary" />
                                }
                            </Button>
                        </div>
                        <Button
                            onClick={onNew}
                            disabled={isLoading}
                            variant="ghost"
                            size="sm"
                            className="text-xs text-dc-text-secondary mt-4"
                        >
                            Generate a new link
                            <RefreshCw className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
