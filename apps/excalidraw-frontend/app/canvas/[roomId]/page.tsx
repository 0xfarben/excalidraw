'use client';

import { useEffect, useRef } from "react";
import initDraw from "../../draw/index"

export default function Canvas()  {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect( () => {
        if (canvasRef.current) {
            initDraw(canvasRef.current);
            
        }
    }, [ canvasRef ]);

    return ( 
        <canvas 
            id="myCanvas"
            ref={canvasRef}
            width={1080} 
            height={1080} 
            // className="bg-red-200"
        ></canvas>
    );
};