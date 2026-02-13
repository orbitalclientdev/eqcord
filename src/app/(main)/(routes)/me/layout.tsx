import { redirect } from "next/navigation";
import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";
import { DMSidebar } from "@/components/navigation/dm-sidebar";

export default async function MeLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const profile = await currentProfile();

    if (!profile) {
        return redirect("/sign-in");
    }

    // Find all conversations for this user
    // We need to fetch conversations where the current user is either memberOne or memberTwo
    // And include the OTHER member's profile for the sidebar
    // This is complex because we need to filter by profileId on the relation

    // Actually, we can just find all valid conversations and client-side filter or complex query?
    // Prisma query:
    const conversations = await db.conversation.findMany({
        where: {
            OR: [
                {
                    memberOne: {
                        profileId: profile.id
                    }
                },
                {
                    memberTwo: {
                        profileId: profile.id
                    }
                }
            ]
        },
        include: {
            memberOne: {
                include: {
                    profile: true,
                }
            },
            memberTwo: {
                include: {
                    profile: true,
                }
            }
        },
        orderBy: {
            // Optimally we'd have updatedAt, but schema doesn't have it on Conversation?
            // Schema: Conversation has no timestamps?
            // Checking schema... Step 544: Conversation has NO createdAt/updatedAt.
            // But DirectMessage DOES.
            // So we can't sort by recent easily unless we join DMs.
            // For MVP, just list them.
            id: "desc"
        }
    });

    return (
        <div className="flex h-full">
            <div className="hidden md:flex h-full w-60 z-20 flex-col fixed inset-y-0">
                <DMSidebar profile={profile} conversations={conversations} />
            </div>
            <main className="h-full md:pl-60">
                {children}
            </main>
        </div>
    );
}
