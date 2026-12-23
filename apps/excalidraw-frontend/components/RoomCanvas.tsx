'use client';

import { WS_URL, JWT_TOKEN } from "@/config";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Canvas } from "./Canvas";
import { Button } from "@repo/ui/components/button";
import { IconButton } from "./IconButton";
import { Circle, Minus, Pencil, PencilLineIcon, RectangleHorizontalIcon } from "lucide-react";

// Client-side JWT for local development only.
// Do NOT import @repo/backend-common here: it runs dotenv and exposes server secrets to the browser bundle.
const HARDCODED_JWT = JWT_TOKEN;

type ConnectionStatus = "connecting" | "connected" | "unauthorized" | "error";

/**
 * Client-side structural/expiry check for a JWT.
 * This does NOT verify the signature — the ws-backend does that when the
 * socket connects and closes with 4001 if the token is invalid.
 */
function isJwtValid(token: string): boolean {
    if (!token || token === "PASTE_YOUR_JWT_HERE") return false;

    const parts = token.split(".");
    if (parts.length !== 3 || !parts[1]) return false;

    try {
        const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
        const payload = JSON.parse(atob(padded));

        if (!payload || typeof payload !== "object") return false;
        if (!payload.userId) return false;

        if (typeof payload.exp === "number" && Date.now() >= payload.exp * 1000) {
            return false;
        }

        return true;
    } catch {
        return false;
    }
}

type Shape = "rect" | "circle" | "pencil" | "line";

export function RoomCanvas({ roomId }: { roomId: string }) {
    const router = useRouter();
    const [socket, setSocket] = useState<WebSocket | null>(null);
    const [status, setStatus] = useState<ConnectionStatus>("connecting");

    const [selectedTool, setSelectedTool] = useState<Shape>("pencil");

    useEffect( () => {
        // @ts-ignore
        window.selectedTool = selectedTool;
    }, [selectedTool])

    useEffect(() => {
        const token = HARDCODED_JWT;

        if (!isJwtValid(token)) {
            setStatus("unauthorized");
            router.replace("/signin");
            return;
        }

        const ws = new WebSocket(`${WS_URL}?token=${encodeURIComponent(token)}`);
        let active = true;

        ws.onopen = () => {
            if (!active) return;
            setSocket(ws);
            setStatus("connected");
            ws.send(JSON.stringify({
                type: "join_room",
                roomId
            }));
        };

        ws.onclose = (event) => {
            if (!active) return;
            setSocket(null);

            // The ws-backend closes with 4001 when the JWT is missing/invalid.
            if (event.code === 4001) {
                setStatus("unauthorized");
                router.replace("/signin");
                return;
            }

            setStatus("error");
        };

        ws.onerror = () => {
            if (!active) return;
            console.error("WebSocket connection failed");
        };

        return () => {
            active = false;
            ws.close();
        };
    }, [roomId, router]);

    if (status === "unauthorized") {
        return <div>Unauthorized. Redirecting to sign in...</div>;
    }

    if (status === "error") {
        return <div>Unable to connect to the server. Please try again later.</div>;
    }

    if (!socket) {
        return <div>Connecting to WebSocket Server...</div>;
    }

    return (
        <div className="flex">
            <Canvas roomId={roomId} socket={socket} />
            <TopBar selectedTool={selectedTool} setSelectedTool={setSelectedTool} />
        </div>
    );
}

function TopBar({ selectedTool, setSelectedTool }: {
    selectedTool: Shape,
    setSelectedTool: (s: Shape) => void
}) {
    return (
        <div className="fixed top-2 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 rounded-lg border border-gray-600 bg-neutral-900/90 px-2 py-1.5 backdrop-blur">
            <IconButton
                icon={<PencilLineIcon />}
                activated={selectedTool == "pencil"}
                onClick={() => setSelectedTool("pencil")}
            />
            <IconButton
                icon={<Minus />}
                activated={selectedTool == "line"}
                onClick={() => setSelectedTool("line")}
            />
            <IconButton
                icon={<RectangleHorizontalIcon />}
                activated={selectedTool == "rect"}
                onClick={() => setSelectedTool("rect")}
            />
            <IconButton
                icon={<Circle />}
                activated={selectedTool == "circle"}
                onClick={() => setSelectedTool("circle")}
            />
        </div>
    );
}
