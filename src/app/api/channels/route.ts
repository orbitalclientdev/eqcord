import { NextResponse } from "next/server";
import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const profile = await currentProfile();

        if (!profile) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { name, type } = await req.json();
        const { searchParams } = new URL(req.url);
        const serverId = searchParams.get("serverId");

        if (!serverId) {
            return new NextResponse("Server ID missing", { status: 400 });
        }

        if (!name) {
            return new NextResponse("Channel name is required", { status: 400 });
        }

        if (name === "general") {
            return new NextResponse("Channel name cannot be 'general'", { status: 400 });
        }

        // Verify user is admin or moderator
        const server = await db.server.findFirst({
            where: {
                id: serverId,
                members: {
                    some: {
                        profileId: profile.id,
                        role: { in: ["ADMIN", "MODERATOR"] },
                    },
                },
            },
        });

        if (!server) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const channel = await db.channel.create({
            data: {
                profileId: profile.id,
                serverId,
                name,
                type: type || "TEXT",
            },
        });

        return NextResponse.json(channel);
    } catch (error) {
        console.error("[CHANNELS_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
