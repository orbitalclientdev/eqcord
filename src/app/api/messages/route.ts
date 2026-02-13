import { NextResponse } from "next/server";
import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";

const MESSAGES_BATCH = 20;

export async function GET(req: Request) {
    try {
        const profile = await currentProfile();

        if (!profile) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const channelId = searchParams.get("channelId");
        const cursor = searchParams.get("cursor");
        const batch = parseInt(searchParams.get("batch") || String(MESSAGES_BATCH));

        if (!channelId) {
            return new NextResponse("Channel ID missing", { status: 400 });
        }

        const messages = await db.message.findMany({
            take: batch,
            ...(cursor
                ? {
                    skip: 1,
                    cursor: { id: cursor },
                }
                : {}),
            where: { channelId },
            include: {
                member: {
                    include: {
                        profile: true,
                    },
                },
            },
            orderBy: { createdAt: "asc" },
        });

        return NextResponse.json(messages);
    } catch (error) {
        console.error("[MESSAGES_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const profile = await currentProfile();

        if (!profile) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { content } = await req.json();
        const { searchParams } = new URL(req.url);
        const channelId = searchParams.get("channelId");
        const serverId = searchParams.get("serverId");

        if (!channelId) {
            return new NextResponse("Channel ID missing", { status: 400 });
        }

        if (!serverId) {
            return new NextResponse("Server ID missing", { status: 400 });
        }

        if (!content) {
            return new NextResponse("Content missing", { status: 400 });
        }

        // Find the member for this server
        const member = await db.member.findFirst({
            where: {
                serverId,
                profileId: profile.id,
            },
        });

        if (!member) {
            return new NextResponse("Member not found", { status: 404 });
        }

        const message = await db.message.create({
            data: {
                content,
                channelId,
                memberId: member.id,
            },
            include: {
                member: {
                    include: {
                        profile: true,
                    },
                },
            },
        });

        // Emit socket event for real-time update
        // The socket server listens for this via the global io instance
        const channelKey = `chat:${channelId}:messages`;

        // Access the global io instance from the pages api socket route
        const res = (globalThis as any).io;
        if (res) {
            res.emit(channelKey, message);
        }

        return NextResponse.json(message);
    } catch (error) {
        console.error("[MESSAGES_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
