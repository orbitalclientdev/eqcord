"use client";

import { UserProfile } from "@clerk/nextjs";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

const SettingsPage = () => {
    const router = useRouter();

    return (
        <div className="flex flex-col h-full w-full bg-white dark:bg-[#313338] overflow-hidden">
            {/* Header / Close Button */}
            <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-neutral-800">
                <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
                    Settings
                </h1>
                <div className="flex items-center gap-x-2">
                    <div className="flex items-center gap-x-2 mr-4">
                        <span className="text-sm text-zinc-500 dark:text-zinc-400 font-semibold">
                            Theme:
                        </span>
                        <ModeToggle />
                    </div>
                    <Button
                        onClick={() => router.back()}
                        variant="ghost"
                        size="icon"
                        className="rounded-full border border-neutral-200 dark:border-neutral-800"
                    >
                        <div className="flex flex-col items-center justify-center">
                            <X className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
                            <span className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">ESC</span>
                        </div>
                    </Button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 flex justify-center">
                <div className="w-full max-w-4xl">
                    <div className="mb-8">
                        <h2 className="text-lg font-semibold mb-4 text-zinc-700 dark:text-zinc-300">
                            My Account
                        </h2>
                        {/* Clerk Profile Component */}
                        <div className="dark:bg-[#1e1f22] rounded-lg overflow-hidden">
                            <UserProfile
                                routing="hash"
                                appearance={{
                                    elements: {
                                        rootBox: "w-full",
                                        card: "w-full shadow-none border-0 bg-transparent",
                                        navbar: "hidden", // Hide left navbar if we want custom look, or keep it. Let's keep it simple.
                                        pageScrollBox: "p-0"
                                    }
                                }}
                            />
                        </div>
                    </div>

                    {/* Additional sections can go here */}
                </div>
            </div>
        </div>
    );
}

export default SettingsPage;
