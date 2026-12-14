'use client';

import { initDraw } from "@/app/draw";
import { useRef, useEffect } from "react";

export function Canvas( {roomId, socket} : { roomId: string, socket: WebSocket}) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect( () => {
        if (canvasRef.current) {
            initDraw(canvasRef.current, roomId, socket);
        }
    }, [ canvasRef ]);

     return (
        <canvas 
            id="myCanvas"
            ref={canvasRef}
            width={1080} 
            height={1080} 
        ></canvas>
    );
}