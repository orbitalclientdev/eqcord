import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";

export async function POST(req: Request) {
    try {
        const profile = await currentProfile();

        if (!profile) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { name, imageUrl } = await req.json();

        if (!name) {
            return new NextResponse("Server name is required", { status: 400 });
        }

        const server = await db.server.create({
            data: {
                profileId: profile.id,
                name,
                imageUrl: imageUrl || "",
                inviteCode: uuidv4(),
                channels: {
                    create: [{ name: "general", profileId: profile.id }],
                },
                members: {
                    create: [{ profileId: profile.id, role: "ADMIN" }],
                },
            },
        });

        return NextResponse.json(server);
    } catch (error) {
        console.error("[SERVERS_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
