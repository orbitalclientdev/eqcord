import { redirect } from "next/navigation";
import { ServerWithMembersWithProfiles } from "@/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { UserAvatar } from "@/components/user-avatar";
import { ShieldAlert, ShieldCheck } from "lucide-react";

interface ServerMemberSidebarProps {
    server: ServerWithMembersWithProfiles;
}

const roleIconMap = {
    "GUEST": null,
    "MODERATOR": <ShieldCheck className="h-4 w-4 ml-2 text-indigo-500" />,
    "ADMIN": <ShieldAlert className="h-4 w-4 ml-2 text-rose-500" />
}

export const ServerMemberSidebar = ({
    server
}: ServerMemberSidebarProps) => {
    return (
        <div className="hidden md:flex h-full w-60 z-20 flex-col bg-dc-bg-secondary">
            <div className="flex items-center h-12 border-b-2 bg-dc-bg-secondary w-full p-3 pl-4 border-neutral-200 dark:border-neutral-800 shadow-sm">
                <p className="font-semibold text-md text-black dark:text-white">
                    Members
                </p>
            </div>
            <ScrollArea className="flex-1 px-3">
                <div className="mt-2" />
                {server.members.map((member) => (
                    <div key={member.id} className="flex items-center gap-x-2 mb-4 group cursor-pointer hover:bg-zinc-700/10 dark:hover:bg-zinc-700/50 rounded-md p-2 transition">
                        <UserAvatar
                            src={member.profile.imageUrl}
                            className="h-8 w-8 md:h-8 md:w-8"
                        />
                        <div className="flex flex-col gap-y-1">
                            <div className="text-xs font-semibold flex items-center gap-x-1 text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition">
                                {member.profile.name}
                                {roleIconMap[member.role]}
                            </div>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                {member.profile.email}
                            </p>
                        </div>
                    </div>
                ))}
            </ScrollArea>
        </div>
    )
}
