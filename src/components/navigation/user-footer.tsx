"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import { Settings, Mic, Headphones } from "lucide-react";
import { useRouter } from "next/navigation";

import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export const UserFooter = () => {
    const { user } = useUser();
    const router = useRouter();

    if (!user) return null;

    return (
        <div className="bg-[#232428] dark:bg-[#232428] p-2 flex items-center justify-between mt-auto px-2">
            <div className="flex items-center gap-x-2 group hover:bg-white/10 rounded-md p-1 pl-0.5 cursor-pointer mr-2 transition-colors">
                <UserButton
                    afterSignOutUrl="/"
                    appearance={{
                        elements: {
                            avatarBox: "h-8 w-8"
                        }
                    }}
                />
                <div className="flex flex-col text-sm">
                    <span className="font-semibold text-white text-xs truncate max-w-[80px]">
                        {user.username}
                    </span>
                    <span className="text-xs text-zinc-400 truncate max-w-[80px]">
                        {user.id.substring(0, 4)}
                    </span>
                </div>
            </div>

            <div className="flex items-center">
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button className="hover:bg-dc-hover p-1.5 rounded-md transition-colors group">
                                <Mic className="h-4 w-4 text-zinc-400 group-hover:text-zinc-200" />
                            </button>
                        </TooltipTrigger>
                        <TooltipContent>Mute</TooltipContent>
                    </Tooltip>
                </TooltipProvider>

                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button className="hover:bg-dc-hover p-1.5 rounded-md transition-colors group">
                                <Headphones className="h-4 w-4 text-zinc-400 group-hover:text-zinc-200" />
                            </button>
                        </TooltipTrigger>
                        <TooltipContent>Deafen</TooltipContent>
                    </Tooltip>
                </TooltipProvider>

                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button
                                onClick={() => router.push("/settings")}
                                className="hover:bg-dc-hover p-1.5 rounded-md transition-colors group"
                            >
                                <Settings className="h-4 w-4 text-zinc-400 group-hover:text-zinc-200" />
                            </button>
                        </TooltipTrigger>
                        <TooltipContent>User Settings</TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>
        </div>
    )
}
