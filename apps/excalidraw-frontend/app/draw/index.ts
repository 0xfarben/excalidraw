import axios from "axios";
import { BACKEND_URL } from "@/config";

type PencilPoints = {
    x: number,
    y: number
}

type Shape = {
    type: 'rect';
    x: number;
    y: number;
    width: number;
    height: number
} | {
    type: 'circle';
    centerX: number;
    centerY: number;
    radius : number;
} | {
    type: 'line';
    startX: number;
    startY: number;
    endX: number;
    endY: number;
} | {
    type: 'pencil',
    startX: number,
    startY: number,
    points: PencilPoints[]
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
    let drawing = false;
    let startX = 0;
    let startY = 0;
    let currentX : number, currentY : number = 0;
    let points: PencilPoints[] = [];

    function getCanvasPoint(e: MouseEvent) {
        const rect = canvas.getBoundingClientRect();
        // - e.clientX/Y are relative to the browser viewport.
        // - Canvas drawing coordinates are relative to the canvas’s top-left corner.
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        };
    }

    // Flow :  MouseDown -> MouseMove -> MouseUp //

    const handleMouseDown = (e: MouseEvent) => {
        clicked = true;

        // @ts-ignore
        const selectedTool = window.selectedTool;

        const point = getCanvasPoint(e);
        startX = point.x
        startY = point.y

        console.log("down x - " + startX);
        console.log("down y - " + startY);

        if (selectedTool === 'pencil') {
            drawing = true;
            points = [
                {x: point.x, y: point.y }
            ];
        }
    };

    const handleMouseUp = (e: MouseEvent) => {
        clicked = false;
        // @ts-ignore
        const selectedTool = window.selectedTool;

        const point = getCanvasPoint(e);
        const width = point.x - startX;
        const height = point.y - startY;

        // Prevent 0x0 shapes
        if( selectedTool !== 'pencil') {
            if (Math.abs(width) < 2 && Math.abs(height) < 2) {
                console.log('Inside 0x0 block');
                clearCanvas(existingShapes, canvas, ctx);
                return;
            }
        }

        let shape: Shape | null = null;

        if (selectedTool === 'rect') {
            shape = {
                type: 'rect',
                x: startX,
                y: startY,
                width,
                height
            };
        } else if ( selectedTool === 'circle') {
            shape = {
                type: 'circle',
                radius: Math.max(Math.abs(width), Math.abs(height)) / 2,
                centerX: startX + width / 2,
                centerY: startY + height / 2,
            };
        } else if ( selectedTool === 'line') {
            shape = {
                type: 'line',
                startX,
                startY,
                endX: point.x,
                endY: point.y
            };
        } else if (selectedTool === 'pencil') {
            drawing = false;

            // below 2 lines are used due to TypeScript complaining:
            // 'points' is 'undefined.
            const firstPoint = points[0];
            if (points.length < 2 || !firstPoint) {
                points = [];
                clearCanvas(existingShapes, canvas, ctx);
                return;
            }

            shape = {
                type: 'pencil',
                startX: firstPoint.x,
                startY: firstPoint.y,
                points: [...points]
            };

            points = [];
        }

        
        if( !shape ) {
            return;
        }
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
        // @ts-ignore
        const selectedTool = window.selectedTool;
        if ( clicked ) {
            const point = getCanvasPoint(e);
            const width = point.x - startX;
            const height = point.y - startY;

            clearCanvas(existingShapes, canvas, ctx); 

            // ctx.strokeStyle = "rgb(255, 255, 255)";
            if (selectedTool === 'rect') {
                console.log('rect preview');
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.lineWidth = 2;
                ctx.strokeStyle = "rgb(255, 255, 255)";
                ctx.strokeRect(startX, startY, width, height);
            } else if (selectedTool === 'circle'){
                console.log('rect preview')
                const radius = Math.max(Math.abs(width), Math.abs(height)) / 2;
                const centerX = startX + width / 2;
                const centerY = startY + height / 2;

                ctx.beginPath();
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.lineWidth = 2;
                ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
                ctx.stroke();
            } else if (selectedTool === 'line'){
                console.log('line preview');
                ctx.beginPath();
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.lineWidth = 2;
                ctx.moveTo(startX, startY);
                ctx.lineTo(point.x, point.y);
                ctx.stroke();
            } else if (selectedTool === 'pencil') {
                if (!drawing) return;
                const { x, y } = point;
                
                // below 2 lines are used due to TypeScript complaining:
                // 'points' is 'undefined.
                const firstPoint = points[0];
                if (!firstPoint) return;

                points.push({ x, y });

                ctx.beginPath();
                ctx.strokeStyle = "rgb(255, 255, 255)";
                ctx.lineCap = "round";
                ctx.lineJoin = "round";
                ctx.lineWidth = 2;

                ctx.moveTo(firstPoint.x, firstPoint.y);
                for (let i = 1; i < points.length; i++) {
                    const pt = points[i];
                    if (pt) {
                        ctx.lineTo(pt.x, pt.y);
                    }
                }
                ctx.stroke();
            }
            
        }

        // # todos : 
        // implement cleanup functions [✅DONE]
        // completed pencil [✅DONE]
        // add panning zooming functionalities. [❓TODO]
        // fix the window.selectedTool.  [❓TODO]
        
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
    ctx.strokeStyle = "rgb(255, 255, 255)";

    existingShapes.map( (shape) => {
        if (shape.type == "rect" ) {
            ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
        }
        else if( shape.type === 'circle') {
            ctx.beginPath();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.lineWidth = 2;
            ctx.arc(shape.centerX, shape.centerY, shape.radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.closePath();
        } else if ( shape.type === 'line') {
            ctx.beginPath();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.lineWidth = 2;
            ctx.moveTo(shape.startX, shape.startY);
            ctx.lineTo(shape.endX, shape.endY);
            ctx.stroke();
        } else if (shape.type === 'pencil') {
            if (shape.points.length === 0) return;
            ctx.beginPath();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.lineWidth = 2;
            
            // below 2 lines are used due to TypeScript complaining:
            // 'shape.points' is 'undefined.
            // another way to fix: points[0]! ; but this is not the best way.
            const firstPoint = shape.points[0];
            if (!firstPoint) return;

            ctx.moveTo(firstPoint.x, firstPoint.y);

            for (let i = 1; i < shape.points.length; i++) {
                const pt = shape.points[i];
                if (pt) ctx.lineTo(pt.x, pt.y);
            }
            ctx.stroke();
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