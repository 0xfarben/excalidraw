import axios from "axios";
import { BACKEND_URL } from "@/config";

type Shape = {
    type: 'rect',
    x: number,
    y: number,
    width: number,
    height: number
} | {
    type: 'circle',
    centerX: number,
    centerY: number,
    radius : number,
}

export async function initDraw(canvas: HTMLCanvasElement, roomId: string, socket: WebSocket) {

    const ctx = canvas.getContext("2d");

    const existingShapes : Shape[] = await getExistingShapes(roomId);
    // console.log(existingShapes);
    if ( !ctx) {
        return () => {};
    }

    const handleSocketMessage = (event: MessageEvent) => {
        const message = JSON.parse(event.data);

        if (message.type === "chat") {
            const parsed = JSON.parse(message.message);
            const shape: Shape | undefined = parsed.shape ?? parsed;

            if (shape && shape.type) {
                existingShapes.push(shape);
                clearCanvas(existingShapes, canvas, ctx);
            }
        }
    };

    socket.onmessage = handleSocketMessage;

    const resizeCanvas = () => {
        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;

        canvas.width = Math.max(1, Math.round(rect.width * dpr));
        canvas.height = Math.max(1, Math.round(rect.height * dpr));

        // Draw in CSS pixels; the transform scales to the device pixel buffer.
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        clearCanvas(existingShapes, canvas, ctx);
    };

    // So resizing the window keeps the canvas full-screen and preserves all drawn shapes.
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let clicked = false;
    let startX = 0;
    let startY = 0;

    function getCanvasPoint(e: MouseEvent) {
        const rect = canvas.getBoundingClientRect();
        // - e.clientX/Y are relative to the browser viewport.
        // - Canvas drawing coordinates are relative to the canvas’s top-left corner.
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        };
    }

    // Flow :  MouseDown -> MouseMove -> MouseUp

    const handleMouseDown = (e: MouseEvent) => {
        clicked = true;
        const point = getCanvasPoint(e);
        console.log("down x - " + point.x);
        console.log("down y - " + point.y);

        startX = point.x
        startY = point.y
    };

    const handleMouseUp = (e: MouseEvent) => {
        clicked = false;
        const point = getCanvasPoint(e);
        const width = point.x - startX;
        const height = point.y - startY;

        // Prevent 0x0 shapes
        if (Math.abs(width) < 2 && Math.abs(height) < 2) {
            clearCanvas(existingShapes, canvas, ctx);
            return;
        }

        console.log('Width: ', width);
        console.log('heigth: ', height);

        const shape: Shape = {
            type: 'rect',
            x: startX,
            y: startY,
            width,
            height
        };

        existingShapes.push(shape);

        if (socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({
                type: "chat",
                message: JSON.stringify({ shape }),
                roomId
            }));
        }
    };

    const handleMouseMove = (e: MouseEvent) => {
        if ( clicked ) {
            const point = getCanvasPoint(e);
            const width = point.x - startX;
            const height = point.y - startY;

            clearCanvas(existingShapes, canvas, ctx); 

            ctx.strokeStyle = "rgb(255, 255, 255)";
            ctx.strokeRect(startX, startY, width, height);
        }
    };

    canvas.addEventListener("mousedown", handleMouseDown);
    canvas.addEventListener("mouseup", handleMouseUp);
    canvas.addEventListener("mousemove", handleMouseMove);

    return () => {
        canvas.removeEventListener("mousedown", handleMouseDown);
        canvas.removeEventListener("mouseup", handleMouseUp);
        canvas.removeEventListener("mousemove", handleMouseMove);

        window.removeEventListener("resize", resizeCanvas);

        if (socket.onmessage === handleSocketMessage) {
            socket.onmessage = null;
        }
    };
}

function clearCanvas(existingShapes: Shape[], canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
    ctx.save();
    // Clear/fill the full bitmap regardless of any DPR transform.
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgb(19, 15, 15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    // render all exisiting shapes from the DB.
    existingShapes.map( (shape) => {
        // console.log(shape);
        if (shape.type == "rect" ) {
            ctx.strokeStyle = "rgb(255, 255, 255)";
            ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
        }
    })
}

async function getExistingShapes(roomId: string) {
    const res = await axios.get(`${BACKEND_URL}/chats/${roomId}`);

    const messages = res.data.messages;
    // console.log("Messages: ", messages);

    const shapes = messages.map((x: { message: string }) => {
        const parsed = JSON.parse(x.message);
        console.log(parsed)
        return parsed.shape;
    });
    // console.log(shapes);
    return shapes;
}

// for future:
// so for dot (.) implementation
// check if height && width is == 0
// then push the dot to the DB
