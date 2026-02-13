"use client";

import { useState, useRef, KeyboardEvent } from "react";
import axios from "axios";
import qs from "query-string";
import { Plus } from "lucide-react";

interface ChatInputProps {
    apiUrl: string;
    query: Record<string, any>;
    name: string;
    type: "conversation" | "channel";
}

export const ChatInput = ({ apiUrl, query, name, type }: ChatInputProps) => {
    const [content, setContent] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    const onSubmit = async () => {
        if (!content.trim()) return;

        try {
            setIsLoading(true);
            const url = qs.stringifyUrl({
                url: apiUrl,
                query,
            });
            await axios.post(url, { content: content.trim() });
            setContent("");
            inputRef.current?.focus();
        } catch (error) {
            console.error("Failed to send message:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSubmit();
        }
    };

    return (
        <div className="px-4 pb-6 pt-1">
            <div className="relative flex items-center rounded-lg bg-dc-bg-chat-input">
                {/* Plus button */}
                <button
                    onClick={() => { }}
                    type="button"
                    className="absolute left-4 h-[24px] w-[24px] bg-zinc-500 dark:bg-zinc-400 hover:bg-white transition bg-zinc-400 rounded-full p-1 flex items-center justify-center flex-shrink-0"
                >
                    <Plus className="text-white dark:text-[#313338]" />
                </button>

                {/* Textarea */}
                <textarea
                    ref={inputRef}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                    placeholder={`Message ${type === "conversation" ? "@" : "#"}${name}`}
                    rows={1}
                    className="max-h-48 min-h-[44px] flex-1 resize-none bg-transparent px-14 py-[10px] text-[15px] text-dc-text-primary placeholder:text-dc-text-muted focus:outline-none disabled:opacity-50"
                    style={{
                        height: "44px",
                        overflow: content.split("\n").length > 1 ? "auto" : "hidden",
                    }}
                />

                {/* Emoji/Gift buttons placeholder - omitting for simplicity but keeping layout */}
                <div className="absolute right-4">
                    {/* Icons could go here */}
                </div>
            </div>
        </div>
    );
};
