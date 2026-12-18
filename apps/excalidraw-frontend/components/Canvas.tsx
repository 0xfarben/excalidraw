'use client';

import { initDraw } from "@/app/draw";
import { useRef, useEffect } from "react";

export function Canvas( {roomId, socket} : { roomId: string, socket: WebSocket}) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect( () => {
        let cleanup: (() => void) | undefined;
        let cancelled = false;

        if (canvasRef.current) {
            // dispose will run the cleanup functions of the initDraw function
            // as it is a non-useEffect we need to run the dispose manually ? maybe my guess is this.
            // study this use-case.
            initDraw(canvasRef.current, roomId, socket).then((dispose) => {
                if (cancelled) {
                    dispose();
                } else {
                    cleanup = dispose;
                }
            });
        }

        return () => {
            cancelled = true;
            cleanup?.();
        };
    }, [ roomId, socket ]);

    return (
        <canvas 
            id="myCanvas"
            ref={canvasRef}
            className="block h-screen w-screen"
        ></canvas>
    );
}
