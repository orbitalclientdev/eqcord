import { redirect } from "next/navigation";
import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";
import { ChannelSidebar } from "@/components/server/channel-sidebar";
import { ServerMemberSidebar } from "@/components/server/server-member-sidebar";

export default async function ServerLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ serverId: string }>;
}) {
    const profile = await currentProfile();

    if (!profile) {
        return redirect("/sign-in");
    }

    const { serverId } = await params;

    const server = await db.server.findUnique({
        where: { id: serverId },
        include: {
            channels: { orderBy: { createdAt: "asc" } },
            members: {
                include: { profile: true },
                orderBy: { role: "asc" }
            }
        },
    });

    if (!server) {
        return redirect("/");
    }

    const member = await db.member.findFirst({
        where: {
            serverId,
            profileId: profile.id,
        },
    });

    if (!member) {
        return redirect("/");
    }

    return (
        <div className="flex flex-1">
            {/* Channel sidebar (middle) */}
            <ChannelSidebar server={server} role={member.role} />

            {/* Chat area (right) */}
            <main className="flex flex-1 flex-col bg-dc-bg-primary h-full">
                {children}
            </main>

            {/* Member sidebar (far right) */}
            <ServerMemberSidebar server={server} />
        </div>
    );
}
