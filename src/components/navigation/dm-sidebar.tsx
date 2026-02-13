"use client";

import { MessageSquare } from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { UserAvatar } from "@/components/user-avatar";
import { Conversation, Member, Profile } from "@/generated/prisma";

type ConversationWithMembers = Conversation & {
    memberOne: Member & { profile: Profile };
    memberTwo: Member & { profile: Profile };
}

interface DMSidebarProps {
    profile: Profile;
    conversations: ConversationWithMembers[];
}

import { UserFooter } from "@/components/navigation/user-footer";

// ... existing code ...

export const DMSidebar = ({ profile, conversations }: DMSidebarProps) => {
    const router = useRouter();
    const params = useParams();

    return (
        <div className="flex flex-col h-full text-primary w-full dark:bg-[#2B2D31] bg-[#F2F3F5]">
            <div className="flex items-center h-12 border-b-2 bg-dc-bg-secondary w-full p-3 pl-4 border-neutral-200 dark:border-neutral-800 shadow-sm">
                <div className="w-full h-8 flex items-center justify-center bg-dc-bg-primary rounded-sm text-xs text-dc-text-muted cursor-pointer hover:text-dc-text-secondary transition">
                    Find or start a conversation
                </div>
            </div>
            <div className="flex-1 w-full p-3 gap-y-2 overflow-y-auto">
                <div className="text-xs font-semibold text-dc-text-muted uppercase mb-2 pl-2">
                    Direct Messages
                </div>
                {conversations.map((conversation) => {
                    // Determine which member is the OTHER person
                    const otherMember = conversation.memberOne.profileId === profile.id
                        ? conversation.memberTwo
                        : conversation.memberOne;

                    return (
                        <button
                            key={conversation.id}
                            onClick={() => router.push(`/me/conversations/${otherMember.id}`)}
                            className={cn(
                                "group flex w-full items-center gap-x-2 rounded-md px-2 py-2 text-sm transition text-dc-text-secondary hover:bg-dc-hover/50 hover:text-dc-text-primary",
                                params?.memberId === otherMember.id && "bg-dc-hover/75 text-dc-text-primary"
                            )}
                        >
                            <UserAvatar
                                src={otherMember.profile.imageUrl}
                                className="h-8 w-8 md:h-8 md:w-8"
                            />
                            <p className="font-semibold text-sm truncate">
                                {otherMember.profile.name}
                            </p>
                        </button>
                    )
                })}
            </div>
            {/* User Footer */}
            <UserFooter />
        </div>
    );
};
