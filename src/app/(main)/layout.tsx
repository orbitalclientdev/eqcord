import { redirect } from "next/navigation";
import { initialProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";
import { ServerSidebar } from "@/components/navigation/server-sidebar";

export default async function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const profile = await initialProfile();

    if (!profile) {
        return redirect("/sign-in");
    }

    // Get all servers the user is a member of
    const servers = await db.server.findMany({
        where: {
            members: {
                some: { profileId: profile.id },
            },
        },
    });

    return (
        <div className="flex h-screen">
            {/* Server sidebar (left) */}
            <ServerSidebar
                servers={servers.map((s) => ({
                    id: s.id,
                    name: s.name,
                    imageUrl: s.imageUrl,
                }))}
            />

            {/* Content area (channel sidebar + chat) */}
            <main className="flex flex-1">
                {children}
            </main>
        </div>
    );
}
