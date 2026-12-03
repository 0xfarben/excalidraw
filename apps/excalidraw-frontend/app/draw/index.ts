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

export default function initDraw(canvas: HTMLCanvasElement) {

    const ctx = canvas.getContext("2d");

    const existingShapes : Shape[] = [];

    if ( !ctx) {
        return;
    } 

    // make the canvas black color
    ctx.fillStyle = "rgb(19, 15, 15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let clicked = false;
    let startX = 0;
    let startY = 0;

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

        existingShapes.push({
            type: 'rect',
            x: startX,
            y: startY,
            width,
            height
        })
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
        if (shape.type == "rect" ) {
            ctx.strokeStyle = "rgb(255, 255, 255)";
            ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
        }
    })
}