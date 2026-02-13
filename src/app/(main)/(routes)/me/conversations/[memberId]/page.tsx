import { redirect } from "next/navigation";
import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";
import { getOrCreateConversation } from "@/lib/conversation";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatMessages } from "@/components/chat/chat-messages";
import { ChatInput } from "@/components/chat/chat-input";

interface MemberIdPageProps {
    params: Promise<{
        memberId: string;
    }>;
}

const MemberIdPage = async (props: MemberIdPageProps) => {
    const params = await props.params;
    const profile = await currentProfile();

    if (!profile) {
        return redirect("/sign-in");
    }

    const currentMember = await db.member.findFirst({
        where: {
            serverId: params.memberId, // User clicking from server member list uses memberId.
            // Wait, params.memberId is the ID of the MEMBER we want to talk to.
            // But we need OUR member ID in that same server?
            // How do we know which server if we are in /me?
            // If we are in /me, we don't have a server context!
        }
    });

    // LOGIC FLAW DETECTED
    // If I am in /me, and I click a conversation, I only have the `memberId` of the OTHER person (from the URL).
    // But that `memberId` belongs to a specific server.
    // So I can find the server from `params.memberId`.

    const otherMember = await db.member.findUnique({
        where: {
            id: params.memberId,
        },
        include: {
            profile: true,
        }
    });

    if (!otherMember) {
        return redirect("/");
    }

    const myMember = await db.member.findFirst({
        where: {
            profileId: profile.id,
            serverId: otherMember.serverId,
        }
    });

    if (!myMember) {
        return redirect("/");
    }

    const conversation = await getOrCreateConversation(myMember.id, otherMember.id);

    if (!conversation) {
        return redirect(`/servers/${otherMember.serverId}`);
    }

    const { memberOne, memberTwo } = conversation;

    // Determine which member is the "other" one (for display name/avatar)
    const otherProfile = memberOne.profileId === profile.id ? memberTwo.profile : memberOne.profile;

    return (
        <div className="bg-white dark:bg-[#313338] flex flex-col h-full">
            <ChatHeader
                imageUrl={otherProfile.imageUrl}
                name={otherProfile.name}
                serverId={otherMember.serverId}
                type="conversation"
            />
            <ChatMessages
                member={myMember}
                name={otherProfile.name}
                chatId={conversation.id}
                type="conversation"
                apiUrl="/api/direct-messages"
                socketUrl="/api/socket/direct-messages"
                socketQuery={{
                    conversationId: conversation.id,
                }}
                paramKey="conversationId"
                paramValue={conversation.id}
            />
            <ChatInput
                name={otherProfile.name}
                type="conversation"
                apiUrl="/api/socket/direct-messages"
                query={{
                    conversationId: conversation.id,
                }}
            />
        </div>
    );
}

export default MemberIdPage;
