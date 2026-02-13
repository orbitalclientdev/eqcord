"use client";

import { useModal } from "@/hooks/use-modal-store";

export const CreateServerBtn = () => {
    const { onOpen } = useModal();

    return (
        <button
            onClick={() => onOpen("createServer")}
            className="rounded-lg bg-dc-accent px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-dc-accent/25 transition-all hover:bg-dc-accent-hover hover:shadow-xl hover:shadow-dc-accent/30"
        >
            Create a Server
        </button>
    );
};
