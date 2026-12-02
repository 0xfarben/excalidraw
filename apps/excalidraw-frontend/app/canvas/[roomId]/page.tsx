'use client';

import { useEffect, useRef } from "react";

export default function Canvas()  {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect( () => {
        if (canvasRef.current) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d");

            // ctx?.strokeRect(90, 90, 100, 100);

            let clicked = false;
            let startX = 0;
            let startY = 0;

            let endX = 0;
            let endY = 0;

            canvas.addEventListener("mousedown", (e) => {
                clicked = true;
                console.log("down x - " + e.clientX);
                console.log("down y - " + e.clientY);

                startX = e.clientX
                startY = e.clientY
            });
            
            canvas.addEventListener("mouseup", (e) => {
                clicked = true;
                console.log("up x - " + e.clientX);
                console.log("up y - " + e.clientY);
                endX = e.clientX
                endY = e.clientY
            });

            canvas.addEventListener("mousemove", (e) => {
                if ( clicked ) {
                    const width = e.clientX - startX;
                    const height = e.clientY - startY;

                    // console.log(e.clientX);
                    // console.log(e.clientY);

                    ctx?.clearRect(0, 0, canvas.width, canvas.height);
                    ctx?.strokeRect(startX, startY, width, height);
                }
            })
             
        }
    }, [ canvasRef ]);

    return (
        <canvas 
            id="myCanvas"
            ref={canvasRef}
            width={500} 
            height={500} 
            // className="bg-red-200"
        ></canvas>
    );
};