'use client';

import { WS_URL } from "@/config";
import { useEffect, useState } from "react";
import { Canvas } from "./Canvas";

export function RoomCanvas( {roomId} : { roomId: string}) {
    const [ socket, setSocket ] = useState<WebSocket | null>();

    useEffect( () => {
        const ws = new WebSocket(`${WS_URL}?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJkMTU2ODQzMi1hNTM4LTRjZDAtYjdjNS1kMjM1YjFhZjRhOTgiLCJlbWFpbCI6InJpYWdveWFsMDJAZ21haWwuY29tIiwiaWF0IjoxNzk1NjgyNjc0fQ.Sr-Wur4wOqh2m6lme4f2FIcjqufewGNlEzQlzkPhfro`);

        ws.onopen = () => {
            setSocket(ws);
            ws.send(JSON.stringify({
                type: "join_room",
                roomId
            }))
        }
    }, [])

    if ( ! socket ) {
        return <div>
            Connecting to WebSocket Server...
        </div>
    }

    return (
       <Canvas roomId={roomId} socket={socket} />
    );
}