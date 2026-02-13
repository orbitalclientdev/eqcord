import { Server as NetServer, Socket } from "net";
import { NextApiResponse } from "next";
import { Server as SocketIOServer } from "socket.io";
import type { Server, Member, Profile, Channel, Message } from "@/generated/prisma";

export type ServerWithMembersWithProfiles = Server & {
    members: (Member & { profile: Profile })[];
    channels: Channel[];
};

export type MessageWithMemberWithProfile = Message & {
    member: Member & {
        profile: Profile;
    };
};

export type NextApiResponseServerIo = NextApiResponse & {
    socket: Socket & {
        server: NetServer & {
            io: SocketIOServer;
        };
    };
};
