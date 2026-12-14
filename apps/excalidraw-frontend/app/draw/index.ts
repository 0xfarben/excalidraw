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
        return;
    }

    // socket.onmessage = (event) => {
    //     const message = JSON.parse(event.data);

    //     if ( message.type == "chat" ) {

    //         const parsedShape = JSON.parse(message.message);
    //         console.log(parsedShape)
    //         existingShapes.push(parsedShape);
    //         clearCanvas(existingShapes, canvas, ctx);
    //     }
    // }

    socket.onmessage = (event) => {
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
    
    clearCanvas(existingShapes, canvas, ctx);
    // make the canvas black color
    // ctx.fillStyle = "rgb(19, 15, 15)";
    // ctx.fillRect(0, 0, canvas.width, canvas.height);

    let clicked = false;
    let startX = 0;
    let startY = 0;

    // Flow :  MouseDown -> MouseMove -> MouseUp

    canvas.addEventListener("mousedown", (e) => {
        clicked = true;
        console.log("down x - " + e.clientX);
        console.log("down y - " + e.clientY);

        startX = e.clientX
        startY = e.clientY
    });
    
    canvas.addEventListener("mouseup", (e) => {
        clicked = false;
        const width = e.clientX - startX;
        const height = e.clientY - startY;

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

        socket.send(JSON.stringify({
            type: "chat",
            message: JSON.stringify({ shape }),
            roomId
        }));
    });

    canvas.addEventListener("mousemove", (e) => {
        if ( clicked ) {
            const width = e.clientX - startX;
            const height = e.clientY - startY;
        
            clearCanvas(existingShapes, canvas, ctx); 

            ctx.strokeStyle = "rgb(255, 255, 255)";
            ctx.strokeRect(startX, startY, width, height);
        }
    })
             
}

function clearCanvas(existingShapes: Shape[], canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgb(19, 15, 15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // render all exisiting shapes.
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