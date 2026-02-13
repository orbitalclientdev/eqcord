"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useModal } from "@/hooks/use-modal-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const CreateServerModal = () => {
    const { isOpen, onClose, type } = useModal();
    const router = useRouter();

    const [name, setName] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const isModalOpen = isOpen && type === "createServer";

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsLoading(true);
            const response = await axios.post("/api/servers", { name, imageUrl });
            router.push(`/servers/${response.data.id}`);
            onClose();
            setName("");
            setImageUrl("");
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
                {/* Header */}
                <div className="p-6 pb-0 text-center">
                    <h2 className="text-2xl font-bold text-dc-text-primary">
                        Customize your server
                    </h2>
                    <p className="mt-2 text-sm text-dc-text-secondary">
                        Give your new server a personality with a name and an icon. You can
                        always change it later.
                    </p>
                </div>

                <form onSubmit={onSubmit} className="p-6">
                    <div className="space-y-4">
                        <div>
                            <label className="mb-2 block text-xs font-bold uppercase text-dc-text-secondary">
                                Server Name
                            </label>
                            <Input
                                disabled={isLoading}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter server name"
                                required
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-xs font-bold uppercase text-dc-text-secondary">
                                Image URL (optional)
                            </label>
                            <Input
                                disabled={isLoading}
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                placeholder="https://example.com/image.png"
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
                            {isLoading ? "Creating..." : "Create"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
