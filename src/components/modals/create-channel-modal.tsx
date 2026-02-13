"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import qs from "query-string";
import { useModal } from "@/hooks/use-modal-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const channelTypes = ["TEXT", "AUDIO", "VIDEO"] as const;

export const CreateChannelModal = () => {
    const { isOpen, onClose, type, data } = useModal();
    const router = useRouter();

    const [name, setName] = useState("");
    const [channelType, setChannelType] = useState<(typeof channelTypes)[number]>("TEXT");
    const [isLoading, setIsLoading] = useState(false);

    const isModalOpen = isOpen && type === "createChannel";

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsLoading(true);
            const url = qs.stringifyUrl({
                url: "/api/channels",
                query: { serverId: data.server?.id },
            });
            await axios.post(url, { name, type: channelType });
            onClose();
            setName("");
            setChannelType("TEXT");
            router.refresh();
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isModalOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />
            {/* Modal */}
            <div className="relative w-full max-w-md rounded-lg bg-dc-bg-primary p-0 shadow-xl">
                <div className="p-6 pb-0 text-center">
                    <h2 className="text-2xl font-bold text-dc-text-primary">
                        Create Channel
                    </h2>
                    <p className="mt-2 text-sm text-dc-text-secondary">
                        Create a new channel in your server.
                    </p>
                </div>

                <form onSubmit={onSubmit} className="p-6">
                    <div className="space-y-4">
                        <div>
                            <label className="mb-2 block text-xs font-bold uppercase text-dc-text-secondary">
                                Channel Type
                            </label>
                            <div className="flex gap-2">
                                {channelTypes.map((t) => (
                                    <button
                                        key={t}
                                        type="button"
                                        onClick={() => setChannelType(t)}
                                        className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors ${channelType === t
                                            ? "bg-dc-accent text-white"
                                            : "bg-dc-bg-tertiary text-dc-text-secondary hover:bg-dc-hover"
                                            }`}
                                    >
                                        {t === "TEXT" ? "# Text" : t === "AUDIO" ? "🔊 Voice" : "📹 Video"}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label className="mb-2 block text-xs font-bold uppercase text-dc-text-secondary">
                                Channel Name
                            </label>
                            <Input
                                disabled={isLoading}
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value.toLowerCase().replace(/\s+/g, "-"))
                                }
                                placeholder="new-channel"
                                required
                            />
                        </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={onClose}
                            disabled={isLoading}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary" disabled={isLoading || !name}>
                            {isLoading ? "Creating..." : "Create Channel"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
