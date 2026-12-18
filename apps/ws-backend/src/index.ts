import WebSocket, { WebSocketServer } from "ws";
import jwt, { JwtPayload } from "jsonwebtoken";
import { WS_PORT, JWT_SECRET } from "@repo/backend-common/config";
import { prisma } from "@repo/db/client";

const wss = new WebSocketServer({
    port: Number(WS_PORT)
})

interface User {
    userId: string,
    rooms: string[],
    ws: WebSocket
}

const users: User[] = [];

function checkUser(token: string): string | null {
    if (!token) {
        return null;
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        if (!decoded || typeof decoded === "string") {
            return null;
        }

        const userId = (decoded as JwtPayload).userId;

        if (typeof userId !== "string" || !userId) {
            return null;
        }

        return userId;
    } catch (e) {
        // Invalid signature, malformed token, or expired token (JWT_EXPIRES_IN)
        console.log("user not authorized:", e instanceof Error ? e.message : e);
        return null;
    }
}

wss.on('connection', function connection(ws, request) {
    // Only authenticated users can enter the websocket server.
    // so verify the jwt token.
    const url = request.url;
    if (!url) {
        ws.close(4001, "Missing URL");
        return;
    }

    // ws://localhost:8080?token=eysdjsdsjdsjd
    const queryParams = new URLSearchParams(url.split('?')[1]);
    const token = queryParams.get('token') || "";
    const userId = checkUser(token);

    if (!userId) {
        ws.close(4001, "Unauthorized");
        console.log("user not authorized inside connection function");
        return;
    }

    users.push({
        userId,
        rooms: [],
        ws
    })

    ws.on('close', () => {
        const index = users.findIndex(x => x.ws === ws);
        if (index !== -1) {
            users.splice(index, 1);
        }
    });

    ws.on('error', (err) => {
        console.log("WebSocket error:", err.message);
    });

    ws.on('message', async function message(data) {
        let parsedData;
        try {
            parsedData = JSON.parse(data.toString());
        } catch {
            return;
        }

        if (!parsedData || typeof parsedData !== "object" || typeof parsedData.type !== "string") {
            return;
        }

        const user = users.find(x => x.ws === ws);
        if (!user) {
            return;
        }

        // TODO: check if the room really exists or not.
        if (parsedData.type === "join_room") {
            const roomId = String(parsedData.roomId ?? "");
            if (!roomId) return;
            if (!user.rooms.includes(roomId)) {
                user.rooms.push(roomId);
            }
        }

        if (parsedData.type === "leave_room") {
            const roomId = String(parsedData.roomId ?? "");
            user.rooms = user.rooms.filter(x => x !== roomId);
        }

        if (parsedData.type === "chat") {
            const roomId = String(parsedData.roomId ?? "");
            const message = parsedData.message;

            // Only allow chatting in rooms the user has joined.
            if (!roomId || !user.rooms.includes(roomId) || typeof message !== "string") {
                return;
            }

            // save the chats inside the db.
            // in real-world, DB save will be done using Queues,.
            try {
                await prisma.chat.create({
                    data: {
                        roomId: Number(roomId),
                        message,
                        userId
                    }
                })
            } catch (e) {
                console.log("Failed to save chat:", e);
                return;
            }

            users.forEach(u => {
                if (u.rooms.includes(roomId) && u.ws.readyState === WebSocket.OPEN) {
                    u.ws.send(JSON.stringify({
                        type: "chat",
                        roomId,
                        message
                    }))
                }
            })
        }
    });

})
