import { Server as NetServer } from "http";
import { NextApiRequest } from "next";
import { Server as ServerIO } from "socket.io";

export const config = {
    api: {
        bodyParser: false,
    },
};

type NextApiResponseServerIO = {
    socket: {
        server: NetServer & {
            io?: ServerIO;
        };
    };
    end: () => void;
};

const ioHandler = (req: NextApiRequest, res: NextApiResponseServerIO) => {
    if (!res.socket.server.io) {
        const path = "/api/socket/io";
        const httpServer = res.socket.server;

        const io = new ServerIO(httpServer, {
            path,
            addTrailingSlash: false,
            cors: {
                origin: "*",
                methods: ["GET", "POST"],
            },
        });

        io.on("connection", (socket) => {
            console.log("[SOCKET] Client connected:", socket.id);

            socket.on("disconnect", () => {
                console.log("[SOCKET] Client disconnected:", socket.id);
            });
        });

        // Store io instance globally for use in API routes
        (globalThis as any).io = io;
        res.socket.server.io = io;

        console.log("[SOCKET] Socket.io server initialized");
    }

    res.end();
};

export default ioHandler;
